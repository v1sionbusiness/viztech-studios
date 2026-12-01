/**
 * Viztech Studios — production server for Render.
 *
 * One Node process serves the whole studio:
 *   • the static Next.js export in out/  (built by `npm run build:pages`)
 *   • the studio API under /api/*, backed by MongoDB Atlas
 *
 * Configuration (Render → Environment):
 *   MONGODB_URI      Atlas connection string          (required for the API)
 *   MONGODB_DB       database name                    (default: viztech)
 *   ADMIN_USERNAME   admin sign-in username           (default: admin)
 *   ADMIN_PASSWORD   admin sign-in password           (required for /admin)
 *   ALLOWED_ORIGINS  optional extra CORS origins, comma-separated
 *   OUT_DIR          where the static build lives     (default: <repo>/out)
 *   PORT             listen port (Render sets this)   (default: 3000)
 *
 * Run: node backend/render-api/server.mjs
 */

import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize, resolve, sep } from "node:path";

import {
  allowedOrigins,
  corsHeaders,
  handleAdminCreateClient,
  handleAdminDeleteClient,
  handleAdminDeleteDeliverable,
  handleAdminDeleteInquiry,
  handleAdminGetClient,
  handleAdminGetInquiry,
  handleAdminListClients,
  handleAdminListDeliverables,
  handleAdminListFeedback,
  handleAdminListInquiries,
  handleAdminLogin,
  handleAdminSummary,
  handleAdminUpdateClient,
  handleAdminUpdateFeedback,
  handleAdminUpdateInquiry,
  handleAdminUploadDeliverable,
  handleCreateInquiry,
  handleHealth,
  handleLogin,
  handleLogout,
  handleMe,
  handlePortalDeliverableDownload,
  handlePortalDeliverablesList,
  handlePortalFeedbackCreate,
  handlePortalFeedbackList,
  json,
  readBody,
} from "./api.mjs";
import { databaseConfigured, getDb } from "./db.mjs";
import { getSession } from "./auth.mjs";

const PORT = Number(process.env.PORT || 3000);
const OUT_DIR = process.env.OUT_DIR
  ? resolve(process.env.OUT_DIR)
  : resolve(process.cwd(), "out");

// ------------------------------------------------------------- static files

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".map": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".pdf": "application/pdf",
};

function cacheControlFor(pathname) {
  // hashed Next.js assets are immutable; private portal data never caches;
  // everything else revalidates so deploys show up immediately.
  if (pathname.startsWith("/_next/")) return "public, max-age=31536000, immutable";
  if (pathname.startsWith("/portal/data/")) return "no-store";
  return "no-cache";
}

function securityHeaders(res) {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("X-Frame-Options", "SAMEORIGIN");
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
}

async function serveStatic(req, res, pathname) {
  let decoded;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    res.writeHead(400).end("Bad request");
    return;
  }
  // Resolve inside OUT_DIR only — no path traversal.
  const safePath = normalize(decoded).replace(/^(\.\.[/\\])+/, "");
  const target = join(OUT_DIR, safePath);
  if (!resolve(target).startsWith(OUT_DIR + sep) && resolve(target) !== OUT_DIR) {
    res.writeHead(403).end("Forbidden");
    return;
  }

  const candidates = [];
  if (decoded.endsWith("/")) {
    candidates.push(join(target, "index.html"));
  } else {
    candidates.push(target);
    if (!extname(decoded)) candidates.push(join(target, "index.html"));
  }

  for (const file of candidates) {
    try {
      const info = await stat(file);
      if (!info.isFile()) continue;
      const data = await readFile(file);
      securityHeaders(res);
      res.writeHead(200, {
        "Content-Type": MIME[extname(file).toLowerCase()] || "application/octet-stream",
        "Cache-Control": cacheControlFor(decoded),
        "Content-Length": data.length,
      });
      res.end(data);
      return;
    } catch (err) {
      // Header-setting errors are real bugs — surface them.
      if (err && /** @type {NodeJS.ErrnoException} */ (err).code !== "ENOENT") {
        console.error("[static]", file, err?.message || err);
      }
      /* try next candidate */
    }
  }

  // Custom 404 page when the build provides one.
  try {
    const data = await readFile(join(OUT_DIR, "404.html"));
    securityHeaders(res);
    res.writeHead(404, {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-cache",
      "Content-Length": data.length,
    });
    res.end(data);
  } catch {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Not found");
  }
}

// ------------------------------------------------------------------- router

// [method, pattern, handler(req, res, params, body, query)] — GET /api/health
// and the public routes are matched explicitly above.
const ROUTES = [
  ["POST", /^\/api\/auth\/login$/, handleLogin],
  ["POST", /^\/api\/auth\/logout$/, handleLogout],
  ["GET", /^\/api\/me$/, handleMe],
  ["POST", /^\/api\/inquiries$/, handleCreateInquiry],
  ["POST", /^\/api\/portal\/feedback$/, handlePortalFeedbackCreate],
  ["GET", /^\/api\/portal\/feedback$/, handlePortalFeedbackList],
  ["GET", /^\/api\/portal\/deliverables$/, handlePortalDeliverablesList],
  ["POST", /^\/api\/admin\/login$/, handleAdminLogin],
  ["GET", /^\/api\/admin\/summary$/, handleAdminSummary],
  ["GET", /^\/api\/admin\/clients$/, handleAdminListClients],
  ["POST", /^\/api\/admin\/clients$/, handleAdminCreateClient],
  ["GET", /^\/api\/admin\/inquiries$/, handleAdminListInquiries],
  ["GET", /^\/api\/admin\/feedback$/, handleAdminListFeedback],
];

const PARAM_ROUTES = [
  ["GET", /^\/api\/admin\/clients\/([A-Za-z0-9-]+)$/, handleAdminGetClient],
  ["PUT", /^\/api\/admin\/clients\/([A-Za-z0-9-]+)$/, handleAdminUpdateClient],
  ["DELETE", /^\/api\/admin\/clients\/([A-Za-z0-9-]+)$/, handleAdminDeleteClient],
  ["GET", /^\/api\/admin\/inquiries\/([A-Za-z0-9-]+)$/, handleAdminGetInquiry],
  ["PUT", /^\/api\/admin\/inquiries\/([A-Za-z0-9-]+)$/, handleAdminUpdateInquiry],
  ["DELETE", /^\/api\/admin\/inquiries\/([A-Za-z0-9-]+)$/, handleAdminDeleteInquiry],
  ["PUT", /^\/api\/admin\/feedback\/([A-Za-z0-9-]+)$/, handleAdminUpdateFeedback],
  ["DELETE", /^\/api\/admin\/deliverables\/([A-Za-z0-9-]+)$/, handleAdminDeleteDeliverable],
];

async function handleApi(req, res, url) {
  const cors = corsHeaders(req);
  const method = req.method.toUpperCase();

  if (method === "OPTIONS") {
    res.writeHead(204, cors).end();
    return;
  }

  const path = url.pathname.replace(/\/+$/, "") || "/";
  const send = (data, status = 200) => json(res, data, status, cors);

  try {
    if (path === "/api/health" && method === "GET") {
      return await handleHealth(res);
    }

    // Public routes
    if (path === "/api/auth/login" && method === "POST") {
      return await handleLogin(req, res, null, await readBody(req), url.searchParams);
    }
    if (path === "/api/admin/login" && method === "POST") {
      return await handleAdminLogin(req, res, null, await readBody(req), url.searchParams);
    }
    if (path === "/api/inquiries" && method === "POST") {
      return await handleCreateInquiry(req, res, null, await readBody(req), url.searchParams);
    }
    if (path === "/api/portal/feedback" && method === "POST") {
      return await handlePortalFeedbackCreate(req, res, null, await readBody(req), url.searchParams);
    }
    if (path === "/api/portal/feedback" && method === "GET") {
      return await handlePortalFeedbackList(req, res, null, null, url.searchParams);
    }
    if (path === "/api/portal/deliverables" && method === "GET") {
      return await handlePortalDeliverablesList(req, res, null, null, url.searchParams);
    }
    if (path === "/api/auth/logout" && method === "POST") {
      return await handleLogout(req, res, null, null, url.searchParams);
    }

    // Everything below requires a live session.
    if (path === "/api/me" && method === "GET") {
      return await handleMe(req, res, null, null, url.searchParams);
    }

    // Deliverable file download — client-session scoped, streams binary.
    const downloadMatch = path.match(/^\/api\/portal\/deliverables\/([A-Za-z0-9-]+)$/);
    if (downloadMatch && method === "GET") {
      return await handlePortalDeliverableDownload(req, res, downloadMatch[1]);
    }

    if (path.startsWith("/api/admin")) {
      if (!databaseConfigured()) {
        return send({ error: "The database (MONGODB_URI) is not configured on this server yet. Nothing is simulated." }, 503);
      }
      const { sessions } = await getDb();
      const session = await getSession({ sessions }, req);
      if (!session || session.role !== "admin") {
        return send({ error: "Admin access required." }, 401);
      }

      // Two-capture admin routes (per-client deliverable files). The upload
      // accepts a much larger body than the default JSON cap.
      const filesMatch = path.match(/^\/api\/admin\/clients\/([A-Za-z0-9-]+)\/deliverables$/);
      if (filesMatch && method === "POST") {
        const body = await readBody(req, 32 * 1024 * 1024); // base64 of a 15 MB file
        return await handleAdminUploadDeliverable(req, res, filesMatch[1], body);
      }
      if (filesMatch && method === "GET") {
        return await handleAdminListDeliverables(res, filesMatch[1]);
      }

      const body = ["POST", "PUT"].includes(method) ? await readBody(req) : null;

      for (const [m, pattern, handler] of PARAM_ROUTES) {
        const match = path.match(pattern);
        if (m === method && match) {
          return await handler(res, match[1], body);
        }
      }
      for (const [m, pattern, handler] of ROUTES) {
        if (m === method && pattern.test(path)) {
          return await handler(req, res, null, body, url.searchParams);
        }
      }
      return send({ error: "Not found." }, 404);
    }

    return send({ error: "Not found." }, 404);
  } catch (err) {
    console.error("[api] error:", err?.stack || err);
    return send({ error: "API error. Try again shortly." }, 500);
  }
}

// -------------------------------------------------------------------- server

// Resilience: a stray async error must never kill the whole service on
// Render. Log it and keep serving — Render restarts the process only on a
// real crash (exit/OOM), and every request handler already catches its own.
process.on("uncaughtException", (err) => {
  console.error("[server] uncaughtException:", err?.stack || err);
});
process.on("unhandledRejection", (reason) => {
  console.error("[server] unhandledRejection:", reason?.stack || String(reason));
});

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
    if (url.pathname === "/api" || url.pathname.startsWith("/api/")) {
      return await handleApi(req, res, url);
    }
    return await serveStatic(req, res, url.pathname);
  } catch (err) {
    console.error("[server] fatal:", err?.stack || err);
    if (!res.headersSent) {
      res.writeHead(500, { "Content-Type": "application/json" });
    }
    res.end(JSON.stringify({ error: "Server error." }));
  }
});

server.listen(PORT, () => {
  console.log(
    `[viztech] listening on :${PORT} — static from ${OUT_DIR}, database ${databaseConfigured() ? "configured (MongoDB Atlas)" : "NOT configured (API returns honest 503s)"}`,
  );
  if (!process.env.ADMIN_PASSWORD) {
    console.warn("[viztech] ADMIN_PASSWORD is not set — /admin sign-in stays disabled until it is.");
  }
});
