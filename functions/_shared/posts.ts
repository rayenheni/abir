import type { SiteLocale } from "../../src/lib/i18n";

export interface DatabasePost {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  read_minutes: number;
  published: number | boolean;
  image: string | null;
  content: string;
  published_at: string;
}

export function normalizeLocale(value: string | null): SiteLocale {
  return value === "fr" || value === "en" ? value : "ar";
}

export function serializePost(row: DatabasePost, locale: SiteLocale) {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt,
    category: row.category,
    author: row.author,
    readMinutes: row.read_minutes,
    published: Boolean(row.published),
    image: row.image,
    content: row.content,
    publishedAt: row.published_at,
    isOriginalArabicOnly: locale !== "ar",
    isCurated: false,
  };
}
