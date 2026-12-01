/**
 * Viztech Studios — API route handlers (Render backend, MongoDB Atlas).
 *
 * Same request/response contracts as backend/portal-api (the Cloudflare
 * Worker), so the site frontend works with either backend unchanged:
 *
 *   • Health check      GET    /api/health
 *   • Client login      POST   /api/auth/login         { email, password }
 *   • Logout            POST   /api/auth/logout        (Bearer)
 *   • Fresh data        GET    /api/me                 (Bearer)
 *   • Submit inquiry    POST   /api/inquiries          { brief fields }
 *   • Portal feedback   POST   /api/portal/feedback    (Bearer client) { type, subject, message, projectId? }
 *   • My feedback       GET    /api/portal/feedback    (Bearer client)
 *   • Admin login       POST   /api/admin/login        { username?, password }
 *   • Overview counts   GET    /api/admin/summary      (admin)
 *   • List clients      GET    /api/admin/clients      (admin)
 *   • Create client     POST   /api/admin/clients      (admin)
 *   • Client detail     GET    /api/admin/clients/:id  (admin — full doc incl. portal data)
 *   • Update client     PUT    /api/admin/clients/:id  (admin)
 *   • Delete client     DELETE /api/admin/clients/:id  (admin)
 *   • List inquiries    GET    /api/admin/inquiries    (admin, ?status=)
 *   • Inquiry detail    GET    /api/admin/inquiries/:id (admin)
 *   • Update inquiry    PUT    /api/admin/inquiries/:id (admin: status, notes)
 *   • Delete inquiry    DELETE /api/admin/inquiries/:id (admin)
 *   • List feedback     GET    /api/admin/feedback     (admin, ?status=)
 *   • Update feedback   PUT    /api/admin/feedback/:id (admin: status)
 *   • List files        GET    /api/admin/clients/:id/deliverables   (admin)
 *   • Upload file       POST   /api/admin/clients/:id/deliverables   (admin, base64 ≤ 15 MB)
 *   • Delete file       DELETE /api/admin/deliverables/:id           (admin)
 *   • My files          GET    /api/portal/deliverables              (Bearer client)
 *   • Download file     GET    /api/portal/deliverables/:id          (Bearer client, ownership-scoped)
 */

import {
  ITERATIONS,
  clientIp,
  createSession,
  deleteSession,
  derivePasswordHash,
  getSession,
  newId,
  randomSaltHex,
  rateLimit,
  timingSafeEqual,
} from "./auth.mjs";
import { databaseConfigured, databaseName, getDb } from "./db.mjs";

const MAX_BODY_BYTES = 256 * 1024;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const INQUIRY_STATUSES = ["new", "read", "quoted", "approved", "archived"];
const FEEDBACK_TYPES = ["revision", "approval", "question"];
const FEEDBACK_STATUSES = ["open", "acknowledged", "resolved"];

// ----------------------------------------------------------------- utilities

export function json(res, data, status = 200, extra = {}) {
  const payload = JSON.stringify(data);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    ...extra,
  });
  res.end(payload);
}

export function allowedOrigins() {
  return (process.env.ALLOWED_ORIGINS || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

export function corsHeaders(req) {
  const origin = req.headers.origin || "";
  const ok =
    origin &&
    (allowedOrigins().includes(origin) ||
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

export function readBody(req, maxBytes = MAX_BODY_BYTES) {
  return new Promise((resolve) => {
    const type = req.headers["content-type"] || "";
    if (!type.includes("application/json")) return resolve(null);
    const chunks = [];
    let size = 0;
    let aborted = false;
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        aborted = true;
        resolve(null);
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      if (aborted) return;
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString("utf8")));
      } catch {
        resolve(null);
      }
    });
    req.on("error", () => resolve(null));
  });
}

function clip(value, max) {
  if (typeof value !== "string") return null;
  const v = value.trim();
  if (!v) return null;
  return v.slice(0, max);
}

function notConfigured(res, what) {
  json(res, { error: `${what} is not configured on this server yet. Nothing is simulated — set it up and this endpoint goes live.` }, 503);
}

function dbDown(res, err) {
  console.error("[api] database error:", err?.message || err);
  json(
    res,
    { error: "The database could not be reached. Check MONGODB_URI (Atlas connection string) and the Atlas network access list, then try again." },
    503,
  );
}

// ------------------------------------------------------------------- health

export async function handleHealth(res) {
  const time = new Date().toISOString();
  if (!databaseConfigured()) {
    return json(res, { ok: true, service: "viztech-render-api", version: 1, time, db: false, dbError: "MONGODB_URI is not set." });
  }
  try {
    await getDb();
    return json(res, { ok: true, service: "viztech-render-api", version: 1, time, db: true, dbName: databaseName() });
  } catch (err) {
    console.error("[health] db:", err?.message || err);
    return json(res, { ok: true, service: "viztech-render-api", version: 1, time, db: false, dbError: "Database unreachable — check MONGODB_URI and Atlas network access." });
  }
}

// ----------------------------------------------------------- inquiries (public)

export async function handleCreateInquiry(req, res, _params, body) {
  try {
    if (!databaseConfigured()) return notConfigured(res, "The database (MONGODB_URI)");
    if (!rateLimit(`inquiry:${clientIp(req)}`, 5, 10 * 60_000)) {
      return json(res, { error: "Too many inquiries from this address. Try again later." }, 429);
    }
    if (!body || typeof body !== "object") return json(res, { error: "Invalid JSON body." }, 400);

    const name = clip(body.name, 120);
    const email = clip(body.email, 200)?.toLowerCase();
    const description = clip(body.description, 4000);
    if (!name || !email || !EMAIL_RE.test(email)) {
      return json(res, { error: "Fields required: name, email (valid address)." }, 400);
    }
    if (!description || description.length < 20) {
      return json(res, { error: "Describe the project in at least 20 characters." }, 400);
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
    const { inquiries } = await getDb();
    await inquiries.insertOne({
      _id: id,
      ...record,
      status: "new",
      notes: null,
      payload: { ...record, honeypot: Boolean(body.trap) },
      created_at: now,
      updated_at: now,
    });

    return json(res, { id, reference: id, received: now }, 201);
  } catch (err) {
    return dbDown(res, err);
  }
}

// ------------------------------------------------------------------- client login

export async function handleLogin(req, res, _params, body) {
  try {
    if (!databaseConfigured()) return notConfigured(res, "The database (MONGODB_URI)");
    if (!rateLimit(`login:${clientIp(req)}`, 10, 60_000)) {
      return json(res, { error: "Too many attempts. Wait a minute and try again." }, 429);
    }
    const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
    const password = typeof body?.password === "string" ? body.password : "";
    if (!EMAIL_RE.test(email) || password.length < 8) {
      return json(res, { error: "Invalid email or password." }, 401);
    }
    const { clients, sessions } = await getDb();
    const client = await clients.findOne({ email });
    const genericError = { error: "Invalid email or password." };
    if (!client) return json(res, genericError, 401);
    const hash = await derivePasswordHash(password, String(client.pass_salt), Number(client.pass_iterations) || ITERATIONS);
    if (!timingSafeEqual(hash, String(client.pass_hash))) return json(res, genericError, 401);

    // Clean up this client's expired sessions before issuing a fresh one.
    await sessions.deleteMany({ role: "client", client_id: client.id, expires_at: { $lt: new Date() } });
    const session = await createSession({ sessions }, String(client.id), "client");
    return json(res, { token: session.token, expiresAt: session.expiresAt, data: client.data ?? {} });
  } catch (err) {
    return dbDown(res, err);
  }
}

export async function handleLogout(req, res) {
  try {
    if (databaseConfigured()) {
      const { sessions } = await getDb();
      await deleteSession({ sessions }, req);
    }
    return json(res, { ok: true });
  } catch (err) {
    return dbDown(res, err);
  }
}

export async function handleMe(req, res) {
  try {
    if (!databaseConfigured()) return notConfigured(res, "The database (MONGODB_URI)");
    const { clients, sessions } = await getDb();
    const session = await getSession({ sessions }, req);
    if (!session || session.role !== "client") return json(res, { error: "Not signed in." }, 401);
    const client = await clients.findOne({ id: session.clientId });
    if (!client) return json(res, { error: "Not signed in." }, 401);
    return json(res, { client: { id: client.id, email: client.email, name: client.name }, data: client.data ?? {} });
  } catch (err) {
    return dbDown(res, err);
  }
}

// ------------------------------------------------------- portal feedback
// Clients persist revision requests / approvals / questions instead of
// relying on email only. Requires a client bearer session.

function clipOrNull(value, max) {
  return clip(value, max);
}

export async function handlePortalFeedbackCreate(req, res, _params, body) {
  try {
    if (!databaseConfigured()) return notConfigured(res, "The database (MONGODB_URI)");
    if (!rateLimit(`feedback:${clientIp(req)}`, 10, 10 * 60_000)) {
      return json(res, { error: "Too many requests. Try again later." }, 429);
    }
    const { sessions, clients, feedback } = await getDb();
    const session = await getSession({ sessions }, req);
    if (!session || session.role !== "client") {
      return json(res, { error: "Sign in to your client portal first." }, 401);
    }
    if (!body || typeof body !== "object") return json(res, { error: "Invalid JSON body." }, 400);

    const type = typeof body.type === "string" ? body.type.trim() : "";
    if (!FEEDBACK_TYPES.includes(type)) {
      return json(res, { error: `Type must be one of: ${FEEDBACK_TYPES.join(", ")}.` }, 400);
    }
    const message = clip(body.message, 2000);
    if (!message || message.length < 10) {
      return json(res, { error: "Describe the request in at least 10 characters." }, 400);
    }
    const record = {
      client_id: session.clientId,
      type,
      subject: clipOrNull(body.subject, 160),
      project_id: clipOrNull(body.projectId, 60),
      message,
    };
    const id = newId("VZ-FB-");
    const now = new Date().toISOString();
    await feedback.insertOne({ _id: id, ...record, status: "open", created_at: now, updated_at: now });
    const client = await clients.findOne({ id: session.clientId }, { projection: { name: 1, email: 1 } });
    console.log(`[feedback] ${id} (${type}) from ${client?.email || session.clientId}`);
    return json(res, { id, reference: id, type, status: "open", received: now }, 201);
  } catch (err) {
    return dbDown(res, err);
  }
}

export async function handlePortalFeedbackList(req, res) {
  try {
    if (!databaseConfigured()) return notConfigured(res, "The database (MONGODB_URI)");
    const { sessions, feedback } = await getDb();
    const session = await getSession({ sessions }, req);
    if (!session || session.role !== "client") {
      return json(res, { error: "Sign in to your client portal first." }, 401);
    }
    const rows = await feedback
      .find({ client_id: session.clientId }, { projection: { client_id: 0 } })
      .sort({ created_at: -1 })
      .limit(50)
      .toArray();
    return json(res, { feedback: rows.map(({ _id, ...rest }) => ({ ...rest, id: String(_id) })) });
  } catch (err) {
    return dbDown(res, err);
  }
}

// --------------------------------------------------------------- admin: feedback

export async function handleAdminListFeedback(req, res, _params, _body, query) {
  try {
    const { feedback, clients } = await getDb();
    const filter = {};
    if (query.get("status") && FEEDBACK_STATUSES.includes(query.get("status"))) {
      filter.status = query.get("status");
    }
    const rows = await feedback
      .find(filter, { projection: {} })
      .sort({ created_at: -1 })
      .limit(200)
      .toArray();
    // Attach the client's name/email for the dashboard (one cheap query).
    const clientIds = [...new Set(rows.map((r) => String(r.client_id)))];
    const clientDocs = clientIds.length
      ? await clients.find({ id: { $in: clientIds } }, { projection: { id: 1, name: 1, email: 1 } }).toArray()
      : [];
    const byId = new Map(clientDocs.map((c) => [String(c.id), { name: c.name, email: c.email }]));
    return json(res, {
      feedback: rows.map(({ _id, ...rest }) => ({
        ...rest,
        id: String(_id),
        client: byId.get(String(rest.client_id)) || null,
      })),
    });
  } catch (err) {
    return dbDown(res, err);
  }
}

export async function handleAdminUpdateFeedback(res, id, body) {
  try {
    const { feedback } = await getDb();
    const status = typeof body?.status === "string" ? body.status.trim() : "";
    if (!FEEDBACK_STATUSES.includes(status)) {
      return json(res, { error: `Status must be one of: ${FEEDBACK_STATUSES.join(", ")}.` }, 400);
    }
    const now = new Date().toISOString();
    const result = await feedback.updateOne({ _id: id }, { $set: { status, updated_at: now } });
    if (result.matchedCount === 0) return json(res, { error: "Feedback not found." }, 404);
    return json(res, { id, status, updated: now });
  } catch (err) {
    return dbDown(res, err);
  }
}

// ------------------------------------------------------------------- admin login

export async function handleAdminLogin(req, res, _params, body) {
  try {
    if (!rateLimit(`admin:${clientIp(req)}`, 5, 60_000)) {
      return json(res, { error: "Too many attempts. Wait a minute and try again." }, 429);
    }
    const adminPassword = (process.env.ADMIN_PASSWORD || "").trim();
    const adminUsername = (process.env.ADMIN_USERNAME || "admin").trim();
    if (!adminPassword) {
      return json(res, { error: "Admin sign-in is not configured on this server yet (ADMIN_PASSWORD missing). Nothing is simulated." }, 503);
    }
    const username = typeof body?.username === "string" ? body.username.trim().toLowerCase() : "";
    const password = typeof body?.password === "string" ? body.password : "";
    if (username && username !== adminUsername.toLowerCase()) {
      return json(res, { error: "Invalid admin username or password." }, 401);
    }
    // Compare digests, not raw secrets, to keep comparisons constant-time.
    const a = (await crypto.subtle.digest("SHA-256", new TextEncoder().encode(password)));
    const b = (await crypto.subtle.digest("SHA-256", new TextEncoder().encode(adminPassword)));
    const hexA = Buffer.from(a).toString("hex");
    const hexB = Buffer.from(b).toString("hex");
    if (!password || !timingSafeEqual(hexA, hexB)) {
      return json(res, { error: "Invalid admin username or password." }, 401);
    }
    const { sessions } = await getDb();
    const session = await createSession({ sessions }, "admin", "admin");
    return json(res, { token: session.token, expiresAt: session.expiresAt });
  } catch (err) {
    return dbDown(res, err);
  }
}

// ------------------------------------------------------------------- admin: summary

function requireAdmin(res) {
  // Authorization happens in the router; this helper is documentation.
  return true;
}
void requireAdmin;

export async function handleAdminSummary(req, res) {
  try {
    const { clients, inquiries } = await getDb();
    const clientCount = await clients.countDocuments();
    const total = await inquiries.countDocuments();
    const byStatus = {};
    for (const row of await inquiries.aggregate([{ $group: { _id: "$status", n: { $sum: 1 } } }]).toArray()) {
      byStatus[String(row._id)] = Number(row.n);
    }
    const recent = await inquiries
      .find({}, { projection: { _id: 1, name: 1, service: 1, status: 1, created_at: 1 } })
      .sort({ created_at: -1 })
      .limit(8)
      .toArray();
    return json(res, {
      clients: clientCount,
      inquiries: { total, byStatus },
      recentInquiries: recent.map((r) => ({ id: r._id, name: r.name, service: r.service, status: r.status, created_at: r.created_at })),
      generatedAt: new Date().toISOString(),
    });
  } catch (err) {
    return dbDown(res, err);
  }
}

// ------------------------------------------------------------------- admin: inquiries

export async function handleAdminListInquiries(req, res, _params, _body, query) {
  try {
    const { inquiries } = await getDb();
    const filter = {};
    if (query.get("status") && INQUIRY_STATUSES.includes(query.get("status"))) {
      filter.status = query.get("status");
    }
    const rows = await inquiries
      .find(filter, { projection: { payload: 0 } })
      .sort({ created_at: -1 })
      .limit(200)
      .toArray();
    return json(res, {
      inquiries: rows.map(({ _id, ...rest }) => ({ ...rest, id: String(_id) })),
    });
  } catch (err) {
    return dbDown(res, err);
  }
}

export async function handleAdminGetInquiry(res, id) {
  try {
    const { inquiries } = await getDb();
    const row = await inquiries.findOne({ _id: id });
    if (!row) return json(res, { error: "Inquiry not found." }, 404);
    return json(res, { inquiry: { ...row, id: String(row._id) } });
  } catch (err) {
    return dbDown(res, err);
  }
}

export async function handleAdminUpdateInquiry(res, id, body) {
  try {
    const { inquiries } = await getDb();
    const now = new Date().toISOString();
    const update = { updated_at: now };
    if (typeof body?.status === "string") {
      if (!INQUIRY_STATUSES.includes(body.status)) {
        return json(res, { error: `Status must be one of: ${INQUIRY_STATUSES.join(", ")}.` }, 400);
      }
      update.status = body.status;
    }
    if (typeof body?.notes === "string") {
      update.notes = body.notes.slice(0, 4000);
    }
    const result = await inquiries.updateOne({ _id: id }, { $set: update });
    if (result.matchedCount === 0) return json(res, { error: "Inquiry not found." }, 404);
    return json(res, { id, updated: now });
  } catch (err) {
    return dbDown(res, err);
  }
}

export async function handleAdminDeleteInquiry(res, id) {
  try {
    const { inquiries } = await getDb();
    const result = await inquiries.deleteOne({ _id: id });
    if (result.deletedCount === 0) return json(res, { error: "Inquiry not found." }, 404);
    return json(res, { id, deleted: true });
  } catch (err) {
    return dbDown(res, err);
  }
}

// ------------------------------------------------------------------- admin: clients

function publicClient({ id, email, name, created_at, updated_at }) {
  return { id, email, name, created_at, updated_at };
}

/**
 * Guarantees the portal-data shape the frontend renders: the client block,
 * the access id and the four list fields always exist. Without this, portal
 * data saved from the dashboard without a `client` block crashes the client
 * portal after login ("Cannot read properties of undefined (reading
 * 'company')") — the exact class of silent breakage this fix removes.
 */
function normalizePortalDataShape(data, { name, email, id }) {
  const d = data && typeof data === "object" ? data : {};
  if (!Array.isArray(d.projects)) d.projects = [];
  if (!Array.isArray(d.announcements)) d.announcements = [];
  if (!Array.isArray(d.invoices)) d.invoices = [];
  if (!Array.isArray(d.history)) d.history = [];
  const incoming = d.client && typeof d.client === "object" ? d.client : {};
  d.client = {
    name: incoming.name || name,
    email: incoming.email || email,
    ...(incoming.company ? { company: incoming.company } : {}),
  };
  if (typeof d.id !== "string" || !d.id) d.id = id;
  return d;
}

export async function handleAdminListClients(_req, res, _params, _body, _query) {
  try {
    const { clients } = await getDb();
    const rows = await clients.find({}, { projection: { _id: 0 } }).sort({ created_at: -1 }).toArray();
    return json(res, { clients: rows.map(publicClient) });
  } catch (err) {
    return dbDown(res, err);
  }
}

export async function handleAdminCreateClient(_req, res, _params, body, _query) {
  try {
    const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const password = typeof body?.password === "string" ? body.password : "";
    if (!EMAIL_RE.test(email) || !name || password.length < 8) {
      return json(res, { error: "Fields required: email, name, password (min 8 characters)." }, 400);
    }
    const { clients } = await getDb();
    const existing = await clients.findOne({ email }, { projection: { _id: 1 } });
    if (existing) return json(res, { error: "A client with that email already exists." }, 409);

    const saltHex = randomSaltHex();
    const passHash = await derivePasswordHash(password, saltHex, ITERATIONS);
    const id = newId("VZ-");
    const now = new Date().toISOString();
    const data = normalizePortalDataShape(
      body.data && typeof body.data === "object" ? body.data : {},
      { name, email, id },
    );
    await clients.insertOne({
      id,
      email,
      name,
      pass_salt: saltHex,
      pass_hash: passHash,
      pass_iterations: ITERATIONS,
      data,
      created_at: now,
      updated_at: now,
    });
    return json(res, { id, email, name, created: now }, 201);
  } catch (err) {
    if (err?.code === 11000) return json(res, { error: "A client with that email already exists." }, 409);
    return dbDown(res, err);
  }
}

export async function handleAdminGetClient(res, id) {
  try {
    const { clients } = await getDb();
    const client = await clients.findOne({ id });
    if (!client) return json(res, { error: "Client not found." }, 404);
    return json(res, {
      client: {
        id: client.id,
        email: client.email,
        name: client.name,
        created_at: client.created_at,
        updated_at: client.updated_at,
        data: client.data && typeof client.data === "object" ? client.data : {},
      },
    });
  } catch (err) {
    return dbDown(res, err);
  }
}

export async function handleAdminUpdateClient(res, id, body) {
  try {
    const { clients, sessions } = await getDb();
    const now = new Date().toISOString();
    const client = await clients.findOne({ id }, { projection: { _id: 1, name: 1, email: 1 } });
    if (!client) return json(res, { error: "Client not found." }, 404);

    const update = { updated_at: now };
    if (typeof body?.name === "string" && body.name.trim()) update.name = body.name.trim();
    if (body?.data && typeof body.data === "object") {
      // Keep the stored portal data renderable no matter what the dashboard sent.
      update.data = normalizePortalDataShape(body.data, {
        name: update.name ?? client.name ?? "",
        email: client.email ?? "",
        id,
      });
    }

    if (typeof body?.password === "string" && body.password.length >= 8) {
      const saltHex = randomSaltHex();
      update.pass_salt = saltHex;
      update.pass_hash = await derivePasswordHash(body.password, saltHex, ITERATIONS);
      update.pass_iterations = ITERATIONS;
    }

    const result = await clients.updateOne({ id }, { $set: update });
    if (result.matchedCount === 0) return json(res, { error: "Client not found." }, 404);

    // A password reset revokes that client's sessions.
    if (update.pass_hash) {
      await sessions.deleteMany({ client_id: id, role: "client" });
    }
    return json(res, { id, updated: now });
  } catch (err) {
    return dbDown(res, err);
  }
}

export async function handleAdminDeleteClient(res, id) {
  try {
    const { clients, sessions } = await getDb();
    const client = await clients.findOne({ id }, { projection: { _id: 1 } });
    if (!client) return json(res, { error: "Client not found." }, 404);
    await sessions.deleteMany({ client_id: id });
    await clients.deleteOne({ id });
    return json(res, { id, deleted: true });
  } catch (err) {
    return dbDown(res, err);
  }
}

// ------------------------------------------------------------------- deliverables
// Files the studio hands to a client: uploaded from the admin dashboard,
// stored in MongoDB (BSON binary), downloadable only through the owning
// client's session. A client requesting another client's file gets the same
// 404 as a missing file — nothing about other clients ever leaks.

const MAX_FILE_BYTES = 15 * 1024 * 1024; // one BSON document caps at 16 MB
const DEFAULT_FILE_MIME = "application/octet-stream";

function contentDispositionFor(filename) {
  const raw = filename || "file";
  const ascii = raw.replace(/[^\w.() -]+/g, "_").replace(/"/g, "") || "file";
  return `attachment; filename="${ascii}"; filename*=UTF-8''${encodeURIComponent(raw)}`;
}

export async function handleAdminListDeliverables(res, clientId) {
  try {
    const { deliverables } = await getDb();
    const rows = await deliverables
      .find({ client_id: clientId }, { projection: { data: 0 } })
      .sort({ uploaded_at: -1 })
      .limit(200)
      .toArray();
    return json(res, {
      deliverables: rows.map(({ _id, ...rest }) => ({ ...rest, id: String(_id) })),
    });
  } catch (err) {
    return dbDown(res, err);
  }
}

export async function handleAdminUploadDeliverable(_req, res, clientId, body) {
  try {
    if (!body || typeof body !== "object") return json(res, { error: "Invalid JSON body." }, 400);
    const title = clip(body.title, 160);
    const filename = clip(body.filename, 200);
    const mime = clip(body.mime, 120) || DEFAULT_FILE_MIME;
    const projectId = clip(body.projectId, 60);
    if (!title || !filename) {
      return json(res, { error: "Fields required: title, filename." }, 400);
    }
    const dataB64 = typeof body.data === "string" ? body.data : "";
    if (!dataB64) return json(res, { error: "No file data received." }, 400);
    const buf = Buffer.from(dataB64, "base64");
    if (!buf.length) return json(res, { error: "The file decoded to zero bytes." }, 400);
    if (buf.length > MAX_FILE_BYTES) {
      return json(res, { error: "File too large — the limit is 15 MB per file. For bigger assets, publish a link instead." }, 413);
    }

    const { clients, deliverables } = await getDb();
    const client = await clients.findOne({ id: clientId }, { projection: { _id: 1 } });
    if (!client) return json(res, { error: "Client not found." }, 404);

    const id = newId("VZ-DL-");
    const now = new Date().toISOString();
    await deliverables.insertOne({
      _id: id,
      client_id: clientId,
      project_id: projectId || null,
      title,
      filename,
      mime,
      size: buf.length,
      data: buf,
      uploaded_at: now,
    });
    return json(res, {
      id,
      project_id: projectId || null,
      title,
      filename,
      mime,
      size: buf.length,
      uploaded_at: now,
      // The portal-side deliverable entry points here; the client's own
      // session is what authorizes the download.
      url: `/api/portal/deliverables/${id}`,
    }, 201);
  } catch (err) {
    return dbDown(res, err);
  }
}

export async function handleAdminDeleteDeliverable(res, id) {
  try {
    const { deliverables } = await getDb();
    const result = await deliverables.deleteOne({ _id: id });
    if (result.deletedCount === 0) return json(res, { error: "File not found." }, 404);
    return json(res, { id, deleted: true });
  } catch (err) {
    return dbDown(res, err);
  }
}

export async function handlePortalDeliverablesList(req, res) {
  try {
    if (!databaseConfigured()) return notConfigured(res, "The database (MONGODB_URI)");
    const { sessions, deliverables } = await getDb();
    const session = await getSession({ sessions }, req);
    if (!session || session.role !== "client") {
      return json(res, { error: "Sign in to your client portal first." }, 401);
    }
    const rows = await deliverables
      .find({ client_id: session.clientId }, { projection: { data: 0, client_id: 0 } })
      .sort({ uploaded_at: -1 })
      .limit(100)
      .toArray();
    return json(res, {
      deliverables: rows.map(({ _id, ...rest }) => ({ ...rest, id: String(_id) })),
    });
  } catch (err) {
    return dbDown(res, err);
  }
}

export async function handlePortalDeliverableDownload(req, res, id) {
  // Streams the stored bytes — not a JSON route, so it manages its own errors.
  try {
    if (!databaseConfigured()) {
      return json(res, { error: "The database (MONGODB_URI) is not configured on this server yet." }, 503);
    }
    const { sessions, deliverables } = await getDb();
    const session = await getSession({ sessions }, req);
    if (!session || session.role !== "client") {
      return json(res, { error: "Sign in to your client portal to download files." }, 401);
    }
    const file = await deliverables.findOne({ _id: id });
    if (!file || String(file.client_id) !== String(session.clientId)) {
      // Identical answer whether the file is missing or belongs to someone else.
      return json(res, { error: "File not found." }, 404);
    }
    const data = Buffer.isBuffer(file.data) ? file.data : Buffer.from(file.data?.buffer ?? file.data ?? []);
    if (!data.length) return json(res, { error: "File not found." }, 404);
    res.writeHead(200, {
      "Content-Type": file.mime || DEFAULT_FILE_MIME,
      "Content-Length": data.length,
      "Content-Disposition": contentDispositionFor(file.filename),
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    });
    res.end(data);
  } catch (err) {
    console.error("[api] deliverable download error:", err?.message || err);
    if (!res.headersSent) {
      json(res, { error: "Download failed. Try again shortly." }, 500);
    }
  }
}
