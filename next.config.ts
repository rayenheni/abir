import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cloudflare Pages serves a static export; API routes run as Pages Functions.
  output: "export",
  // The built-in Next image optimizer requires a Node server. The site uses
  // local assets, so emit regular image URLs for static hosting.
  images: { unoptimized: true },
  poweredByHeader: false,
  // Dev only: let the proxied live-preview host reach Next's dev resources.
  allowedDevOrigins: ["*.e2b.app"],
};

export default nextConfig;
