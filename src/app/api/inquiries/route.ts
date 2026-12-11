import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { inquiries } from "@/db/schema";
import { normalizeLocale, type SiteLocale } from "@/lib/i18n";

export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const MESSAGES: Record<
  SiteLocale,
  {
    badJson: string;
    required: string;
    badEmail: string;
    tooLong: string;
    success: string;
    saveError: string;
  }
> = {
  ar: {
    badJson: "تعذّر قراءة البيانات المرسلة.",
    required: "يرجى تعبئة الحقول المطلوبة: الاسم، البريد، والرسالة.",
    badEmail: "صيغة البريد الإلكتروني غير صحيحة.",
    tooLong: "الرسالة طويلة جدًا (الحد 4000 حرف).",
    success: "تم استلام رسالتك؛ سنعاود التواصل معك في أقرب وقت ممكن.",
    saveError: "حدث خطأ أثناء الحفظ. حاول مجددًا.",
  },
  fr: {
    badJson: "Impossible de lire les données envoyées.",
    required: "Veuillez renseigner les champs obligatoires : nom, e-mail et message.",
    badEmail: "L’adresse e-mail n’est pas valide.",
    tooLong: "Le message est trop long (4 000 caractères maximum).",
    success: "Votre message a bien été reçu ; nous vous répondrons dans les plus brefs délais.",
    saveError: "Une erreur est survenue lors de l’envoi. Veuillez réessayer.",
  },
  en: {
    badJson: "Unable to parse the submitted request.",
    required: "Please complete the required fields: name, email and message.",
    badEmail: "Please enter a valid email address.",
    tooLong: "Your message exceeds the 4,000-character limit.",
    success: "Your inquiry has been received; we will get back to you as soon as possible.",
    saveError: "An error occurred while saving your inquiry. Please try again.",
  },
};

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: MESSAGES.ar.badJson },
      { status: 400 }
    );
  }

  const locale = normalizeLocale(
    typeof body.locale === "string" ? body.locale : undefined
  );
  const m = MESSAGES[locale];

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const phone = String(body.phone ?? "").trim();
  const subject = String(body.subject ?? "").trim();
  const message = String(body.message ?? "").trim();

  if (!name || !email || !message) {
    return NextResponse.json({ ok: false, error: m.required }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ ok: false, error: m.badEmail }, { status: 400 });
  }
  if (message.length > 4000) {
    return NextResponse.json({ ok: false, error: m.tooLong }, { status: 400 });
  }

  try {
    await db.insert(inquiries).values({
      name,
      email,
      phone: phone || null,
      subject: subject || null,
      message,
    });
    return NextResponse.json({ ok: true, message: m.success });
  } catch {
    return NextResponse.json({ ok: false, error: m.saveError }, { status: 500 });
  }
}
