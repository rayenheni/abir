"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { BLOG_CATEGORIES } from "@/lib/content";

const inputCls =
  "w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-xs text-ink outline-none transition-all focus:border-gold focus:ring-2 focus:ring-gold/25";

export default function AdminBlogComposer() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/admin/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (res.ok && json.ok) {
        form.reset();
        setOpen(false);
        router.refresh();
      } else {
        setError(json.error ?? "حدث خطأ أثناء النشر.");
      }
    } catch {
      setError("تعذّر الاتصال بالخادم.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mb-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-bold text-wine">مواد المعرفة القانونية</h2>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="rounded-full bg-gold px-5 py-2.5 text-xs font-bold text-wine-deep transition-colors hover:bg-gold-soft"
        >
          {open ? "إغلاق المحرّر" : "+ نشر قراءة قانونية جديدة"}
        </button>
      </div>

      {open && (
        <form
          onSubmit={onSubmit}
          className="mt-4 space-y-4 rounded-2xl border border-gold/40 bg-white/90 p-6 shadow-[var(--shadow-card)]"
        >
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-semibold text-wine">
                عنوان المقال القانوني *
              </label>
              <input
                name="title"
                required
                placeholder="مثال: ضوابط تحرير الوعد بالبيع العقاري"
                className={inputCls}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-wine">
                مجال الاختصاص *
              </label>
              <select name="category" required className={inputCls}>
                {BLOG_CATEGORIES.filter((c) => c !== "الكل").map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-semibold text-wine">
                رابط صورة الغلاف (اختياري)
              </label>
              <input
                name="image"
                dir="ltr"
                placeholder="https://images.pexels.com/..."
                className={`${inputCls} text-left`}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-wine">
                مدة القراءة (بالدقائق)
              </label>
              <input
                name="readMinutes"
                type="number"
                min={1}
                max={45}
                defaultValue={6}
                className={`${inputCls} numeral`}
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-wine">
              الملخص التنفيذي للمقال *
            </label>
            <textarea
              name="excerpt"
              required
              rows={2}
              placeholder="سطران يلخصان الفكرة المحورية للقارئ..."
              className={inputCls}
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-wine">
              نص المقال * (يدعم العناوين الفرعية بـ ## والنقاط بـ -)
            </label>
            <textarea
              name="content"
              required
              rows={8}
              placeholder={"مقدمة المقال...\n\n## أولًا: الإطار القانوني\n\n- النقطة الأولى\n- النقطة الثانية"}
              className={inputCls}
            />
          </div>

          {error && (
            <p className="rounded-xl bg-red-50 px-4 py-2.5 text-xs text-red-700">
              {error}
            </p>
          )}

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-full border border-ink/20 px-5 py-2.5 text-xs font-semibold text-ink-soft"
            >
              إلغاء
            </button>
            <button
              type="submit"
              disabled={busy}
              className="rounded-full bg-wine px-6 py-2.5 text-xs font-bold text-on-wine transition-colors hover:bg-wine-soft disabled:opacity-60"
            >
              {busy ? "جارٍ النشر…" : "نشر المقال الآن"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
