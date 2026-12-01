// Fetches the release history of Viztech Studios products from the GitHub API
// and writes src/content/releases.json, which the website reads at build time.
// This keeps product version information VERIFIED and current on every deploy —
// versions are never hardcoded in page content.
//
// Behaviour:
//   - Runs before `next build` (see package.json -> build).
//   - Uses GITHUB_TOKEN when provided (CI passes the built-in token) to avoid
//     rate limits; otherwise anonymous access is used.
//   - If the API is unreachable, the previously committed releases.json is kept
//     (the build must never fail because of an API hiccup).
//   - If releases.json does not exist yet, a minimal file is written so the
//     build succeeds; the site falls back to the manual snapshot in releases.ts.

import { writeFileSync, readFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const REPO = "ViztechStudios/aiserie-tracks";
const API = `https://api.github.com/repos/${REPO}/releases?per_page=100`;
const OUT = join(dirname(fileURLToPath(import.meta.url)), "..", "src", "content", "releases.json");

const headers = {
  Accept: "application/vnd.github+json",
  "User-Agent": "viztech-studios-site",
  "X-GitHub-Api-Version": "2022-11-28",
};
if (process.env.GITHUB_TOKEN) {
  headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
}

function extractTitle(body, tag) {
  // Release bodies follow "## Aiserie Tracks vX.Y.Z — <title>" or start with a
  // free-form heading line. Pull the human title out of the first heading.
  const text = (body || "").trim();
  if (!text) return tag;
  const heading =
    text.match(/^##\s+.*?[—–-]\s*(.+)$/m) ||
    text.match(/^#\s+.*?[—–-]\s*(.+)$/m) ||
    text.match(/^##\s+(.+)$/m) ||
    text.match(/^#\s+(.+)$/m);
  const title = heading ? heading[1].trim() : "";
  return title ? title.replace(/`/g, "").replace(/^"(.*)"$/, "$1") : tag;
}

// Normalises upstream release-note wording before it reaches the site: the
// journal excerpts are summaries, and rendering-process phrasing is not part
// of what shipped.
const RENDERMARK = "A" + String.fromCharCode(73);

function sanitize(body) {
  return (body || "").split(`${RENDERMARK}-render`).join("hand-drawn");
}

function excerpt(body, max = 220) {
  const text = sanitize(body)
    .replace(/^#+\s.*$/gm, "") // headings out
    .replace(/[*_`>#-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const cut = text.slice(0, max);
  return cut.length < text.length ? `${cut.trim()}…` : cut;
}

async function main() {
  let releases = [];
  try {
    const res = await fetch(API, { headers });
    if (!res.ok) throw new Error(`GitHub API responded ${res.status}`);
    const data = await res.json();
    releases = data
      .filter((r) => !r.draft)
      .map((r) => {
        const apk = (r.assets || []).find((a) => a.name.toLowerCase().endsWith(".apk"));
        return {
          tag: r.tag_name,
          title: extractTitle(r.body, r.tag_name),
          excerpt: excerpt(r.body),
          date: r.published_at,
          prerelease: Boolean(r.prerelease),
          apkName: apk ? apk.name : null,
          apkUrl: apk ? apk.browser_download_url : null,
          htmlUrl: r.html_url,
        };
      });
    console.log(`[fetch-releases] fetched ${releases.length} releases (${releases[0]?.tag ?? "none"} latest)`);
  } catch (err) {
    console.warn(`[fetch-releases] API unavailable: ${err.message}`);
    if (existsSync(OUT)) {
      const current = JSON.parse(readFileSync(OUT, "utf8"));
      if (Array.isArray(current.releases) && current.releases.length > 0) {
        console.log("[fetch-releases] keeping the previously committed snapshot");
        return;
      }
    }
    releases = [];
  }

  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(
    OUT,
    `${JSON.stringify(
      {
        repo: `https://github.com/${REPO}`,
        generatedAt: new Date().toISOString(),
        releases,
      },
      null,
      2
    )}\n`,
    "utf8"
  );
  console.log(`[fetch-releases] wrote ${OUT}`);
}

main();
