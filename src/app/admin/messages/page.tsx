"use client";

import { useMemo, useState } from "react";
import { useAdminWorkspace } from "@/components/admin/AdminContext";
import {
  buildWhatsAppHref,
  formatAdminDateTime,
} from "@/components/admin/types";

export default function AdminMessagesPage() {
  const { locale, t, dashboard, refresh } = useAdminWorkspace();
  const m = t.messages;
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [actionError, setActionError] = useState("");

  const inquiries = dashboard.inquiries;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return inquiries;
    return inquiries.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        (item.phone ?? "").toLowerCase().includes(q) ||
        (item.subject ?? "").toLowerCase().includes(q) ||
        item.message.toLowerCase().includes(q)
    );
  }, [inquiries, query]);

  const activeMessage = useMemo(() => {
    if (filtered.length === 0) return null;
    if (selectedId !== null) {
      const found = filtered.find((item) => item.id === selectedId);
      if (found) return found;
    }
    return filtered[0];
  }, [filtered, selectedId]);

  async function handleCopyEmail(email: string) {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      setCopiedEmail(false);
    }
  }

  async function handleDelete(id: number) {
    if (!window.confirm(m.confirmDelete)) return;
    setDeletingId(id);
    setActionError("");
    try {
      const res = await fetch("/api/admin/inquiries", {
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
        setActionError(json.error ?? m.deleteError);
        return;
      }
      if (selectedId === id) setSelectedId(null);
      await refresh();
    } catch {
      setActionError(m.networkError);
    } finally {
      setDeletingId(null);
    }
  }

  const textAlign = locale === "ar" ? "text-right" : "text-left";

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="section-eyebrow">{m.eyebrow}</span>
          <h1 className="mt-2 text-2xl font-bold text-wine sm:text-3xl">
            {m.title}
          </h1>
          <p className="mt-1 text-xs text-ink-soft">{m.subtitle}</p>
        </div>
        <div className="numeral rounded-2xl border border-ink/10 bg-white/85 px-4 py-2.5 text-xs font-semibold text-wine shadow-sm">
          {m.totalLabel} {inquiries.length}
        </div>
      </div>

      {/* Search */}
      <div className="rounded-2xl border border-ink/10 bg-white/85 p-4 shadow-[var(--shadow-card)]">
        <label htmlFor="msg-search" className="sr-only">
          {m.searchPlaceholder}
        </label>
        <input
          id="msg-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={m.searchPlaceholder}
          className="w-full rounded-xl border border-ink/15 bg-white px-4 py-2.5 text-xs text-ink outline-none transition-all focus:border-gold focus:ring-2 focus:ring-gold/25"
        />
      </div>

      {actionError && (
        <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
          {actionError}
        </p>
      )}

      {/* Split Inbox */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-ink/10 bg-white/85 px-6 py-16 text-center text-xs text-ink-faint shadow-[var(--shadow-card)]">
          {inquiries.length === 0 ? m.emptyNoData : m.emptyNoMatch}
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* List */}
          <div className="space-y-2.5 lg:col-span-5">
            {filtered.map((q) => {
              const selected = activeMessage?.id === q.id;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setSelectedId(q.id)}
                  className={`w-full rounded-2xl border p-4 transition-all ${textAlign} ${
                    selected
                      ? "border-gold bg-white shadow-[var(--shadow-card)] ring-1 ring-gold/40"
                      : "border-ink/10 bg-white/75 hover:border-gold/50 hover:bg-white"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-bold text-wine">{q.name}</p>
                    <span className="numeral shrink-0 text-[10px] text-ink-faint">
                      {formatAdminDateTime(q.createdAt, locale)}
                    </span>
                  </div>
                  <p className="mt-1 truncate text-xs font-semibold text-gold-deep">
                    {q.subject || m.generalSubject}
                  </p>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-6 text-ink-soft">
                    {q.message}
                  </p>
                  <div className="mt-2.5 flex flex-wrap items-center gap-3 text-[11px] text-ink-faint">
                    <span dir="ltr">{q.email}</span>
                    {q.phone && (
                      <span dir="ltr" className="numeral">
                        {q.phone}
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Reader */}
          {activeMessage && (
            <div className="lg:col-span-7">
              <article className="sticky top-6 rounded-3xl border border-ink/10 bg-white/95 p-6 shadow-[var(--shadow-card)] sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-ink/10 pb-5">
                  <div>
                    <span className="inline-block rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-[10px] font-bold text-gold-deep">
                      {m.badgePrefix}
                      {activeMessage.id}
                    </span>
                    <h2 className="mt-3 text-xl font-bold text-wine">
                      {activeMessage.subject || m.generalSubject}
                    </h2>
                    <p className="numeral mt-1 text-[11px] text-ink-faint">
                      {m.receivedAt}{" "}
                      {formatAdminDateTime(activeMessage.createdAt, locale)}
                    </p>
                  </div>

                  <button
                    type="button"
                    disabled={deletingId === activeMessage.id}
                    onClick={() => void handleDelete(activeMessage.id)}
                    className="rounded-full border border-red-200 px-4 py-2 text-xs font-bold text-red-600 transition-colors hover:bg-red-50 disabled:opacity-50"
                  >
                    {deletingId === activeMessage.id
                      ? m.deletingBtn
                      : m.deleteBtn}
                  </button>
                </div>

                {/* Sender Details */}
                <div className="mt-5 grid gap-3 rounded-2xl border border-ink/10 bg-cream/70 p-4 text-xs sm:grid-cols-3">
                  <div>
                    <p className="text-[10px] text-ink-faint">{m.senderName}</p>
                    <p className="mt-1 font-bold text-wine">
                      {activeMessage.name}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] text-ink-faint">{m.email}</p>
                    <div className="mt-1 flex items-center gap-2">
                      <a
                        href={`mailto:${activeMessage.email}`}
                        dir="ltr"
                        className="truncate font-semibold text-wine hover:text-gold-deep"
                      >
                        {activeMessage.email}
                      </a>
                      <button
                        type="button"
                        onClick={() => void handleCopyEmail(activeMessage.email)}
                        className="shrink-0 rounded-md border border-ink/15 bg-white px-2 py-0.5 text-[10px] font-semibold text-ink-soft hover:border-gold"
                      >
                        {copiedEmail ? m.copied : m.copy}
                      </button>
                    </div>
                  </div>
                  <div>
                    <p className="text-[10px] text-ink-faint">{m.phone}</p>
                    {activeMessage.phone ? (
                      <a
                        href={`tel:${activeMessage.phone}`}
                        dir="ltr"
                        className={`numeral mt-1 block font-semibold text-wine hover:text-gold-deep ${textAlign}`}
                      >
                        {activeMessage.phone}
                      </a>
                    ) : (
                      <p className="mt-1 text-ink-faint">{m.noPhone}</p>
                    )}
                  </div>
                </div>

                {/* Message Body */}
                <div className="mt-6">
                  <p className="mb-2 text-[11px] font-bold text-ink-faint">
                    {m.fullBody}
                  </p>
                  <div className="rounded-2xl border border-ink/10 bg-cream/40 p-5 text-sm leading-8 text-ink">
                    <p className="whitespace-pre-wrap">{activeMessage.message}</p>
                  </div>
                </div>

                {/* Quick Reply Actions */}
                <div className="mt-6 flex flex-wrap gap-2.5 border-t border-ink/10 pt-5">
                  <a
                    href={`mailto:${activeMessage.email}?subject=${encodeURIComponent(
                      `${m.replySubjectPrefix} ${activeMessage.subject || m.replySubjectFallback}`
                    )}`}
                    className="rounded-full bg-wine px-5 py-2.5 text-xs font-bold text-on-wine transition-colors hover:bg-wine-soft"
                  >
                    {m.replyEmail}
                  </a>
                  {activeMessage.phone && (
                    <a
                      href={`tel:${activeMessage.phone}`}
                      className="rounded-full border border-ink/20 bg-white px-5 py-2.5 text-xs font-bold text-wine transition-colors hover:border-gold"
                    >
                      {m.callBtn}
                    </a>
                  )}
                  {buildWhatsAppHref(activeMessage.phone) && (
                    <a
                      href={buildWhatsAppHref(activeMessage.phone)!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-emerald-400 bg-emerald-50 px-5 py-2.5 text-xs font-bold text-emerald-800 transition-colors hover:bg-emerald-100"
                    >
                      {m.whatsappBtn}
                    </a>
                  )}
                </div>
              </article>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
