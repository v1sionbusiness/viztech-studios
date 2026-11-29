// Verified release data for Viztech Studios products.
//
// `src/content/releases.json` is generated before every build by
// scripts/fetch-releases.mjs from the GitHub Releases API, so the site always
// shows the actual latest stable release. The FALLBACK snapshot below only
// covers the unlikely case of an empty generated file (fresh clone + API
// outage + never-before-generated snapshot); it is refreshed whenever the
// generator succeeds and the file is committed.
//
// NEVER hardcode product versions in page content — import from here.

import releasesJson from "@/content/releases.json";

export type Release = {
  tag: string;
  title: string;
  excerpt: string;
  date: string; // ISO timestamp of publication
  prerelease: boolean;
  apkName: string | null;
  apkUrl: string | null;
  htmlUrl: string;
};

export type ReleaseSnapshot = {
  repo: string;
  generatedAt: string;
  releases: Release[];
};

const FALLBACK: ReleaseSnapshot = {
  repo: "https://github.com/ViztechStudios/aiserie-tracks",
  generatedAt: "2026-11-29T00:00:00.000Z",
  releases: [
    {
      tag: "v4.5.0",
      title: "Foundation & Finish",
      excerpt:
        "A repair-and-craft update aimed squarely at what testers felt on device: the bottom rail, the launch experience and the app icon.",
      date: "2026-11-28T02:14:02Z",
      prerelease: false,
      apkName: "AiserieTracks-v4.5.0.apk",
      apkUrl: "https://github.com/ViztechStudios/aiserie-tracks/releases/download/v4.5.0/AiserieTracks-v4.5.0.apk",
      htmlUrl: "https://github.com/ViztechStudios/aiserie-tracks/releases/tag/v4.5.0",
    },
  ],
};

const SNAPSHOT: ReleaseSnapshot =
  Array.isArray((releasesJson as ReleaseSnapshot).releases) &&
  (releasesJson as ReleaseSnapshot).releases.length > 0
    ? (releasesJson as ReleaseSnapshot)
    : FALLBACK;

/** All stable releases, newest first. */
export const RELEASES: Release[] = SNAPSHOT.releases.filter((r) => !r.prerelease);

/** The latest stable release — the single source of truth for versions. */
export const LATEST_RELEASE: Release = RELEASES[0];

/** Number of stable releases published to date. */
export const RELEASE_COUNT = RELEASES.length;

/** Human date like "November 28, 2026". */
export function formatReleaseDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
