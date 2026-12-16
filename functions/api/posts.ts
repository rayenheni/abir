import { json } from "../_shared/http";
import { normalizeLocale, serializePost, type DatabasePost } from "../_shared/posts";
import type { PagesFunction } from "../_shared/types";

export const onRequestGet: PagesFunction = async ({ request, env }) => {
  const url = new URL(request.url);
  const locale = normalizeLocale(url.searchParams.get("locale"));
  const slug = url.searchParams.get("slug")?.trim();

  // The public, curated articles are part of the static site. This endpoint
  // only supplies articles created later through the protected admin panel.
  if (!env.DB) return json(slug ? { post: null } : { posts: [] });

  try {
    if (slug) {
      const row = await env.DB.prepare(
        `SELECT id, slug, title, excerpt, category, author, read_minutes,
                published, image, content, published_at
         FROM blog_posts WHERE slug = ? AND published = 1 LIMIT 1`
      )
        .bind(slug)
        .first<DatabasePost>();
      return json({ post: row ? serializePost(row, locale) : null });
    }

    const result = await env.DB.prepare(
      `SELECT id, slug, title, excerpt, category, author, read_minutes,
              published, image, content, published_at
       FROM blog_posts WHERE published = 1 ORDER BY published_at DESC LIMIT 100`
    ).all<DatabasePost>();
    return json({ posts: (result.results ?? []).map((post) => serializePost(post, locale)) });
  } catch (error) {
    console.error("[pages-api] failed to read public articles", error);
    return json({ ok: false, error: "تعذّر تحميل المقالات." }, 500);
  }
};
