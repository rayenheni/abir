import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { inquiries } from "@/db/schema";

export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "تعذّر قراءة البيانات المرسلة." },
      { status: 400 }
    );
  }

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const phone = String(body.phone ?? "").trim();
  const subject = String(body.subject ?? "").trim();
  const message = String(body.message ?? "").trim();

  if (!name || !email || !message) {
    return NextResponse.json(
      { ok: false, error: "يرجى تعبئة الحقول المطلوبة: الاسم، البريد، والرسالة." },
      { status: 400 }
    );
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { ok: false, error: "صيغة البريد الإلكتروني غير صحيحة." },
      { status: 400 }
    );
  }
  if (message.length > 4000) {
    return NextResponse.json(
      { ok: false, error: "الرسالة طويلة جدًا (الحد 4000 حرف)." },
      { status: 400 }
    );
  }

  try {
    await db.insert(inquiries).values({
      name,
      email,
      phone: phone || null,
      subject: subject || null,
      message,
    });
    return NextResponse.json({
      ok: true,
      message: "تم استلام رسالتك؛ سنعاود التواصل معك في أقرب وقت ممكن.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "حدث خطأ أثناء الحفظ. حاول مجددًا." },
      { status: 500 }
    );
  }
}