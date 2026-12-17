import { json } from "../_shared/http";
import {
  BLOG_POST_SELECT_COLUMNS,
  ensureBlogSchema,
  normalizeLocale,
  serializePost,
  type DatabasePost,
} from "../_shared/posts";
import type { PagesFunction } from "../_shared/types";

export const onRequestGet: PagesFunction = async ({ request, env }) => {
  const url = new URL(request.url);
  const locale = normalizeLocale(url.searchParams.get("locale"));
  const slug = url.searchParams.get("slug")?.trim();

  // The public, curated articles are part of the static site. This endpoint
  // supplies runtime articles, overrides, translations, and hidden/deleted slugs.
  if (!env.DB) return json(slug ? { post: null, hidden: false } : { posts: [], hiddenSlugs: [] });

  try {
    await ensureBlogSchema(env.DB);

    if (slug) {
      const row = await env.DB.prepare(
        `SELECT ${BLOG_POST_SELECT_COLUMNS}
         FROM blog_posts WHERE slug = ? LIMIT 1`
      )
        .bind(slug)
        .first<DatabasePost>();

      if (!row) return json({ post: null, hidden: false });
      if (Boolean(row.deleted) || !Boolean(row.published)) {
        return json({ post: null, hidden: true });
      }
      return json({ post: serializePost(row, locale), hidden: false });
    }

    const [publishedRows, hiddenRows] = await Promise.all([
      env.DB.prepare(
        `SELECT ${BLOG_POST_SELECT_COLUMNS}
         FROM blog_posts
         WHERE published = 1 AND deleted = 0
         ORDER BY published_at DESC LIMIT 200`
      ).all<DatabasePost>(),
      env.DB.prepare(
        `SELECT slug FROM blog_posts WHERE published = 0 OR deleted = 1`
      ).all<{ slug: string }>(),
    ]);

    return json({
      posts: (publishedRows.results ?? []).map((post) => serializePost(post, locale)),
      hiddenSlugs: (hiddenRows.results ?? []).map((row) => row.slug),
    });
  } catch (error) {
    console.error("[pages-api] failed to read public articles", error);
    return json({ ok: false, error: "تعذّر تحميل المقالات." }, 500);
  }
};
