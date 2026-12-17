import type { SiteLocale } from "../../src/lib/i18n";
import type { D1Database } from "./types";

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
  title_fr?: string | null;
  excerpt_fr?: string | null;
  category_fr?: string | null;
  content_fr?: string | null;
  title_en?: string | null;
  excerpt_en?: string | null;
  category_en?: string | null;
  content_en?: string | null;
  deleted?: number | boolean | null;
}

export const BLOG_POST_SELECT_COLUMNS = `
  id, slug, title, excerpt, category, author, read_minutes,
  published, image, content, published_at,
  title_fr, excerpt_fr, category_fr, content_fr,
  title_en, excerpt_en, category_en, content_en,
  deleted
`;

const EXTRA_COLUMNS: [string, string][] = [
  ["title_fr", "TEXT"],
  ["excerpt_fr", "TEXT"],
  ["category_fr", "TEXT"],
  ["content_fr", "TEXT"],
  ["title_en", "TEXT"],
  ["excerpt_en", "TEXT"],
  ["category_en", "TEXT"],
  ["content_en", "TEXT"],
  ["deleted", "INTEGER NOT NULL DEFAULT 0"],
];

const ensuredDatabases = new WeakSet<D1Database>();

export async function ensureBlogSchema(db: D1Database): Promise<void> {
  if (ensuredDatabases.has(db)) return;
  try {
    const info = await db.prepare("PRAGMA table_info(blog_posts)").all<{ name: string }>();
    const existing = new Set((info.results ?? []).map((col) => col.name));
    for (const [col, definition] of EXTRA_COLUMNS) {
      if (!existing.has(col)) {
        await db.prepare(`ALTER TABLE blog_posts ADD COLUMN ${col} ${definition}`).run();
      }
    }
    ensuredDatabases.add(db);
  } catch (error) {
    console.warn("[pages-api] schema check skipped or partial", error);
  }
}

export function normalizeLocale(value: string | null): SiteLocale {
  return value === "fr" || value === "en" ? value : "ar";
}

export function serializePost(row: DatabasePost, locale: SiteLocale) {
  const hasFr = Boolean(row.title_fr?.trim() && row.content_fr?.trim());
  const hasEn = Boolean(row.title_en?.trim() && row.content_en?.trim());

  if (locale === "fr" && hasFr) {
    return {
      id: row.id,
      slug: row.slug,
      title: row.title_fr!,
      excerpt: row.excerpt_fr?.trim() || row.excerpt,
      category: row.category_fr?.trim() || row.category,
      author: "Maître Abir El Waer",
      readMinutes: row.read_minutes,
      published: Boolean(row.published),
      image: row.image,
      content: row.content_fr!,
      publishedAt: row.published_at,
      isOriginalArabicOnly: false,
      isCurated: false,
    };
  }

  if (locale === "en" && hasEn) {
    return {
      id: row.id,
      slug: row.slug,
      title: row.title_en!,
      excerpt: row.excerpt_en?.trim() || row.excerpt,
      category: row.category_en?.trim() || row.category,
      author: "Abir El Waer",
      readMinutes: row.read_minutes,
      published: Boolean(row.published),
      image: row.image,
      content: row.content_en!,
      publishedAt: row.published_at,
      isOriginalArabicOnly: false,
      isCurated: false,
    };
  }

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

export function serializeAdminPost(row: DatabasePost) {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt,
    category: row.category,
    author: row.author,
    readMinutes: row.read_minutes,
    published: Boolean(row.published),
    deleted: Boolean(row.deleted),
    image: row.image,
    content: row.content,
    publishedAt: row.published_at,
    isCurated: false,
    translations: {
      fr: {
        title: row.title_fr ?? "",
        excerpt: row.excerpt_fr ?? "",
        category: row.category_fr ?? "",
        content: row.content_fr ?? "",
      },
      en: {
        title: row.title_en ?? "",
        excerpt: row.excerpt_en ?? "",
        category: row.category_en ?? "",
        content: row.content_en ?? "",
      },
    },
  };
}
