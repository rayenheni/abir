"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import {
  ADMIN_DICT,
  ADMIN_LOCALE_OPTIONS,
  type AdminLocale,
} from "@/components/admin/i18n";

export default function AdminGate({
  locale = "ar",
  onChangeLocale,
  onAuthenticated,
}: {
  locale?: AdminLocale;
  onChangeLocale?: (next: AdminLocale) => void;
  onAuthenticated?: () => void | Promise<void>;
}) {
  const t = ADMIN_DICT[locale];
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const password = String(new FormData(form).get("password") ?? "");
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ password }),
      });
      if (res.ok) {
        if (onAuthenticated) {
          await onAuthenticated();
        } else {
          window.location.reload();
        }
      } else {
        const json = (await res.json().catch(() => ({}))) as { error?: string };
        setError(json.error ?? t.gate.genericError);
        setBusy(false);
      }
    } catch {
      setError(t.gate.networkError);
      setBusy(false);
    }
  }

  return (
    <section
      dir={t.dir}
      className="on-dark flex min-h-screen items-center justify-center bg-wine-deep px-6 py-12"
    >
      <div className="w-full max-w-md">
        <form
          onSubmit={onSubmit}
          className="glass-dark rounded-3xl p-8 text-on-wine shadow-[var(--shadow-lg)] sm:p-9"
        >
          {onChangeLocale && (
            <div className="mb-6 flex justify-center">
              <div className="inline-flex rounded-full border border-on-wine/15 bg-wine-deep/60 p-1">
                {ADMIN_LOCALE_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => onChangeLocale(opt.value)}
                    className={`rounded-full px-3 py-1 text-[11px] font-bold transition-colors ${
                      locale === opt.value
                        ? "bg-gold text-wine-deep"
                        : "text-on-wine-faint hover:text-on-wine"
                    }`}
                  >
                    {opt.short}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold/50 text-2xl text-gold">
            ⚖
          </div>
          <h1 className="mt-6 text-center text-xl font-bold">{t.gate.title}</h1>
          <p className="mt-2 text-center text-xs leading-6 text-on-wine-faint">
            {t.gate.subtitle}
          </p>

          <label
            htmlFor="admin-pass"
            className="mt-8 mb-2 block text-xs font-semibold text-gold-soft"
          >
            {t.gate.passwordLabel}
          </label>
          <div className="relative">
            <input
              id="admin-pass"
              name="password"
              type={showPassword ? "text" : "password"}
              required
              autoComplete="current-password"
              dir="ltr"
              className="w-full rounded-xl border border-on-wine/20 bg-wine-deep/60 py-3.5 pl-16 pr-4 text-left text-sm text-on-wine outline-none transition-all placeholder:text-on-wine-faint/50 focus:border-gold focus:ring-2 focus:ring-gold/25"
              placeholder="••••••••••••"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute inset-y-0 left-2 my-auto h-8 rounded-lg px-2.5 text-[11px] font-semibold text-gold-soft transition-colors hover:bg-white/10 hover:text-gold"
            >
              {showPassword ? t.gate.hide : t.gate.show}
            </button>
          </div>

          {error && (
            <p className="mt-4 rounded-xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-xs leading-6 text-red-200">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={busy}
            className="mt-6 w-full rounded-full bg-gold px-6 py-3.5 text-sm font-bold text-wine-deep transition-all hover:bg-gold-soft disabled:opacity-60"
          >
            {busy ? t.gate.submitting : t.gate.submit}
          </button>

          <div className="mt-6 flex flex-col items-center gap-3 text-center">
            <Link
              href={locale === "ar" ? "/" : `/${locale}`}
              className="text-xs font-semibold text-gold-soft/90 transition-colors hover:text-gold"
            >
              {t.gate.backHome}
            </Link>
            <p className="text-[10px] text-on-wine-faint/70">{t.gate.footer}</p>
          </div>
        </form>
      </div>
    </section>
  );
}