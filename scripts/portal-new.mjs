// Creates a new client portal entry.
//
//   bun run portal:new "Client or Company Name" [client-email]
//
// Generates a personal Access ID + a long random access code, writes
// portal/clients/<ID>.json from the template (plain data — git-ignored) and
// records the code in portal/codes.json (also git-ignored).
//
// After editing the client file with real project data, publish with:
//   bun run portal:build && git add public/portal && git commit && git push

import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const CLIENTS_DIR = join(ROOT, "portal", "clients");
const CODES_FILE = join(ROOT, "portal", "codes.json");

// unambiguous alphabet — no 0/O/1/I/L
const ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const randomChars = (n) =>
  Array.from(crypto.getRandomValues(new Uint8Array(n)))
    .map((b) => ALPHABET[b % ALPHABET.length])
    .join("");

const [name, email] = process.argv.slice(2);
if (!name) {
  console.error('Usage: bun run portal:new "Client or Company Name" [client-email]');
  process.exit(1);
}

const id = `VZ-${randomChars(6)}`;
const code = [randomChars(5), randomChars(5), randomChars(5), randomChars(5)].join("-");
const today = new Date().toISOString().slice(0, 10);

mkdirSync(CLIENTS_DIR, { recursive: true });

const codes = existsSync(CODES_FILE) ? JSON.parse(readFileSync(CODES_FILE, "utf8")) : {};
codes[id] = code;
writeFileSync(CODES_FILE, `${JSON.stringify(codes, null, 2)}\n`);

const template = {
  id,
  client: {
    name,
    company: "",
    ...(email ? { email } : {}),
  },
  projects: [
    {
      id: "p1",
      name: "New project",
      status: "discovery",
      summary: "Describe the project here: what it is, for whom, and the current focus.",
      stack: [],
      updated: today,
      milestones: [
        { title: "Kickoff call and scope agreed", status: "done", date: today },
        { title: "Design and build", status: "next" },
        { title: "Launch", status: "next" },
      ],
      deliverables: [],
    },
  ],
  announcements: [],
  invoices: [],
  history: [{ date: today, event: "Portal access created" }],
};

const file = join(CLIENTS_DIR, `${id}.json`);
writeFileSync(file, `${JSON.stringify(template, null, 2)}\n`);

console.log(`\n[portal] client created: ${name}`);
console.log(`[portal] data file:   portal/clients/${id}.json   (edit this with real project data)`);
console.log(`[portal] access code: portal/codes.json            (keep private, keep backed up)\n`);
console.log("Send the client something like:\n");
console.log(`  Your project page is live:`);
console.log(`    https://viztechstudios.online/portal/`);
console.log(`  Access ID:   ${id}`);
console.log(`  Access code: ${code}\n`);
console.log("Publish with:   bun run portal:build   then commit public/portal and push.\n");
console.log("IMPORTANT: portal/clients/ and portal/codes.json are git-ignored on purpose —");
console.log("they contain client data and access codes. Keep private backups of both.");
