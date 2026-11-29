// Client portal runtime configuration.
//
// The portal ships in two modes and the page picks automatically:
//
//  1. Access-code mode (default on GitHub Pages): per-client data files are
//     published encrypted (AES-256-GCM, key derived from the client's access
//     code) and decrypt in the browser. No server needed — see portal/README.md.
//
//  2. Account mode: once the companion backend (backend/portal-api — a small
//     Cloudflare Worker with a D1 database) is deployed, set its URL here (or
//     as the NEXT_PUBLIC_PORTAL_API_URL build variable) and the login switches
//     to real per-client accounts with server-side sessions.
//
// Leave empty to stay in access-code mode.

export const PORTAL_API_URL = (process.env.NEXT_PUBLIC_PORTAL_API_URL ?? "").trim();

/** Probe the companion backend once; resolves false fast when it isn't deployed. */
export async function probePortalApi(
  timeoutMs = 2500,
): Promise<{ ok: boolean; url: string }> {
  if (!PORTAL_API_URL) return { ok: false, url: "" };
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(`${PORTAL_API_URL}/api/health`, {
      signal: controller.signal,
      cache: "no-store",
    });
    return { ok: res.ok, url: PORTAL_API_URL };
  } catch {
    return { ok: false, url: PORTAL_API_URL };
  } finally {
    clearTimeout(timer);
  }
}
