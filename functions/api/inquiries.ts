import { databaseUnavailable, json, readJsonObject } from "../_shared/http";
import type { PagesFunction } from "../_shared/types";

const messages = {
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
} as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const clean = (value: unknown, max: number) => String(value ?? "").trim().slice(0, max);

export const onRequestPost: PagesFunction = async ({ request, env }) => {
  if (!env.DB) return databaseUnavailable();
  const body = await readJsonObject(request);
  if (!body) return json({ ok: false, error: messages.ar.badJson }, 400);

  const locale = body.locale === "fr" || body.locale === "en" ? body.locale : "ar";
  const m = messages[locale];
  const name = clean(body.name, 160);
  const email = clean(body.email, 254);
  const phone = clean(body.phone, 60);
  const subject = clean(body.subject, 200);
  const message = clean(body.message, 4_001);

  if (!name || !email || !message) return json({ ok: false, error: m.required }, 400);
  if (!EMAIL_RE.test(email)) return json({ ok: false, error: m.badEmail }, 400);
  if (message.length > 4_000) return json({ ok: false, error: m.tooLong }, 400);

  try {
    await env.DB.prepare(
      `INSERT INTO inquiries (name, email, phone, subject, message, created_at)
       VALUES (?, ?, ?, ?, ?, ?)`
    )
      .bind(
        name,
        email,
        phone || null,
        subject || null,
        message,
        new Date().toISOString()
      )
      .run();
    return json({ ok: true, message: m.success });
  } catch (error) {
    console.error("[pages-api] failed to save inquiry", error);
    return json({ ok: false, error: m.saveError }, 500);
  }
};
