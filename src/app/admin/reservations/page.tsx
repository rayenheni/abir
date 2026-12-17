"use client";

import { useMemo, useState } from "react";
import StatusButtons from "@/components/StatusButtons";
import { useAdminWorkspace } from "@/components/admin/AdminContext";
import {
  buildWhatsAppHref,
  formatAdminDateTime,
  STATUS_BADGE_CLS,
  type Appointment,
} from "@/components/admin/types";

export default function AdminReservationsPage() {
  const { locale, t, dashboard, refresh } = useAdminWorkspace();
  const r = t.reservations;
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [caseFilter, setCaseFilter] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Appointment | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [actionError, setActionError] = useState("");

  const appointments = dashboard.appointments;

  const statusLabels: Record<string, string> = {
    new: t.statuses.new,
    confirmed: t.statuses.confirmed,
    done: t.statuses.done,
    cancelled: t.statuses.cancelled,
  };

  const statusFilters = [
    { value: "all", label: r.allFilter },
    { value: "new", label: t.statuses.new },
    { value: "confirmed", label: t.statuses.confirmed },
    { value: "done", label: t.statuses.done },
    { value: "cancelled", label: t.statuses.cancelled },
  ];

  const caseTypes = useMemo(() => {
    const unique = new Set<string>();
    for (const item of appointments) {
      if (item.caseType) unique.add(item.caseType);
    }
    return Array.from(unique);
  }, [appointments]);

  const countsByStatus = useMemo(() => {
    const counts: Record<string, number> = {
      all: appointments.length,
      new: 0,
      confirmed: 0,
      done: 0,
      cancelled: 0,
    };
    for (const item of appointments) {
      counts[item.status] = (counts[item.status] ?? 0) + 1;
    }
    return counts;
  }, [appointments]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return appointments.filter((item) => {
      if (statusFilter !== "all" && item.status !== statusFilter) return false;
      if (caseFilter !== "all" && item.caseType !== caseFilter) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        item.phone.toLowerCase().includes(q) ||
        item.caseType.toLowerCase().includes(q) ||
        (item.notes ?? "").toLowerCase().includes(q)
      );
    });
  }, [appointments, statusFilter, caseFilter, query]);

  async function handleDelete(id: number) {
    if (!window.confirm(r.confirmDelete)) return;
    setDeletingId(id);
    setActionError("");
    try {
      const res = await fetch("/api/admin/appointments", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ id }),
      });
      const json = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };
      if (!res.ok || !json.ok) {
        setActionError(json.error ?? r.deleteError);
        return;
      }
      if (selected?.id === id) setSelected(null);
      await refresh();
    } catch {
      setActionError(r.networkError);
    } finally {
      setDeletingId(null);
    }
  }

  const activeSelected = selected
    ? appointments.find((item) => item.id === selected.id) ?? null
    : null;

  const textAlign = locale === "ar" ? "text-right" : "text-left";

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="section-eyebrow">{r.eyebrow}</span>
          <h1 className="mt-2 text-2xl font-bold text-wine sm:text-3xl">
            {r.title}
          </h1>
          <p className="mt-1 text-xs text-ink-soft">{r.subtitle}</p>
        </div>
        <div className="numeral rounded-2xl border border-ink/10 bg-white/85 px-4 py-2.5 text-xs font-semibold text-wine shadow-sm">
          {r.resultsCount} {filtered.length} {r.of} {appointments.length}
        </div>
      </div>

      {/* Status Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {statusFilters.map((item) => {
          const active = statusFilter === item.value;
          return (
            <button
              key={item.value}
              type="button"
              onClick={() => setStatusFilter(item.value)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold transition-all ${
                active
                  ? "border-wine bg-wine text-on-wine shadow-sm"
                  : "border-ink/10 bg-white/80 text-ink-soft hover:border-gold/50 hover:text-wine"
              }`}
            >
              <span>{item.label}</span>
              <span
                className={`numeral rounded-full px-2 py-0.5 text-[10px] ${
                  active ? "bg-white/15 text-on-wine" : "bg-beige text-ink-soft"
                }`}
              >
                {countsByStatus[item.value] ?? 0}
              </span>
            </button>
          );
        })}
      </div>

      {/* Search & Case Type */}
      <div className="grid gap-3 rounded-2xl border border-ink/10 bg-white/85 p-4 shadow-[var(--shadow-card)] sm:grid-cols-3">
        <div className="sm:col-span-2">
          <label htmlFor="res-search" className="sr-only">
            {r.searchPlaceholder}
          </label>
          <input
            id="res-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={r.searchPlaceholder}
            className="w-full rounded-xl border border-ink/15 bg-white px-4 py-2.5 text-xs text-ink outline-none transition-all focus:border-gold focus:ring-2 focus:ring-gold/25"
          />
        </div>
        <div>
          <label htmlFor="res-case-filter" className="sr-only">
            {r.allCases}
          </label>
          <select
            id="res-case-filter"
            value={caseFilter}
            onChange={(e) => setCaseFilter(e.target.value)}
            className="w-full rounded-xl border border-ink/15 bg-white px-4 py-2.5 text-xs text-ink outline-none transition-all focus:border-gold focus:ring-2 focus:ring-gold/25"
          >
            <option value="all">{r.allCases}</option>
            {caseTypes.map((ct) => (
              <option key={ct} value={ct}>
                {ct}
              </option>
            ))}
          </select>
        </div>
      </div>

      {actionError && (
        <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
          {actionError}
        </p>
      )}

      {/* Table */}
      <div className="overflow-x-auto rounded-2xl border border-ink/10 bg-white/85 shadow-[var(--shadow-card)]">
        <table className={`w-full min-w-[920px] text-sm ${textAlign}`}>
          <thead>
            <tr className="border-b border-ink/10 bg-beige/70 text-[11px] font-bold text-ink-soft">
              <th className="px-5 py-4">{r.colClient}</th>
              <th className="px-5 py-4">{r.colCase}</th>
              <th className="px-5 py-4">{r.colSlot}</th>
              <th className="px-5 py-4">{r.colNotes}</th>
              <th className="px-5 py-4">{r.colStatus}</th>
              <th className="px-5 py-4">{r.colUpdate}</th>
              <th className="px-5 py-4">{r.colActions}</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr>
                <td colSpan={7} className="px-5 py-12 text-center text-xs text-ink-faint">
                  {r.empty}
                </td>
              </tr>
            )}
            {filtered.map((a) => {
              const badgeCls =
                STATUS_BADGE_CLS[a.status] ?? "bg-ink/10 text-ink-soft";
              const wa = buildWhatsAppHref(a.phone);
              return (
                <tr
                  key={a.id}
                  className="border-b border-ink/5 align-top transition-colors last:border-0 hover:bg-cream/50"
                >
                  <td className="px-5 py-4">
                    <p className="font-bold text-wine">{a.name}</p>
                    <a
                      href={`tel:${a.phone}`}
                      dir="ltr"
                      className={`numeral mt-0.5 block text-[11px] text-ink-soft hover:text-gold-deep ${textAlign}`}
                    >
                      {a.phone}
                    </a>
                    <a
                      href={`mailto:${a.email}`}
                      dir="ltr"
                      className={`block text-[11px] text-ink-faint hover:text-gold-deep ${textAlign}`}
                    >
                      {a.email}
                    </a>
                  </td>
                  <td className="px-5 py-4 text-xs font-medium text-ink-soft">
                    {a.caseType}
                  </td>
                  <td className="px-5 py-4 text-xs text-ink-soft">
                    <p className="numeral font-semibold text-wine">
                      {a.preferredDate}
                    </p>
                    <p className="numeral text-[11px] text-ink-faint">
                      {r.timePrefix} {a.preferredTime}
                    </p>
                  </td>
                  <td className="max-w-[220px] px-5 py-4 text-xs leading-6 text-ink-soft">
                    {a.notes ? (
                      <span>
                        {a.notes.length > 90
                          ? `${a.notes.slice(0, 90)}…`
                          : a.notes}
                      </span>
                    ) : (
                      <span className="text-ink-faint">—</span>
                    )}
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`inline-block rounded-full px-3 py-1 text-[10px] font-bold ${badgeCls}`}
                    >
                      {statusLabels[a.status] ?? a.status}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <StatusButtons
                      id={a.id}
                      current={a.status}
                      onUpdated={refresh}
                    />
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setSelected(a)}
                        className="rounded-full border border-gold/50 bg-gold/10 px-3 py-1 text-[10px] font-bold text-gold-deep transition-colors hover:bg-gold/20"
                      >
                        {r.detailsBtn}
                      </button>
                      {wa && (
                        <a
                          href={wa}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-full border border-emerald-300 bg-emerald-50 px-3 py-1 text-[10px] font-bold text-emerald-700 transition-colors hover:bg-emerald-100"
                        >
                          {r.whatsappBtn}
                        </a>
                      )}
                      <button
                        type="button"
                        disabled={deletingId === a.id}
                        onClick={() => void handleDelete(a.id)}
                        className="rounded-full border border-red-200 px-3 py-1 text-[10px] font-bold text-red-600 transition-colors hover:bg-red-50 disabled:opacity-50"
                      >
                        {deletingId === a.id ? r.deletingBtn : r.deleteBtn}
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Appointment Details Modal */}
      {activeSelected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-wine-deep/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="appointment-modal-title"
        >
          <div className="w-full max-w-xl rounded-3xl border border-gold/30 bg-cream p-6 shadow-[var(--shadow-lg)] sm:p-7">
            <div className="flex items-start justify-between gap-4 border-b border-ink/10 pb-4">
              <div>
                <p className="text-[11px] font-bold text-gold-deep">
                  {r.modalTitlePrefix}
                  {activeSelected.id}
                </p>
                <h2
                  id="appointment-modal-title"
                  className="mt-1 text-xl font-bold text-wine"
                >
                  {activeSelected.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-full border border-ink/20 px-3.5 py-1.5 text-xs font-semibold text-ink-soft hover:border-wine hover:text-wine"
              >
                {r.closeBtn}
              </button>
            </div>

            <div className="mt-5 grid gap-4 text-xs sm:grid-cols-2">
              <div className="rounded-2xl border border-ink/10 bg-white/80 p-4">
                <p className="text-[11px] text-ink-faint">{r.colCase}</p>
                <p className="mt-1 font-bold text-wine">
                  {activeSelected.caseType}
                </p>
              </div>
              <div className="rounded-2xl border border-ink/10 bg-white/80 p-4">
                <p className="text-[11px] text-ink-faint">{r.colSlot}</p>
                <p className="numeral mt-1 font-bold text-wine">
                  {activeSelected.preferredDate} — {activeSelected.preferredTime}
                </p>
              </div>
              <div className="rounded-2xl border border-ink/10 bg-white/80 p-4">
                <p className="text-[11px] text-ink-faint">{r.phoneLabel}</p>
                <a
                  href={`tel:${activeSelected.phone}`}
                  dir="ltr"
                  className={`numeral mt-1 block font-bold text-wine hover:text-gold-deep ${textAlign}`}
                >
                  {activeSelected.phone}
                </a>
              </div>
              <div className="rounded-2xl border border-ink/10 bg-white/80 p-4">
                <p className="text-[11px] text-ink-faint">{r.emailLabel}</p>
                <a
                  href={`mailto:${activeSelected.email}`}
                  dir="ltr"
                  className={`mt-1 block truncate font-bold text-wine hover:text-gold-deep ${textAlign}`}
                >
                  {activeSelected.email}
                </a>
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-ink/10 bg-white/80 p-4">
              <p className="text-[11px] text-ink-faint">{r.notesLabel}</p>
              <p className="mt-2 whitespace-pre-wrap text-xs leading-7 text-ink-soft">
                {activeSelected.notes || r.noNotes}
              </p>
              <p className="numeral mt-3 text-[10px] text-ink-faint">
                {r.createdAtLabel}{" "}
                {formatAdminDateTime(activeSelected.createdAt, locale)}
              </p>
            </div>

            <div className="mt-5 rounded-2xl border border-ink/10 bg-white/80 p-4">
              <p className="mb-2.5 text-[11px] font-bold text-wine">
                {r.changeStatusLabel}
              </p>
              <StatusButtons
                id={activeSelected.id}
                current={activeSelected.status}
                onUpdated={refresh}
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                <a
                  href={`tel:${activeSelected.phone}`}
                  className="rounded-full bg-wine px-4 py-2 text-xs font-bold text-on-wine hover:bg-wine-soft"
                >
                  {r.callBtn}
                </a>
                {buildWhatsAppHref(activeSelected.phone) && (
                  <a
                    href={buildWhatsAppHref(activeSelected.phone)!}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-emerald-400 bg-emerald-50 px-4 py-2 text-xs font-bold text-emerald-800 hover:bg-emerald-100"
                  >
                    {r.whatsappFullBtn}
                  </a>
                )}
                <a
                  href={`mailto:${activeSelected.email}`}
                  className="rounded-full border border-ink/20 bg-white px-4 py-2 text-xs font-bold text-wine hover:border-gold"
                >
                  {r.emailBtn}
                </a>
              </div>

              <button
                type="button"
                disabled={deletingId === activeSelected.id}
                onClick={() => void handleDelete(activeSelected.id)}
                className="rounded-full border border-red-300 px-4 py-2 text-xs font-bold text-red-600 hover:bg-red-50 disabled:opacity-50"
              >
                {deletingId === activeSelected.id
                  ? r.deletingFullBtn
                  : r.deleteFullBtn}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
