"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

const inputCls =
  "w-full rounded-xl border border-ink/15 bg-white/85 px-4 py-3.5 text-base text-ink placeholder:text-ink-faint/85 outline-none sm:text-sm transition-all focus:border-gold focus:ring-2 focus:ring-gold/25";

export default function InquiryForm() {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [msg, setMsg] = useState("");
  const successRef = useRef<HTMLDivElement>(null);

  // Move focus to the confirmation so screen-reader users hear it.
  useEffect(() => {
    if (state === "ok") successRef.current?.focus();
  }, [state]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setState("sending");
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (res.ok && json.ok) {
        setState("ok");
        setMsg(json.message ?? "تم الإرسال.");
        form.reset();
      } else {
        setState("error");
        setMsg(json.error ?? "حدث خطأ ما.");
      }
    } catch {
      setState("error");
      setMsg("تعذّر الإرسال. تحقق من اتصالك وحاول مجددًا.");
    }
  }

  if (state === "ok") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="rounded-3xl border border-gold/40 bg-gold/10 p-10 text-center outline-none"
      >
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold text-2xl text-wine-deep">
          ✓
        </span>
        <h3 className="mt-6 text-xl font-bold text-wine">شكرًا لتواصلك معنا</h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-ink-soft">
          {msg}
        </p>
        <button
          type="button"
          onClick={() => setState("idle")}
          className="mt-7 rounded-full border border-wine/25 px-6 py-3 text-xs font-bold text-wine transition-colors hover:border-gold hover:text-gold-deep"
        >
          إرسال رسالة أخرى
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="inq-name" className="mb-2 block text-xs font-semibold text-wine">
            الاسم الكامل <span className="text-gold-deep">*</span>
          </label>
          <input id="inq-name" name="name" required autoComplete="name" placeholder="اكتب اسمك" className={inputCls} />
        </div>
        <div>
          <label htmlFor="inq-email" className="mb-2 block text-xs font-semibold text-wine">
            البريد الإلكتروني <span className="text-gold-deep">*</span>
          </label>
          <input
            id="inq-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            dir="ltr"
            placeholder="name@example.com"
            className={`${inputCls} text-left`}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="inq-phone" className="mb-2 block text-xs font-semibold text-wine">
            رقم الهاتف / الواتساب
          </label>
          <input
            id="inq-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            dir="ltr"
            inputMode="tel"
            placeholder="+216 XX XXX XXX"
            className={`${inputCls} numeral text-left`}
          />
        </div>
        <div>
          <label htmlFor="inq-subject" className="mb-2 block text-xs font-semibold text-wine">
            موضوع المسألة أو العقد
          </label>
          <input
            id="inq-subject"
            name="subject"
            placeholder="مثال: تحرير نظام أساسي لشركة / نزاع عقاري"
            className={inputCls}
          />
        </div>
      </div>

      <div>
        <label htmlFor="inq-message" className="mb-2 block text-xs font-semibold text-wine">
          تفاصيل المسألة <span className="text-gold-deep">*</span>
        </label>
        <textarea
          id="inq-message"
          name="message"
          required
          rows={6}
          placeholder="اشرح موقفك بإيجاز: ما الذي حدث؟ منذ متى؟ وماذا تطمح أن تحقق؟"
          className={`${inputCls} resize-y`}
        />
      </div>

      {state === "error" && (
        <p
          role="alert"
          className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-xs font-medium text-red-700"
        >
          {msg}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <p className="max-w-xs text-[11px] leading-5 text-ink-faint">
          بإرسالك الطلب فإنك توافق على معالجة بياناتك لغرض التواصل بشأن مسألتك
          فقط، وسرّية تامة مضمونة.
        </p>
        <button
          type="submit"
          disabled={state === "sending"}
          className="rounded-full bg-gold px-8 py-4 text-sm font-bold text-wine-deep transition-all hover:bg-gold-soft hover:shadow-[0_14px_44px_-12px_rgba(197,159,88,0.85)] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {state === "sending" ? "جارٍ الإرسال…" : "أرسل رسالتك"}
        </button>
      </div>
    </form>
  );
}