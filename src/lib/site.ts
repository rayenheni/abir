/**
 * Public origin of the website (no trailing slash). It feeds canonical URLs,
 * social-share images, the sitemap and structured data.
 *
 * Production: set NEXT_PUBLIC_SITE_URL (for example https://your-domain.tn).
 * Cloudflare Pages' build URL is used as a fallback for previews.
 * Locally it falls back to http://localhost:3000.
 */
export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");

  const cloudflarePagesUrl = process.env.CF_PAGES_URL?.trim();
  if (cloudflarePagesUrl) return cloudflarePagesUrl.replace(/\/+$/, "");

  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercel) return `https://${vercel}`;

  return `http://localhost:${process.env.PORT ?? 3000}`;
}
