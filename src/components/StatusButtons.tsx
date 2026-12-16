"use client";

import { useState } from "react";

const OPTIONS: { value: string; label: string; cls: string }[] = [
  { value: "new", label: "جديد", cls: "border-sky-300 text-sky-700 hover:bg-sky-50" },
  { value: "confirmed", label: "مؤكد", cls: "border-emerald-300 text-emerald-700 hover:bg-emerald-50" },
  { value: "done", label: "منجز", cls: "border-gold/60 text-gold-deep hover:bg-gold/10" },
  { value: "cancelled", label: "ملغي", cls: "border-red-300 text-red-600 hover:bg-red-50" },
];

export default function StatusButtons({
  id,
  current,
  onUpdated,
}: {
  id: number;
  current: string;
  onUpdated?: () => void | Promise<void>;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);

  async function set(status: string) {
    if (busy || status === current) return;
    setBusy(true);
    setError(false);
    try {
      const response = await fetch("/api/admin/status", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      if (!response.ok) {
        setError(true);
        return;
      }
      await onUpdated?.();
    } catch {
      setError(true);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-wrap gap-1.5">
      {OPTIONS.map((o) => (
        <button
          key={o.value}
          type="button"
          disabled={busy}
          onClick={() => set(o.value)}
          className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold transition-colors disabled:opacity-50 ${
            current === o.value
              ? "border-wine bg-wine text-on-wine"
              : `bg-white/80 ${o.cls}`
          }`}
        >
          {o.label}
        </button>
      ))}
      {error && (
        <span className="basis-full text-[10px] text-red-600">
          تعذّر تحديث الحالة.
        </span>
      )}
    </div>
  );
}