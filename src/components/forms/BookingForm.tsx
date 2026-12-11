"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { getDictionary, type SiteLocale } from "@/lib/i18n";

const inputCls =
  "w-full rounded-xl border border-ink/15 bg-white/85 px-4 py-3.5 text-base text-ink placeholder:text-ink-faint/85 outline-none sm:text-sm transition-all focus:border-gold focus:ring-2 focus:ring-gold/25";

const TIME_SLOTS = [
  "09:30",
  "10:30",
  "11:30",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
];

function todayISO() {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export default function BookingForm({ locale = "ar" }: { locale?: SiteLocale }) {
  const dict = getDictionary(locale);
  const f = dict.booking.form;
  const areas = dict.services.areas;

  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [msg, setMsg] = useState("");
  const [slot, setSlot] = useState("");
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state === "ok") successRef.current?.focus();
  }, [state]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    data.preferredTime = slot;
    data.locale = locale;
    setState("sending");
    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (res.ok && json.ok) {
        setState("ok");
        setMsg(json.message ?? f.successFallback);
      } else {
        setState("error");
        setMsg(json.error ?? f.validationError);
      }
    } catch {
      setState("error");
      setMsg(f.networkError);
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
        <h3 className="mt-6 text-xl font-bold text-wine">{f.successTitle}</h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-ink-soft">
          {msg}
        </p>
        <button
          type="button"
          onClick={() => {
            setSlot("");
            setState("idle");
          }}
          className="mt-7 rounded-full border border-wine/25 px-6 py-3 text-xs font-bold text-wine transition-colors hover:border-gold hover:text-gold-deep"
        >
          {f.bookAnotherBtn}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="bk-name"
            className="mb-2 block text-xs font-semibold text-wine"
          >
            {f.nameLabel} <span className="text-gold-deep">*</span>
          </label>
          <input
            id="bk-name"
            name="name"
            required
            autoComplete="name"
            placeholder={f.namePlaceholder}
            className={inputCls}
          />
        </div>
        <div>
          <label
            htmlFor="bk-phone"
            className="mb-2 block text-xs font-semibold text-wine"
          >
            {f.phoneLabel} <span className="text-gold-deep">*</span>
          </label>
          <input
            id="bk-phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            dir="ltr"
            inputMode="tel"
            placeholder="+216 XX XXX XXX"
            className={`${inputCls} numeral text-left`}
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="bk-email"
          className="mb-2 block text-xs font-semibold text-wine"
        >
          {f.emailLabel} <span className="text-gold-deep">*</span>
        </label>
        <input
          id="bk-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          dir="ltr"
          placeholder="name@example.com"
          className={`${inputCls} text-left`}
        />
      </div>

      <div>
        <label
          htmlFor="bk-case"
          className="mb-2 block text-xs font-semibold text-wine"
        >
          {f.areaLabel} <span className="text-gold-deep">*</span>
        </label>
        <select
          id="bk-case"
          name="caseType"
          required
          defaultValue=""
          className={inputCls}
        >
          <option value="" disabled>
            {f.areaPlaceholder}
          </option>
          {areas.map((a) => (
            <option key={a.id} value={`${a.shortBadge} — ${a.title}`}>
              {a.shortBadge} — {a.title}
            </option>
          ))}
          <option value={f.generalOption}>{f.generalOption}</option>
        </select>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="bk-date"
            className="mb-2 block text-xs font-semibold text-wine"
          >
            {f.dateLabel} <span className="text-gold-deep">*</span>
          </label>
          <input
            id="bk-date"
            name="preferredDate"
            type="date"
            required
            min={todayISO()}
            dir="ltr"
            className={`${inputCls} numeral text-left`}
          />
        </div>
        <div>
          <span
            id="bk-time-label"
            className="mb-2 block text-xs font-semibold text-wine"
          >
            {f.timeLabel} <span className="text-gold-deep">*</span>
          </span>
          <div
            role="group"
            aria-labelledby="bk-time-label"
            className="grid grid-cols-4 gap-2"
          >
            {TIME_SLOTS.map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={slot === t}
                onClick={() => setSlot(t)}
                className={`numeral rounded-lg border px-1 py-2.5 text-center text-xs font-semibold transition-all ${
                  slot === t
                    ? "border-gold bg-gold text-wine-deep"
                    : "border-ink/15 bg-white/85 text-ink-soft hover:border-gold/60"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <input type="hidden" name="preferredTime" value={slot} readOnly />
        </div>
      </div>

      <div>
        <label
          htmlFor="bk-notes"
          className="mb-2 block text-xs font-semibold text-wine"
        >
          {f.notesLabel}
        </label>
        <textarea
          id="bk-notes"
          name="notes"
          rows={4}
          placeholder={f.notesPlaceholder}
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

      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="max-w-xs text-[11px] leading-5 text-ink-faint">
          {f.disclaimer}
        </p>
        <button
          type="submit"
          disabled={state === "sending" || !slot}
          className="rounded-full bg-gold px-8 py-4 text-sm font-bold text-wine-deep transition-all hover:bg-gold-soft hover:shadow-[0_14px_44px_-12px_rgba(197,159,88,0.85)] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {state === "sending" ? f.sendingBtn : f.submitBtn}
        </button>
      </div>
      {!slot && <p className="text-[11px] text-gold-deep">{f.slotHint}</p>}
    </form>
  );
}
