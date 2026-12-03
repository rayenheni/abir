"use client";

import { useState, type FormEvent } from "react";

export default function AdminGate() {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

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
        body: JSON.stringify({ password }),
      });
      if (res.ok) {
        window.location.reload();
      } else {
        const json = await res.json().catch(() => ({}));
        setError(json.error ?? "تعذّر تسجيل الدخول.");
        setBusy(false);
      }
    } catch {
      setError("تعذّر الاتصال بالخادم.");
      setBusy(false);
    }
  }

  return (
    <section className="on-dark flex min-h-screen items-center justify-center bg-wine-deep px-6">
      <div className="w-full max-w-md">
        <form
          onSubmit={onSubmit}
          className="glass-dark rounded-3xl p-9 text-on-wine shadow-[var(--shadow-lg)]"
        >
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold/50 text-2xl text-gold">
            ⚖
          </div>
          <h1 className="mt-6 text-center text-xl font-bold">لوحة إدارة المكتب</h1>
          <p className="mt-2 text-center text-xs leading-6 text-on-wine-faint">
            هذه الصفحة مخصصة لإدارة مكتب الأستاذة عبير الواعر فقط.
          </p>

          <label htmlFor="admin-pass" className="mt-8 mb-2 block text-xs font-semibold text-gold-soft">
            كلمة المرور
          </label>
          <input
            id="admin-pass"
            name="password"
            type="password"
            required
            dir="ltr"
            className="w-full rounded-xl border border-on-wine/20 bg-wine-deep/60 px-4 py-3.5 text-left text-sm text-on-wine outline-none transition-all placeholder:text-on-wine-faint/50 focus:border-gold focus:ring-2 focus:ring-gold/25"
            placeholder="••••••••"
          />

          {error && (
            <p className="mt-4 rounded-xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-xs text-red-200">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={busy}
            className="mt-6 w-full rounded-full bg-gold px-6 py-3.5 text-sm font-bold text-wine-deep transition-all hover:bg-gold-soft disabled:opacity-60"
          >
            {busy ? "جارٍ التحقق…" : "دخول"}
          </button>

          <p className="mt-6 text-center text-[10px] text-on-wine-faint/70">
            © مكتب الأستاذة عبير الواعر للمحاماة والاستشارات القانونية
          </p>
        </form>
      </div>
    </section>
  );
}