/**
 * Viztech Studios — client portal + inquiry API (Cloudflare Worker + D1).
 *
 * A small, dependency-free backend that gives the client portal real accounts,
 * the project wizard a real submission endpoint, and the admin dashboard the
 * data behind both:
 *
 *   • Client login      POST   /api/auth/login         { email, password }
 *   • Client logout     POST   /api/auth/logout        (Bearer)
 *   • Fresh data        GET    /api/me                 (Bearer)
 *   • Health check      GET    /api/health
 *   • Submit inquiry    POST   /api/inquiries          { brief fields }
 *   • Admin login       POST   /api/admin/login        { password }
 *   • Overview counts   GET    /api/admin/summary      (admin)
 *   • List clients      GET    /api/admin/clients      (admin)
 *   • Create client     POST   /api/admin/clients      (admin)
 *   • Update client     PUT    /api/admin/clients/:id  (admin)
 *   • Delete client     DELETE /api/admin/clients/:id  (admin)
 *   • List inquiries    GET    /api/admin/inquiries    (admin, ?status=)
 *   • Inquiry detail    GET    /api/admin/inquiries/:id (admin)
 *   • Update inquiry    PUT    /api/admin/inquiries/:id (admin: status, notes)
 *   • Delete inquiry    DELETE /api/admin/inquiries/:id (admin)
 *
 * Security model:
 *   • Passwords: PBKDF2-SHA256, 310,000 iterations, 16-byte random salt,
 *     constant-time comparison — same parameters as the static portal mode.
 *   • Sessions: 256-bit random bearer tokens; only their SHA-256 hash is
 *     stored; 7-day expiry; revoked on logout and password reset.
 *   • CORS: restricted to the origins listed in ALLOWED_ORIGINS.
 *   • Rate limiting: best-effort per-isolate buckets (see README for
 *     the production recommendation).
 */

export interface Env {
  DB: any; // D1Database
  ADMIN_PASSWORD?: string;
  ALLOWED_ORIGINS?: string;
}

const ITERATIONS = 310_000;
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const MAX_BODY_BYTES = 256 * 1024;
const encoder = new TextEncoder();

// ---------------------------------------------------------------- utilities

function hex(bytes: ArrayBuffer | Uint8Array): string {
  const view = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  return Array.from(view)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function b64url(bytes: Uint8Array): string {
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function sha256Hex(input: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", encoder.encode(input));
  return hex(digest);
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

function allowedOrigins(env: Env): string[] {
  return (env.ALLOWED_ORIGINS || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

function corsHeaders(request: Request, env: Env): Record<string, string> {
  const origin = request.headers.get("Origin") || "";
  const ok =
    origin &&
    (allowedOrigins(env).includes(origin) ||
      /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin));
  if (!ok) return {};
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Authorization, Content-Type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}

function json(data: unknown, status = 200, extra: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...extra },
  });
}

async function readJson(request: Request): Promise<any> {
  const type = request.headers.get("Content-Type") || "";
  if (!type.includes("application/json")) return null;
  const buf = await request.arrayBuffer();
  if (buf.byteLength > MAX_BODY_BYTES) return null;
  try {
    return JSON.parse(new TextDecoder().decode(buf));
  } catch {
    return null;
  }
}

// ------------------------------------------------------------------- crypto

async function derivePasswordHash(password: string, saltHex: string, iterations: number): Promise<string> {
  const keyMaterial = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, [
    "deriveBits",
  ]);
  const salt = new Uint8Array((saltHex.match(/../g) || []).map((h) => parseInt(h, 16)));
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt, iterations },
    keyMaterial,
    256,
  );
  return hex(bits);
}

async function randomSession(): Promise<{ token: string; tokenHash: string }> {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  const token = b64url(bytes);
  return { token, tokenHash: await sha256Hex(token) };
}

// -------------------------------------------------------------- rate limits
// Best-effort, per-isolate. For hardened production limits, put Cloudflare
// WAF rate rules (or Turnstile) in front — see README.

const buckets = new Map<string, { count: number; reset: number }>();

function rateLimit(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  const bucket = buckets.get(key);
  if (!bucket || now > bucket.reset) {
    buckets.set(key, { count: 1, reset: now + windowMs });
    return true;
  }
  bucket.count += 1;
  if (buckets.size > 10_000) buckets.clear();
  return bucket.count <= limit;
}

function clientKey(request: Request): string {
  return (
    request.headers.get("CF-Connecting-IP") ||
    request.headers.get("X-Forwarded-For") ||
    "unknown"
  );
}

// ----------------------------------------------------------------- sessions

async function createSession(env: Env, clientId: string, role: "client" | "admin") {
  const { token, tokenHash } = await randomSession();
  const expiresAt = Date.now() + SESSION_TTL_MS;
  await env.DB.prepare(
    "INSERT INTO sessions (token_hash, client_id, role, expires_at, created_at) VALUES (?, ?, ?, ?, ?)",
  )
    .bind(tokenHash, clientId, role, expiresAt, new Date().toISOString())
    .run();
  return { token, expiresAt };
}

async function getSession(env: Env, request: Request): Promise<{ clientId: string; role: string } | null> {
  const auth = request.headers.get("Authorization") || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7).trim() : "";
  if (!token) return null;
  const tokenHash = await sha256Hex(token);
  const row = await env.DB.prepare(
    "SELECT client_id, role, expires_at FROM sessions WHERE token_hash = ?",
  )
    .bind(tokenHash)
    .first();
  if (!row) return null;
  if (Number(row.expires_at) < Date.now()) {
    await env.DB.prepare("DELETE FROM sessions WHERE token_hash = ?").bind(tokenHash).run();
    return null;
  }
  return { clientId: String(row.client_id), role: String(row.role) };
}

async function deleteSession(env: Env, request: Request) {
  const auth = request.headers.get("Authorization") || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7).trim() : "";
  if (token) {
    const tokenHash = await sha256Hex(token);
    await env.DB.prepare("DELETE FROM sessions WHERE token_hash = ?").bind(tokenHash).run();
  }
}

// ------------------------------------------------------------------- routes

function newId(prefix: string, length = 6): string {
  const ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  const rand = (n: number) =>
    Array.from(crypto.getRandomValues(new Uint8Array(n)))
      .map((b) => ALPHABET[b % ALPHABET.length])
      .join("");
  return `${prefix}${rand(length)}`;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const INQUIRY_STATUSES = ["new", "read", "quoted", "approved", "archived"];

function clip(value: unknown, max: number): string | null {
  if (typeof value !== "string") return null;
  const v = value.trim();
  if (!v) return null;
  return v.slice(0, max);
}

// ------------------------------------------------------------ inquiries (public)

async function handleCreateInquiry(request: Request, env: Env): Promise<Response> {
  if (!rateLimit(`inquiry:${clientKey(request)}`, 5, 10 * 60_000)) {
    return json({ error: "Too many inquiries from this address. Try again later." }, 429);
  }
  const body = await readJson(request);
  if (!body || typeof body !== "object") return json({ error: "Invalid JSON body." }, 400);

  const name = clip(body.name, 120);
  const email = clip(body.email, 200)?.toLowerCase();
  const description = clip(body.description, 4000);
  if (!name || !email || !EMAIL_RE.test(email)) {
    return json({ error: "Fields required: name, email (valid address)." }, 400);
  }
  if (!description || description.length < 20) {
    return json({ error: "Describe the project in at least 20 characters." }, 400);
  }

  const record = {
    name,
    email,
    company: clip(body.company, 160),
    service: clip(body.service, 60),
    description,
    features: clip(body.features, 2000),
    budget: clip(body.budget, 120),
    timeline: clip(body.timeline, 120),
    ref_links: clip(body.refLinks ?? body.references, 1000),
  };

  const id = newId("VZ-INQ-");
  const now = new Date().toISOString();
  await env.DB.prepare(
    `INSERT INTO inquiries (id, name, email, company, service, description, features, budget, timeline, ref_links, status, payload, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'new', ?, ?, ?)`,
  )
    .bind(
      id,
      record.name,
      record.email,
      record.company,
      record.service,
      record.description,
      record.features,
      record.budget,
      record.timeline,
      record.ref_links,
      JSON.stringify({ ...record, honeypot: Boolean(body.trap) }),
      now,
      now,
    )
    .run();

  return json({ id, reference: id, received: now }, 201);
}

// --------------------------------------------------- inquiries (admin, private)

async function handleAdminListInquiries(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url);
  const status = url.searchParams.get("status");
  let sql = "SELECT id, name, email, company, service, description, features, budget, timeline, ref_links, status, notes, created_at, updated_at FROM inquiries";
  const binds: string[] = [];
  if (status && INQUIRY_STATUSES.includes(status)) {
    sql += " WHERE status = ?";
    binds.push(status);
  }
  sql += " ORDER BY created_at DESC LIMIT 200";
  const { results } = await env.DB.prepare(sql).bind(...binds).all();
  return json({ inquiries: results || [] });
}

async function handleAdminGetInquiry(env: Env, id: string): Promise<Response> {
  const row = await env.DB.prepare("SELECT * FROM inquiries WHERE id = ?").bind(id).first();
  if (!row) return json({ error: "Inquiry not found." }, 404);
  return json({ inquiry: row });
}

async function handleAdminUpdateInquiry(request: Request, env: Env, id: string): Promise<Response> {
  const body = await readJson(request);
  if (!body || typeof body !== "object") return json({ error: "Invalid JSON body." }, 400);
  const inquiry = await env.DB.prepare("SELECT id FROM inquiries WHERE id = ?").bind(id).first();
  if (!inquiry) return json({ error: "Inquiry not found." }, 404);
  const now = new Date().toISOString();
  if (typeof body.status === "string") {
    if (!INQUIRY_STATUSES.includes(body.status)) {
      return json({ error: `Status must be one of: ${INQUIRY_STATUSES.join(", ")}.` }, 400);
    }
    await env.DB.prepare("UPDATE inquiries SET status = ?, updated_at = ? WHERE id = ?")
      .bind(body.status, now, id)
      .run();
  }
  if (typeof body.notes === "string") {
    await env.DB.prepare("UPDATE inquiries SET notes = ?, updated_at = ? WHERE id = ?")
      .bind(body.notes.slice(0, 4000), now, id)
      .run();
  }
  return json({ id, updated: now });
}

async function handleAdminDeleteInquiry(env: Env, id: string): Promise<Response> {
  const inquiry = await env.DB.prepare("SELECT id FROM inquiries WHERE id = ?").bind(id).first();
  if (!inquiry) return json({ error: "Inquiry not found." }, 404);
  await env.DB.prepare("DELETE FROM inquiries WHERE id = ?").bind(id).run();
  return json({ id, deleted: true });
}

async function handleAdminSummary(env: Env): Promise<Response> {
  const clientsRow = await env.DB.prepare("SELECT COUNT(*) as n FROM clients").first();
  const totalRow = await env.DB.prepare("SELECT COUNT(*) as n FROM inquiries").first();
  const clients = clientsRow ? Number((clientsRow as Record<string, unknown>).n) : 0;
  const total = totalRow ? Number((totalRow as Record<string, unknown>).n) : 0;
  const byStatus: Record<string, number> = {};
  const { results } = await env.DB.prepare(
    "SELECT status, COUNT(*) as n FROM inquiries GROUP BY status",
  ).all();
  for (const row of results || []) {
    const r = row as Record<string, unknown>;
    byStatus[String(r.status)] = Number(r.n);
  }
  const recent = await env.DB.prepare(
    "SELECT id, name, service, status, created_at FROM inquiries ORDER BY created_at DESC LIMIT 8",
  ).all();
  return json({
    clients,
    inquiries: { total, byStatus },
    recentInquiries: recent.results || [],
    generatedAt: new Date().toISOString(),
  });
}

async function handleLogin(request: Request, env: Env): Promise<Response> {
  if (!rateLimit(`login:${clientKey(request)}`, 10, 60_000)) {
    return json({ error: "Too many attempts. Wait a minute and try again." }, 429);
  }
  const body = await readJson(request);
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body?.password === "string" ? body.password : "";
  if (!EMAIL_RE.test(email) || password.length < 8) {
    return json({ error: "Invalid email or password." }, 401);
  }
  const client = await env.DB.prepare(
    "SELECT id, email, name, pass_salt, pass_hash, pass_iterations, data FROM clients WHERE email = ?",
  )
    .bind(email)
    .first();
  const genericError = json({ error: "Invalid email or password." }, 401);
  if (!client) return genericError;
  const hash = await derivePasswordHash(password, String(client.pass_salt), Number(client.pass_iterations) || ITERATIONS);
  if (!timingSafeEqual(hash, String(client.pass_hash))) return genericError;

  await env.DB.prepare("DELETE FROM sessions WHERE role = 'client' AND client_id = ? AND expires_at < ?")
    .bind(client.id, Date.now())
    .run();
  const session = await createSession(env, String(client.id), "client");
  let data: unknown = {};
  try {
    data = JSON.parse(String(client.data || "{}"));
  } catch {
    data = {};
  }
  return json({ token: session.token, expiresAt: session.expiresAt, data });
}

async function handleAdminLogin(request: Request, env: Env): Promise<Response> {
  if (!rateLimit(`admin:${clientKey(request)}`, 5, 60_000)) {
    return json({ error: "Too many attempts. Wait a minute and try again." }, 429);
  }
  const body = await readJson(request);
  const password = typeof body?.password === "string" ? body.password : "";
  if (!env.ADMIN_PASSWORD || !password || !timingSafeEqual(password, env.ADMIN_PASSWORD)) {
    return json({ error: "Invalid admin password." }, 401);
  }
  const session = await createSession(env, "admin", "admin");
  return json({ token: session.token, expiresAt: session.expiresAt });
}

async function handleAdminCreateClient(request: Request, env: Env): Promise<Response> {
  const body = await readJson(request);
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const password = typeof body?.password === "string" ? body.password : "";
  if (!EMAIL_RE.test(email) || !name || password.length < 8) {
    return json(
      { error: "Fields required: email, name, password (min 8 characters)." },
      400,
    );
  }
  const existing = await env.DB.prepare("SELECT id FROM clients WHERE email = ?").bind(email).first();
  if (existing) return json({ error: "A client with that email already exists." }, 409);

  const salt = crypto.getRandomValues(new Uint8Array(16));
  const saltHexStr = hex(salt);
  const passHash = await derivePasswordHash(password, saltHexStr, ITERATIONS);

  const id = newId("VZ-");

  const data = body.data && typeof body.data === "object" ? JSON.stringify(body.data) : "{}";
  const now = new Date().toISOString();
  await env.DB.prepare(
    "INSERT INTO clients (id, email, name, pass_salt, pass_hash, pass_iterations, data, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
  )
    .bind(id, email, name, saltHexStr, passHash, ITERATIONS, data, now, now)
    .run();
  return json({ id, email, name, created: now }, 201);
}

async function handleAdminUpdateClient(request: Request, env: Env, id: string): Promise<Response> {
  const body = await readJson(request);
  if (!body || typeof body !== "object") return json({ error: "Invalid JSON body." }, 400);
  const now = new Date().toISOString();

  const client = await env.DB.prepare("SELECT id FROM clients WHERE id = ?").bind(id).first();
  if (!client) return json({ error: "Client not found." }, 404);

  if (typeof body.name === "string" && body.name.trim()) {
    await env.DB.prepare("UPDATE clients SET name = ?, updated_at = ? WHERE id = ?")
      .bind(body.name.trim(), now, id)
      .run();
  }
  if (typeof body.password === "string" && body.password.length >= 8) {
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const passHash = await derivePasswordHash(body.password, hex(salt), ITERATIONS);
    await env.DB.prepare(
      "UPDATE clients SET pass_salt = ?, pass_hash = ?, pass_iterations = ?, updated_at = ? WHERE id = ?",
    )
      .bind(hex(salt), passHash, ITERATIONS, now, id)
      .run();
    // password reset revokes that client's sessions
    await env.DB.prepare("DELETE FROM sessions WHERE client_id = ? AND role = 'client'").bind(id).run();
  }
  if (body.data && typeof body.data === "object") {
    const data = JSON.stringify(body.data);
    if (data.length > MAX_BODY_BYTES) return json({ error: "Data payload too large." }, 413);
    await env.DB.prepare("UPDATE clients SET data = ?, updated_at = ? WHERE id = ?")
      .bind(data, now, id)
      .run();
  }
  return json({ id, updated: now });
}

async function handleAdminDeleteClient(env: Env, id: string): Promise<Response> {
  const client = await env.DB.prepare("SELECT id FROM clients WHERE id = ?").bind(id).first();
  if (!client) return json({ error: "Client not found." }, 404);
  await env.DB.prepare("DELETE FROM sessions WHERE client_id = ?").bind(id).run();
  await env.DB.prepare("DELETE FROM clients WHERE id = ?").bind(id).run();
  return json({ id, deleted: true });
}

async function handleAdminListClients(env: Env): Promise<Response> {
  const { results } = await env.DB.prepare(
    "SELECT id, email, name, created_at, updated_at FROM clients ORDER BY created_at DESC",
  ).all();
  return json({ clients: results || [] });
}

// ------------------------------------------------------------------ handler

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const cors = corsHeaders(request, env);
    const corsJson = (data: unknown, status = 200) => json(data, status, cors);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: cors });
    }

    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";
    const method = request.method.toUpperCase();

    try {
      if (path === "/api/health" && method === "GET") {
        return corsJson({ ok: true, service: "viztech-portal-api", version: 1, time: new Date().toISOString() });
      }

      if (path === "/api/auth/login" && method === "POST") {
        return corsJson(await withBody(handleLogin, request, env));
      }
      if (path === "/api/admin/login" && method === "POST") {
        return corsJson(await withBody(handleAdminLogin, request, env));
      }
      if (path === "/api/inquiries" && method === "POST") {
        return corsJson(await withBody(handleCreateInquiry, request, env), 201);
      }

      if (path === "/api/auth/logout" && method === "POST") {
        await deleteSession(env, request);
        return corsJson({ ok: true });
      }

      if (path === "/api/me" && method === "GET") {
        const session = await getSession(env, request);
        if (!session || session.role !== "client") return corsJson({ error: "Not signed in." }, 401);
        const client = await env.DB.prepare("SELECT id, email, name, data FROM clients WHERE id = ?")
          .bind(session.clientId)
          .first();
        if (!client) return corsJson({ error: "Not signed in." }, 401);
        let data: unknown = {};
        try {
          data = JSON.parse(String(client.data || "{}"));
        } catch {
          data = {};
        }
        return corsJson({ client: { id: client.id, email: client.email, name: client.name }, data });
      }

      // ---- admin routes ----
      if (path.startsWith("/api/admin")) {
        const session = await getSession(env, request);
        if (!session || session.role !== "admin") return corsJson({ error: "Admin access required." }, 401);

        if (path === "/api/admin/clients" && method === "GET") {
          return corsJson(await handleAdminListClients(env));
        }
        if (path === "/api/admin/clients" && method === "POST") {
          return corsJson(await withBody(handleAdminCreateClient, request, env), 201);
        }
        if (path === "/api/admin/summary" && method === "GET") {
          return corsJson(await handleAdminSummary(env));
        }
        if (path === "/api/admin/inquiries" && method === "GET") {
          return corsJson(await handleAdminListInquiries(request, env));
        }
        const inquiryMatch = path.match(/^\/api\/admin\/inquiries\/([A-Za-z0-9-]+)$/);
        if (inquiryMatch && method === "GET") {
          return corsJson(await handleAdminGetInquiry(env, inquiryMatch[1]));
        }
        if (inquiryMatch && method === "PUT") {
          return corsJson(await withBody(handleAdminUpdateInquiry, request, env, inquiryMatch[1]));
        }
        if (inquiryMatch && method === "DELETE") {
          return corsJson(await handleAdminDeleteInquiry(env, inquiryMatch[1]));
        }
        const match = path.match(/^\/api\/admin\/clients\/([A-Za-z0-9-]+)$/);
        if (match && method === "PUT") {
          return corsJson(await withBody(handleAdminUpdateClient, request, env, match[1]));
        }
        if (match && method === "DELETE") {
          return corsJson(await handleAdminDeleteClient(env, match[1]));
        }
      }

      return corsJson({ error: "Not found." }, 404);
    } catch (err) {
      console.error("portal-api error:", err);
      return corsJson({ error: "Portal API error. Try again shortly." }, 500);
    }
  },
} satisfies ExportedHandler<Env>;

/** Helper: pass request+env (and extra args) into a route handler. */
async function withBody(
  handler: (request: Request, env: Env, ...rest: any[]) => Promise<Response>,
  request: Request,
  env: Env,
  ...rest: any[]
): Promise<Response> {
  return handler(request, env, ...rest);
}
