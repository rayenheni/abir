import { isAdminRequest } from "../../_shared/auth";
import {
  databaseUnavailable,
  json,
  readJsonObject,
  sameOriginRequest,
} from "../../_shared/http";
import {
  BLOG_POST_SELECT_COLUMNS,
  ensureBlogSchema,
  serializeAdminPost,
  type DatabasePost,
} from "../../_shared/posts";
import type { PagesFunction } from "../../_shared/types";

const AUTHOR = "الأستاذة عبير الواعر";

function clean(value: unknown, max: number): string {
  return String(value ?? "").trim().slice(0, max);
}

function slugify(value: string): string {
  const base = value
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 70);
  return `${base || "article"}-${Date.now().toString(36)}`;
}

function parsePublished(value: unknown, fallback = true): boolean {
  if (typeof value === "boolean") return value;
  if (value === 0 || value === "0" || value === "false") return false;
  if (value === 1 || value === "1" || value === "true") return true;
  return fallback;
}

type TranslationFields = {
  title: string | null;
  excerpt: string | null;
  category: string | null;
  content: string | null;
};

function cleanTranslation(raw: unknown): TranslationFields {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return { title: null, excerpt: null, category: null, content: null };
  }
  const obj = raw as Record<string, unknown>;
  return {
    title: clean(obj.title, 240) || null,
    excerpt: clean(obj.excerpt, 1_200) || null,
    category: clean(obj.category, 120) || null,
    content: clean(obj.content, 48_000) || null,
  };
}

function validateArticleFields(body: Record<string, unknown>) {
  const title = clean(body.title, 240);
  const excerpt = clean(body.excerpt, 1_200);
  const category = clean(body.category, 120);
  const content = clean(body.content, 48_000);
  const image = clean(body.image, 1_000);
  const readMinutes = Math.max(1, Math.min(45, Number(body.readMinutes) || 6));

  const translations =
    body.translations &&
    typeof body.translations === "object" &&
    !Array.isArray(body.translations)
      ? (body.translations as Record<string, unknown>)
      : {};
  const fr = cleanTranslation(translations.fr);
  const en = cleanTranslation(translations.en);

  if (!title || !excerpt || !category || !content) {
    return {
      error: "يرجى تعبئة العنوان، الملخص، التصنيف، ونص المقال.",
    } as const;
  }
  if ((fr.title && !fr.content) || (!fr.title && fr.content)) {
    return {
      error: "لإضافة الترجمة الفرنسية، يرجى إدخال العنوان والنص معًا.",
    } as const;
  }
  if ((en.title && !en.content) || (!en.title && en.content)) {
    return {
      error: "لإضافة الترجمة الإنجليزية، يرجى إدخال العنوان والنص معًا.",
    } as const;
  }
  if (image) {
    try {
      if (new URL(image).protocol !== "https:") {
        throw new Error("invalid image URL");
      }
    } catch {
      return {
        error: "يجب أن يكون رابط الصورة صالحًا ويبدأ بـ https://.",
      } as const;
    }
  }
  return { title, excerpt, category, content, image, readMinutes, fr, en } as const;
}

export const onRequestGet: PagesFunction = async ({ request, env }) => {
  if (!(await isAdminRequest(request, env))) {
    return json({ ok: false, error: "غير مصرّح." }, 401);
  }
  if (!env.DB) return databaseUnavailable();

  try {
    await ensureBlogSchema(env.DB);
    const result = await env.DB.prepare(
      `SELECT ${BLOG_POST_SELECT_COLUMNS}
       FROM blog_posts ORDER BY published_at DESC LIMIT 200`
    ).all<DatabasePost>();
    return json({
      posts: (result.results ?? []).map((post) => serializeAdminPost(post)),
    });
  } catch (error) {
    console.error("[pages-api] failed to read admin articles", error);
    return json({ ok: false }, 500);
  }
};

export const onRequestPost: PagesFunction = async ({ request, env }) => {
  if (!sameOriginRequest(request)) return json({ ok: false }, 403);
  if (!(await isAdminRequest(request, env))) {
    return json({ ok: false, error: "غير مصرّح." }, 401);
  }
  if (!env.DB) return databaseUnavailable();

  const body = await readJsonObject(request, 160_000);
  if (!body) return json({ ok: false, error: "بيانات غير صالحة." }, 400);

  const validated = validateArticleFields(body);
  if ("error" in validated) {
    return json({ ok: false, error: validated.error }, 400);
  }

  const published = parsePublished(body.published, true);
  const overrideSlug = clean(body.overrideSlug, 120);
  const slug = overrideSlug || slugify(clean(body.slug, 120) || validated.title);
  const publishedAt = clean(body.publishedAt, 40) || new Date().toISOString();

  try {
    await ensureBlogSchema(env.DB);

    if (overrideSlug) {
      await env.DB.prepare(
        `INSERT INTO blog_posts
          (slug, title, excerpt, category, author, read_minutes, published, image, content, published_at,
           title_fr, excerpt_fr, category_fr, content_fr,
           title_en, excerpt_en, category_en, content_en, deleted)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0)
         ON CONFLICT(slug) DO UPDATE SET
           title = excluded.title,
           excerpt = excluded.excerpt,
           category = excluded.category,
           read_minutes = excluded.read_minutes,
           published = excluded.published,
           image = excluded.image,
           content = excluded.content,
           title_fr = excluded.title_fr,
           excerpt_fr = excluded.excerpt_fr,
           category_fr = excluded.category_fr,
           content_fr = excluded.content_fr,
           title_en = excluded.title_en,
           excerpt_en = excluded.excerpt_en,
           category_en = excluded.category_en,
           content_en = excluded.content_en,
           deleted = 0`
      )
        .bind(
          slug,
          validated.title,
          validated.excerpt,
          validated.category,
          AUTHOR,
          validated.readMinutes,
          published ? 1 : 0,
          validated.image || null,
          validated.content,
          publishedAt,
          validated.fr.title,
          validated.fr.excerpt,
          validated.fr.category,
          validated.fr.content,
          validated.en.title,
          validated.en.excerpt,
          validated.en.category,
          validated.en.content
        )
        .run();
      return json({ ok: true, slug });
    }

    await env.DB.prepare(
      `INSERT INTO blog_posts
        (slug, title, excerpt, category, author, read_minutes, published, image, content, published_at,
         title_fr, excerpt_fr, category_fr, content_fr,
         title_en, excerpt_en, category_en, content_en, deleted)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0)`
    )
      .bind(
        slug,
        validated.title,
        validated.excerpt,
        validated.category,
        AUTHOR,
        validated.readMinutes,
        published ? 1 : 0,
        validated.image || null,
        validated.content,
        publishedAt,
        validated.fr.title,
        validated.fr.excerpt,
        validated.fr.category,
        validated.fr.content,
        validated.en.title,
        validated.en.excerpt,
        validated.en.category,
        validated.en.content
      )
      .run();
    return json({ ok: true, slug });
  } catch (error) {
    console.error("[pages-api] failed to create article", error);
    return json(
      { ok: false, error: "تعذّر حفظ المقال. قد يكون الرابط مستخدمًا بالفعل." },
      500
    );
  }
};

export const onRequestPatch: PagesFunction = async ({ request, env }) => {
  if (!sameOriginRequest(request)) return json({ ok: false }, 403);
  if (!(await isAdminRequest(request, env))) {
    return json({ ok: false, error: "غير مصرّح." }, 401);
  }
  if (!env.DB) return databaseUnavailable();

  const body = await readJsonObject(request, 160_000);
  if (!body) return json({ ok: false, error: "بيانات غير صالحة." }, 400);

  const id = Number(body.id);
  const slug = clean(body.slug, 120);
  const hasValidDbId = Number.isSafeInteger(id) && id >= 1;
  if (!hasValidDbId && !slug) {
    return json({ ok: false, error: "معرّف المقال غير صالح." }, 400);
  }

  try {
    await ensureBlogSchema(env.DB);

    const isRestore = body.restore === true;
    if (isRestore && slug) {
      await env.DB.prepare("DELETE FROM blog_posts WHERE slug = ?")
        .bind(slug)
        .run();
      return json({ ok: true });
    }

    const isFullUpdate =
      body.title !== undefined ||
      body.excerpt !== undefined ||
      body.category !== undefined ||
      body.content !== undefined;

    if (!isFullUpdate) {
      if (typeof body.published !== "boolean") {
        return json({ ok: false, error: "طلب تحديث غير صالح." }, 400);
      }
      if (hasValidDbId) {
        await env.DB.prepare("UPDATE blog_posts SET published = ?, deleted = 0 WHERE id = ?")
          .bind(body.published ? 1 : 0, id)
          .run();
      } else {
        await env.DB.prepare("UPDATE blog_posts SET published = ?, deleted = 0 WHERE slug = ?")
          .bind(body.published ? 1 : 0, slug)
          .run();
      }
      return json({ ok: true });
    }

    const validated = validateArticleFields(body);
    if ("error" in validated) {
      return json({ ok: false, error: validated.error }, 400);
    }
    const published = parsePublished(body.published, true);

    const query = hasValidDbId
      ? `UPDATE blog_posts
         SET title = ?, excerpt = ?, category = ?, read_minutes = ?,
             published = ?, image = ?, content = ?,
             title_fr = ?, excerpt_fr = ?, category_fr = ?, content_fr = ?,
             title_en = ?, excerpt_en = ?, category_en = ?, content_en = ?,
             deleted = 0
         WHERE id = ?`
      : `UPDATE blog_posts
         SET title = ?, excerpt = ?, category = ?, read_minutes = ?,
             published = ?, image = ?, content = ?,
             title_fr = ?, excerpt_fr = ?, category_fr = ?, content_fr = ?,
             title_en = ?, excerpt_en = ?, category_en = ?, content_en = ?,
             deleted = 0
         WHERE slug = ?`;

    const result = await env.DB.prepare(query)
      .bind(
        validated.title,
        validated.excerpt,
        validated.category,
        validated.readMinutes,
        published ? 1 : 0,
        validated.image || null,
        validated.content,
        validated.fr.title,
        validated.fr.excerpt,
        validated.fr.category,
        validated.fr.content,
        validated.en.title,
        validated.en.excerpt,
        validated.en.category,
        validated.en.content,
        hasValidDbId ? id : slug
      )
      .run();

    if (!result.meta?.changes) {
      return json({ ok: false, error: "المقال غير موجود." }, 404);
    }
    return json({ ok: true });
  } catch (error) {
    console.error("[pages-api] failed to edit article", error);
    return json({ ok: false, error: "تعذّر تعديل المقال." }, 500);
  }
};

export const onRequestDelete: PagesFunction = async ({ request, env }) => {
  if (!sameOriginRequest(request)) return json({ ok: false }, 403);
  if (!(await isAdminRequest(request, env))) {
    return json({ ok: false, error: "غير مصرّح." }, 401);
  }
  if (!env.DB) return databaseUnavailable();

  const body = await readJsonObject(request, 16_000);
  const queryId = new URL(request.url).searchParams.get("id");
  const id = Number(body?.id ?? queryId);
  const slug = clean(body?.slug, 120);
  const isCurated = body?.isCurated === true;

  try {
    await ensureBlogSchema(env.DB);

    if (isCurated && slug) {
      const title = clean(body?.title, 240) || slug;
      const excerpt = clean(body?.excerpt, 1_200) || title;
      const category = clean(body?.category, 120) || "مدني";
      const content = clean(body?.content, 48_000) || title;
      const publishedAt = clean(body?.publishedAt, 40) || new Date().toISOString();

      await env.DB.prepare(
        `INSERT INTO blog_posts
          (slug, title, excerpt, category, author, read_minutes, published, image, content, published_at, deleted)
         VALUES (?, ?, ?, ?, ?, 6, 0, NULL, ?, ?, 1)
         ON CONFLICT(slug) DO UPDATE SET published = 0, deleted = 1`
      )
        .bind(slug, title, excerpt, category, AUTHOR, content, publishedAt)
        .run();
      return json({ ok: true });
    }

    if (!Number.isSafeInteger(id) || id < 1) {
      return json({ ok: false, error: "معرّف المقال غير صالح." }, 400);
    }

    const result = await env.DB.prepare("DELETE FROM blog_posts WHERE id = ?")
      .bind(id)
      .run();
    if (!result.meta?.changes) {
      return json({ ok: false, error: "المقال غير موجود." }, 404);
    }
    return json({ ok: true });
  } catch (error) {
    console.error("[pages-api] failed to delete article", error);
    return json({ ok: false, error: "تعذّر حذف المقال." }, 500);
  }
};
