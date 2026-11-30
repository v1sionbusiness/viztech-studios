/**
 * Viztech Studios — auth primitives for the Render backend.
 *
 * Security model (identical to backend/portal-api, the Cloudflare Worker):
 *   • Passwords: PBKDF2-SHA256, 310,000 iterations, 16-byte random salt,
 *     constant-time comparison — accounts created by either backend work on both.
 *   • Sessions: 256-bit random bearer tokens; only their SHA-256 hash is
 *     stored; 7-day expiry; revoked on logout and password reset.
 *   • The admin credential lives in server-side environment variables only
 *     (ADMIN_USERNAME / ADMIN_PASSWORD) — never in this repository, never in
 *     the database, never in any frontend bundle.
 */

const ITERATIONS = 310_000;
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const ID_ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";

const encoder = new TextEncoder();

function hex(bytes) {
  const view = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  return Array.from(view)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export function b64url(bytes) {
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return Buffer.from(bin, "binary").toString("base64url");
}

export async function sha256Hex(input) {
  const digest = await crypto.subtle.digest("SHA-256", encoder.encode(input));
  return hex(digest);
}

export function timingSafeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export async function derivePasswordHash(password, saltHex, iterations) {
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

export function randomSaltHex() {
  return hex(crypto.getRandomValues(new Uint8Array(16)));
}

export function randomToken() {
  return b64url(crypto.getRandomValues(new Uint8Array(32)));
}

export function newId(prefix, length = 6) {
  const rand = crypto.getRandomValues(new Uint8Array(length));
  let out = prefix;
  for (const b of rand) out += ID_ALPHABET[b % ID_ALPHABET.length];
  return out;
}

// ---------------------------------------------------------------- rate limits
// In-memory buckets, per process. Behind Render's proxy each instance has its
// own buckets; this is deliberately simple and dependency-free.

const buckets = new Map();

export function rateLimit(key, limit, windowMs) {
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

export function clientIp(req) {
  return (
    req.headers["x-forwarded-for"]?.split(",")[0]?.trim() ||
    req.headers["cf-connecting-ip"] ||
    req.socket?.remoteAddress ||
    "unknown"
  );
}

// ------------------------------------------------------------------ sessions

export async function createSession(collections, clientId, role) {
  const token = randomToken();
  const tokenHash = await sha256Hex(token);
  const expiresAt = new Date(Date.now() + SESSION_TTL_MS);
  await collections.sessions.insertOne({
    token_hash: tokenHash,
    client_id: clientId,
    role,
    expires_at: expiresAt,
    created_at: new Date().toISOString(),
  });
  return { token, expiresAt: expiresAt.getTime() };
}

export async function getSession(collections, req) {
  const auth = req.headers.authorization || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7).trim() : "";
  if (!token) return null;
  const tokenHash = await sha256Hex(token);
  const row = await collections.sessions.findOne({ token_hash: tokenHash });
  if (!row) return null;
  if (new Date(row.expires_at).getTime() < Date.now()) {
    await collections.sessions.deleteOne({ _id: row._id });
    return null;
  }
  return { clientId: String(row.client_id), role: String(row.role) };
}

export async function deleteSession(collections, req) {
  const auth = req.headers.authorization || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7).trim() : "";
  if (token) {
    const tokenHash = await sha256Hex(token);
    await collections.sessions.deleteOne({ token_hash: tokenHash });
  }
}

export { ITERATIONS, SESSION_TTL_MS };
