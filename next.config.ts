import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The app lives here; pin the tracing root so Next doesn't pick up an
  // unrelated lockfile higher up the tree.
  outputFileTracingRoot: __dirname,
};

export default nextConfig;
