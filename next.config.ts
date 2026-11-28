import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* "standalone" output is not compatible with @opennextjs/cloudflare */
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
};

export default nextConfig;
