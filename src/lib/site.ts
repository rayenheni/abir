/**
 * Public origin of the website (no trailing slash). It feeds canonical URLs,
 * social-share images, the sitemap and structured data.
 *
 * Production: set NEXT_PUBLIC_SITE_URL (for example https://your-domain.tn).
 * On Vercel the project's production domain is picked up automatically.
 * Locally it falls back to http://localhost:3000.
 */
export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");

  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercel) return `https://${vercel}`;

  return `http://localhost:${process.env.PORT ?? 3000}`;
}
