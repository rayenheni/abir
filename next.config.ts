import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Don't advertise the framework in an X-Powered-By response header.
  poweredByHeader: false,
  // Dev only: let the proxied live-preview host (e.g. 3000-<id>.e2b.app) reach
  // Next's dev resources such as the hot-reload socket. No effect on production.
  allowedDevOrigins: ["*.e2b.app"],
};

export default nextConfig;
