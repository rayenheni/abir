import { databaseUnavailable, json, readJsonObject } from "../_shared/http";
import type { PagesFunction } from "../_shared/types";

const messages = {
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
} as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const TIME_RE = /^\d{2}:\d{2}$/;

function clean(value: unknown, max = 500): string {
  return String(value ?? "").trim().slice(0, max);
}

export const onRequestPost: PagesFunction = async ({ request, env }) => {
  if (!env.DB) return databaseUnavailable();
  const body = await readJsonObject(request);
  if (!body) return json({ ok: false, error: messages.ar.badJson }, 400);

  const locale = body.locale === "fr" || body.locale === "en" ? body.locale : "ar";
  const m = messages[locale];
  const name = clean(body.name, 160);
  const email = clean(body.email, 254);
  const phone = clean(body.phone, 60);
  const caseType = clean(body.caseType, 300);
  const preferredDate = clean(body.preferredDate, 10);
  const preferredTime = clean(body.preferredTime, 5);
  const notes = clean(body.notes, 3_000);

  if (!name || !email || !phone || !caseType || !preferredDate || !preferredTime) {
    return json({ ok: false, error: m.required }, 400);
  }
  if (!EMAIL_RE.test(email)) return json({ ok: false, error: m.badEmail }, 400);
  if (!DATE_RE.test(preferredDate)) return json({ ok: false, error: m.badDate }, 400);
  if (!TIME_RE.test(preferredTime)) return json({ ok: false, error: m.badTime }, 400);

  const selectedEndOfDay = new Date(`${preferredDate}T23:59:59Z`);
  if (
    Number.isNaN(selectedEndOfDay.getTime()) ||
    selectedEndOfDay.toISOString().slice(0, 10) !== preferredDate
  ) {
    return json({ ok: false, error: m.badDate }, 400);
  }
  if (selectedEndOfDay.getTime() < Date.now() - 86_400_000) {
    return json({ ok: false, error: m.pastDate }, 400);
  }

  try {
    await env.DB.prepare(
      `INSERT INTO appointments
        (name, email, phone, case_type, preferred_date, preferred_time, notes, status, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, 'new', ?)`
    )
      .bind(
        name,
        email,
        phone,
        caseType,
        preferredDate,
        preferredTime,
        notes || null,
        new Date().toISOString()
      )
      .run();
    return json({ ok: true, message: m.success });
  } catch (error) {
    console.error("[pages-api] failed to save appointment", error);
    return json({ ok: false, error: m.saveError }, 500);
  }
};
