// Encrypts the client portal data for publication.
//
//   reads   portal/clients/*.json   — plain client data (git-ignored, NEVER committed)
//           portal/codes.json        — { "VZ-XXXXXX": "access code" } (git-ignored)
//   writes  public/portal/data/<ID>.json  — AES-256-GCM encrypted, per client
//           public/portal/clients.json     — public manifest: Access IDs only
//
// Crypto matches the browser (src/lib/portal-crypto.ts) exactly:
//   key = PBKDF2-SHA256(access code, 16-byte random salt, 310,000 iterations)
//   data = AES-256-GCM(payload, random 12-byte IV)
//
// Run:  bun run portal:build   (or: node scripts/portal-build.mjs)
// Then commit and push public/portal — the site deploys with the new data.

import { readFileSync, writeFileSync, readdirSync, mkdirSync, existsSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const CLIENTS_DIR = join(ROOT, "portal", "clients");
const CODES_FILE = join(ROOT, "portal", "codes.json");
const DATA_DIR = join(ROOT, "public", "portal", "data");
const MANIFEST = join(ROOT, "public", "portal", "clients.json");

const ITERATIONS = 310_000;
const encoder = new TextEncoder();

if (!existsSync(CODES_FILE)) {
  console.error(
    "[portal] portal/codes.json not found. Create clients first:  bun run portal:new \"Client name\"",
  );
  process.exit(1);
}

const codes = JSON.parse(readFileSync(CODES_FILE, "utf8"));
const files = existsSync(CLIENTS_DIR)
  ? readdirSync(CLIENTS_DIR).filter((f) => f.endsWith(".json") && !f.startsWith("_"))
  : [];

if (!files.length) {
  console.log("[portal] no client files in portal/clients/ — nothing to publish.");
}

mkdirSync(DATA_DIR, { recursive: true });

// remove stale encrypted files (e.g. a client that was deleted locally)
const expected = new Set(files.map((f) => f.replace(/\.json$/, "")));

const b64 = (buf) => Buffer.from(buf).toString("base64");
const manifest = [];

for (const file of files) {
  const id = file.replace(/\.json$/, "");
  const code = codes[id];
  if (!code) {
    console.warn(`[portal] SKIP ${file}: no access code in portal/codes.json — run portal:new or add it.`);
    continue;
  }
  const payload = readFileSync(join(CLIENTS_DIR, file), "utf8");
  let client;
  try {
    client = JSON.parse(payload);
  } catch (err) {
    console.warn(`[portal] SKIP ${file}: invalid JSON (${err.message})`);
    continue;
  }
  if (client.id !== id) {
    console.warn(`[portal] SKIP ${file}: file name and data.id must match (found "${client.id}").`);
    continue;
  }

  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    encoder.encode(code),
    "PBKDF2",
    false,
    ["deriveKey"],
  );
  const key = await crypto.subtle.deriveKey(
    { name: "PBKDF2", hash: "SHA-256", salt, iterations: ITERATIONS },
    keyMaterial,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt"],
  );
  const ct = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    key,
    encoder.encode(JSON.stringify(client)),
  );

  writeFileSync(
    join(DATA_DIR, `${id}.json`),
    `${JSON.stringify(
      {
        v: 1,
        kdf: { name: "PBKDF2", hash: "SHA-256", iterations: ITERATIONS },
        salt: b64(salt),
        iv: b64(iv),
        ct: b64(ct),
      },
      null,
      2,
    )}\n`,
  );
  manifest.push({ id, updatedAt: new Date().toISOString() });
  console.log(`[portal] encrypted ${id} (${client.projects?.length ?? 0} project(s))`);
}

// drop encrypted files whose plain source no longer exists
if (existsSync(DATA_DIR)) {
  for (const f of readdirSync(DATA_DIR)) {
    const id = f.replace(/\.json$/, "");
    if (f.endsWith(".json") && !expected.has(id) && manifest.some((m) => m.id === id) === false) {
      rmSync(join(DATA_DIR, f));
      console.log(`[portal] removed stale ${id}`);
    }
  }
}

manifest.sort((a, b) => a.id.localeCompare(b.id));
mkdirSync(dirname(MANIFEST), { recursive: true });
writeFileSync(MANIFEST, `${JSON.stringify({ clients: manifest }, null, 2)}\n`);
console.log(`[portal] manifest: ${manifest.length} client(s) -> public/portal/clients.json`);
console.log("[portal] commit public/portal to publish. portal/ itself stays private — never commit it.");
