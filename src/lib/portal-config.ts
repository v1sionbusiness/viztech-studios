// Studio API runtime configuration.
//
// The site talks to one backend URL, resolved as follows:
//
//  1. NEXT_PUBLIC_PORTAL_API_URL (build variable) — use this only when the
//     API runs on a different origin (for example the legacy Cloudflare
//     Worker in backend/portal-api).
//  2. Empty (the default) — the API is expected on the same origin. This is
//     how the production deployment on Render works: the Node backend in
//     backend/render-api serves both the static site and /api/*, backed by
//     MongoDB Atlas.
//
// Every consumer probes /api/health first and falls back to its honest
// no-backend mode when the probe fails — nothing is ever simulated.

export const PORTAL_API_URL = (process.env.NEXT_PUBLIC_PORTAL_API_URL ?? "").trim();

/** Probe the studio backend once; resolves false fast when it isn't there. */
export async function probePortalApi(
  timeoutMs = 2500,
): Promise<{ ok: boolean; url: string }> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(`${PORTAL_API_URL}/api/health`, {
      signal: controller.signal,
      cache: "no-store",
    });
    if (!res.ok) return { ok: false, url: PORTAL_API_URL };
    // The backend reports its own database state; a backend without a
    // reachable MongoDB is not enough for account mode or inquiry storage.
    const body = (await res.json().catch(() => null)) as { db?: boolean } | null;
    return { ok: Boolean(body?.db), url: PORTAL_API_URL };
  } catch {
    return { ok: false, url: PORTAL_API_URL };
  } finally {
    clearTimeout(timer);
  }
}

/** Short label for "where the API is" in UI copy. */
export function apiDisplayUrl(): string {
  return PORTAL_API_URL || "this site's own backend (same origin)";
}
