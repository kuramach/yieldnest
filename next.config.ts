import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ['pdf-parse', 'xlsx'],
  // Self-hosted on pactlab-local (see 360retirement/deploy/MIGRATION.md)
  output: 'standalone',
};

export default nextConfig;
