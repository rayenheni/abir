import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { appointments } from "@/db/schema";

export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const TIME_RE = /^\d{2}:\d{2}$/;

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
  const caseType = String(body.caseType ?? "").trim();
  const preferredDate = String(body.preferredDate ?? "").trim();
  const preferredTime = String(body.preferredTime ?? "").trim();
  const notes = String(body.notes ?? "").trim();

  if (!name || !email || !phone || !caseType || !preferredDate || !preferredTime) {
    return NextResponse.json(
      { ok: false, error: "يرجى تعبئة جميع الحقول المطلوبة." },
      { status: 400 }
    );
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { ok: false, error: "صيغة البريد الإلكتروني غير صحيحة." },
      { status: 400 }
    );
  }
  if (!DATE_RE.test(preferredDate)) {
    return NextResponse.json(
      { ok: false, error: "التاريخ غير صالح." },
      { status: 400 }
    );
  }
  if (!TIME_RE.test(preferredTime)) {
    return NextResponse.json(
      { ok: false, error: "الوقت غير صالح." },
      { status: 400 }
    );
  }

  // disallow past calendar days
  const chosenEndOfDay = new Date(`${preferredDate}T23:59:59Z`);
  if (Number.isNaN(chosenEndOfDay.getTime()) || chosenEndOfDay.getTime() < Date.now() - 86_400_000) {
    return NextResponse.json(
      { ok: false, error: "يرجى اختيار تاريخ صالح للحجز." },
      { status: 400 }
    );
  }

  try {
    await db.insert(appointments).values({
      name,
      email,
      phone,
      caseType,
      preferredDate,
      preferredTime,
      notes: notes || null,
    });
    return NextResponse.json({
      ok: true,
      message:
        "تم استلام طلب الحجز؛ سيتواصل معك فريق المكتب لتأكيد الموعد نهائيًا.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "حدث خطأ أثناء الحفظ. حاول مجددًا." },
      { status: 500 }
    );
  }
}