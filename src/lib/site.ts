/**
 * Public origin of the website (no trailing slash). It feeds canonical URLs,
 * social-share images, the sitemap and structured data.
 *
 * Production: set NEXT_PUBLIC_SITE_URL to a plain URL such as
 * https://your-project.pages.dev (not a Markdown link).
 * Cloudflare Pages' build URL is used as a fallback for previews.
 * Locally it falls back to http://localhost:3000.
 */
let warnedAboutMarkdownUrl = false;
let warnedAboutInvalidUrl = false;

function normalizeOrigin(value: string | undefined): string | null {
  if (!value?.trim()) return null;

  let candidate = value.trim();
  const markdownLink = /^\[[^\]]+\]\(([^)]+)\)$/.exec(candidate);
  if (markdownLink) {
    if (!warnedAboutMarkdownUrl) {
      console.warn(
        "NEXT_PUBLIC_SITE_URL should be a plain URL; using the target from the supplied Markdown link. Update the Cloudflare Pages variable to a plain URL."
      );
      warnedAboutMarkdownUrl = true;
    }
    candidate = markdownLink[1].trim();
  }

  candidate = candidate.replace(/^<([^>]+)>$/, "$1");
  if (candidate.startsWith("//")) candidate = `https:${candidate}`;
  else if (!/^https?:\/\//i.test(candidate)) candidate = `https://${candidate}`;

  try {
    const url = new URL(candidate);
    if (
      (url.protocol !== "https:" && url.protocol !== "http:") ||
      !url.hostname ||
      url.username ||
      url.password
    ) {
      return null;
    }

    // Public site metadata should use HTTPS even if someone entered an HTTP
    // link. Preserve HTTP only for local development.
    if (
      url.protocol === "http:" &&
      !["localhost", "127.0.0.1", "[::1]"].includes(url.hostname)
    ) {
      url.protocol = "https:";
    }
    return url.origin;
  } catch {
    return null;
  }
}

export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  const explicitOrigin = normalizeOrigin(explicit);
  if (explicitOrigin) return explicitOrigin;
  if (explicit?.trim() && !warnedAboutInvalidUrl) {
    console.warn(
      "Ignoring invalid NEXT_PUBLIC_SITE_URL; falling back to the hosting platform URL. Set it to a plain absolute URL such as https://your-project.pages.dev."
    );
    warnedAboutInvalidUrl = true;
  }

  const cloudflarePagesUrl = normalizeOrigin(process.env.CF_PAGES_URL);
  if (cloudflarePagesUrl) return cloudflarePagesUrl;

  const vercelOrigin = normalizeOrigin(process.env.VERCEL_PROJECT_PRODUCTION_URL);
  if (vercelOrigin) return vercelOrigin;

  const rawPort = Number(process.env.PORT ?? 3000);
  const port =
    Number.isInteger(rawPort) && rawPort > 0 && rawPort <= 65_535
      ? rawPort
      : 3000;
  return `http://localhost:${port}`;
}
