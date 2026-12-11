import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { appointments } from "@/db/schema";
import { normalizeLocale, type SiteLocale } from "@/lib/i18n";

export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const TIME_RE = /^\d{2}:\d{2}$/;

const MESSAGES: Record<
  SiteLocale,
  {
    badJson: string;
    required: string;
    badEmail: string;
    badDate: string;
    badTime: string;
    pastDate: string;
    success: string;
    saveError: string;
  }
> = {
  ar: {
    badJson: "تعذّر قراءة البيانات المرسلة.",
    required: "يرجى تعبئة جميع الحقول المطلوبة.",
    badEmail: "صيغة البريد الإلكتروني غير صحيحة.",
    badDate: "التاريخ غير صالح.",
    badTime: "الوقت غير صالح.",
    pastDate: "يرجى اختيار تاريخ صالح للحجز.",
    success: "تم استلام طلب الحجز؛ سيتواصل معك فريق المكتب لتأكيد الموعد نهائيًا.",
    saveError: "حدث خطأ أثناء الحفظ. حاول مجددًا.",
  },
  fr: {
    badJson: "Impossible de lire les données envoyées.",
    required: "Veuillez remplir tous les champs obligatoires.",
    badEmail: "L’adresse e-mail n’est pas valide.",
    badDate: "La date sélectionnée n’est pas valide.",
    badTime: "L’horaire sélectionné n’est pas valide.",
    pastDate: "Veuillez choisir une date de rendez-vous à venir.",
    success:
      "Votre demande de rendez-vous a bien été reçue ; notre équipe vous contactera pour la confirmer.",
    saveError: "Une erreur est survenue lors de l’enregistrement. Veuillez réessayer.",
  },
  en: {
    badJson: "Unable to parse the submitted request.",
    required: "Please fill in all required fields.",
    badEmail: "Please enter a valid email address.",
    badDate: "The selected date is invalid.",
    badTime: "The selected time slot is invalid.",
    pastDate: "Please choose a valid upcoming appointment date.",
    success:
      "Your consultation request has been received; our team will contact you to confirm your appointment.",
    saveError: "An error occurred while saving your request. Please try again.",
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
  const caseType = String(body.caseType ?? "").trim();
  const preferredDate = String(body.preferredDate ?? "").trim();
  const preferredTime = String(body.preferredTime ?? "").trim();
  const notes = String(body.notes ?? "").trim();

  if (!name || !email || !phone || !caseType || !preferredDate || !preferredTime) {
    return NextResponse.json({ ok: false, error: m.required }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ ok: false, error: m.badEmail }, { status: 400 });
  }
  if (!DATE_RE.test(preferredDate)) {
    return NextResponse.json({ ok: false, error: m.badDate }, { status: 400 });
  }
  if (!TIME_RE.test(preferredTime)) {
    return NextResponse.json({ ok: false, error: m.badTime }, { status: 400 });
  }

  const chosenEndOfDay = new Date(`${preferredDate}T23:59:59Z`);
  if (
    Number.isNaN(chosenEndOfDay.getTime()) ||
    chosenEndOfDay.getTime() < Date.now() - 86_400_000
  ) {
    return NextResponse.json({ ok: false, error: m.pastDate }, { status: 400 });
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
    return NextResponse.json({ ok: true, message: m.success });
  } catch {
    return NextResponse.json({ ok: false, error: m.saveError }, { status: 500 });
  }
}
