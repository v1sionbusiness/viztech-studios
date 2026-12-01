import type { NextConfig } from "next";

// BUILD_TARGET=static produces the static export that the production
// Node backend serves; otherwise the build emits a standalone Node server.
const isStaticExport = process.env.BUILD_TARGET === "static";

const nextConfig: NextConfig = {
  // "standalone" emits a self-contained server bundle
  output: isStaticExport ? "export" : "standalone",
  images: { unoptimized: isStaticExport },
  // Directory-style routes keep deep links working on static hosting
  trailingSlash: isStaticExport,
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
};

export default nextConfig;
