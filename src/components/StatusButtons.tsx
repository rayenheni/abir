"use client";

import { useState } from "react";
import { useAdminWorkspace } from "@/components/admin/AdminContext";

export default function StatusButtons({
  id,
  current,
  onUpdated,
}: {
  id: number;
  current: string;
  onUpdated?: () => void | Promise<void>;
}) {
  const { t } = useAdminWorkspace();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);

  const options = [
    { value: "new", label: t.statuses.new, cls: "border-sky-300 text-sky-700 hover:bg-sky-50" },
    { value: "confirmed", label: t.statuses.confirmed, cls: "border-emerald-300 text-emerald-700 hover:bg-emerald-50" },
    { value: "done", label: t.statuses.done, cls: "border-gold/60 text-gold-deep hover:bg-gold/10" },
    { value: "cancelled", label: t.statuses.cancelled, cls: "border-red-300 text-red-600 hover:bg-red-50" },
  ];

  async function set(status: string) {
    if (busy || status === current) return;
    setBusy(true);
    setError(false);
    try {
      const response = await fetch("/api/admin/status", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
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
      {options.map((o) => (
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
          {t.statuses.updateError}
        </span>
      )}
    </div>
  );
}