import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { blogPosts } from "@/db/schema";
import { ADMIN_COOKIE, isAdminToken } from "@/lib/admin";

export const dynamic = "force-dynamic";

function slugify(input: string) {
  const base = input
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 70);
  return `${base || "article"}-${Date.now().toString(36)}`;
}

export async function POST(req: NextRequest) {
  const store = await cookies();
  if (!isAdminToken(store.get(ADMIN_COOKIE)?.value)) {
    return NextResponse.json({ ok: false, error: "غير مصرّح." }, { status: 401 });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "بيانات غير صالحة." }, { status: 400 });
  }

  const title = String(body.title ?? "").trim();
  const excerpt = String(body.excerpt ?? "").trim();
  const category = String(body.category ?? "").trim();
  const content = String(body.content ?? "").trim();
  const image = String(body.image ?? "").trim();
  const readMinutes = Math.max(1, Math.min(45, Number(body.readMinutes) || 6));

  if (!title || !excerpt || !category || !content) {
    return NextResponse.json(
      { ok: false, error: "يرجى تعبئة العنوان، الملخص، التصنيف، ونص المقال." },
      { status: 400 }
    );
  }

  try {
    const slug = slugify(String(body.slug ?? "") || title);
    await db.insert(blogPosts).values({
      slug,
      title,
      excerpt,
      category,
      author: "الأستاذة عبير الواعر",
      readMinutes,
      image: image || null,
      content,
      published: true,
    });
    return NextResponse.json({ ok: true, slug });
  } catch {
    return NextResponse.json(
      { ok: false, error: "تعذّر حفظ المقال في قاعدة البيانات." },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  const store = await cookies();
  if (!isAdminToken(store.get(ADMIN_COOKIE)?.value)) {
    return NextResponse.json({ ok: false, error: "غير مصرّح." }, { status: 401 });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const id = Number(body.id);
  const published = Boolean(body.published);
  if (!Number.isInteger(id)) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  await db.update(blogPosts).set({ published }).where(eq(blogPosts.id, id));
  return NextResponse.json({ ok: true });
}
