import type { NextConfig } from "next";

// BUILD_TARGET=static produces a static export for GitHub Pages;
// otherwise the build targets Cloudflare Workers (standalone output).
const isStaticExport = process.env.BUILD_TARGET === "static";

const nextConfig: NextConfig = {
  // "standalone" is required by @opennextjs/cloudflare
  output: isStaticExport ? "export" : "standalone",
  images: { unoptimized: isStaticExport },
  // GitHub Pages needs directory-style routes (out/work/x/index.html)
  trailingSlash: isStaticExport,
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
};

export default nextConfig;
