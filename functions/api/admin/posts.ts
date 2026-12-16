import { isAdminRequest } from "../../_shared/auth";
import {
  databaseUnavailable,
  json,
  readJsonObject,
  sameOriginRequest,
} from "../../_shared/http";
import { serializePost, type DatabasePost } from "../../_shared/posts";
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

export const onRequestGet: PagesFunction = async ({ request, env }) => {
  if (!(await isAdminRequest(request, env))) {
    return json({ ok: false, error: "غير مصرّح." }, 401);
  }
  if (!env.DB) return databaseUnavailable();

  try {
    const result = await env.DB.prepare(
      `SELECT id, slug, title, excerpt, category, author, read_minutes,
              published, image, content, published_at
       FROM blog_posts ORDER BY published_at DESC LIMIT 200`
    ).all<DatabasePost>();
    return json({ posts: (result.results ?? []).map((post) => serializePost(post, "ar")) });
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

  const body = await readJsonObject(request, 56_000);
  if (!body) return json({ ok: false, error: "بيانات غير صالحة." }, 400);

  const title = clean(body.title, 240);
  const excerpt = clean(body.excerpt, 1_200);
  const category = clean(body.category, 120);
  const content = clean(body.content, 48_000);
  const image = clean(body.image, 1_000);
  const readMinutes = Math.max(1, Math.min(45, Number(body.readMinutes) || 6));

  if (!title || !excerpt || !category || !content) {
    return json(
      { ok: false, error: "يرجى تعبئة العنوان، الملخص، التصنيف، ونص المقال." },
      400
    );
  }
  if (image) {
    try {
      if (new URL(image).protocol !== "https:") throw new Error("invalid image URL");
    } catch {
      return json({ ok: false, error: "يجب أن يكون رابط الصورة صالحًا ويبدأ بـ https://." }, 400);
    }
  }

  const slug = slugify(clean(body.slug, 120) || title);
  try {
    await env.DB.prepare(
      `INSERT INTO blog_posts
        (slug, title, excerpt, category, author, read_minutes, published, image, content, published_at)
       VALUES (?, ?, ?, ?, ?, ?, 1, ?, ?, ?)`
    )
      .bind(
        slug,
        title,
        excerpt,
        category,
        AUTHOR,
        readMinutes,
        image || null,
        content,
        new Date().toISOString()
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

  const body = await readJsonObject(request, 4_000);
  if (!body) return json({ ok: false }, 400);
  const id = Number(body.id);
  if (!Number.isSafeInteger(id) || id < 1 || typeof body.published !== "boolean") {
    return json({ ok: false }, 400);
  }

  try {
    await env.DB.prepare("UPDATE blog_posts SET published = ? WHERE id = ?")
      .bind(body.published ? 1 : 0, id)
      .run();
    return json({ ok: true });
  } catch (error) {
    console.error("[pages-api] failed to update article", error);
    return json({ ok: false }, 500);
  }
};
