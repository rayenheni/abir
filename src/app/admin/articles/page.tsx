"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { BLOG_CATEGORIES } from "@/lib/content";
import AdminBlogComposer from "@/components/AdminBlogComposer";
import { useAdminWorkspace } from "@/components/admin/AdminContext";
import {
  formatAdminDate,
  hasTranslation,
  type AdminPost,
} from "@/components/admin/types";

type SourceFilter =
  | "all"
  | "published"
  | "draft"
  | "curated"
  | "custom"
  | "deleted";

function displayPostTitle(post: AdminPost, locale: "ar" | "fr" | "en"): string {
  if (locale === "fr" && post.translations?.fr?.title?.trim()) {
    return post.translations.fr.title;
  }
  if (locale === "en" && post.translations?.en?.title?.trim()) {
    return post.translations.en.title;
  }
  return post.title;
}

function displayPostExcerpt(post: AdminPost, locale: "ar" | "fr" | "en"): string {
  if (locale === "fr" && post.translations?.fr?.excerpt?.trim()) {
    return post.translations.fr.excerpt;
  }
  if (locale === "en" && post.translations?.en?.excerpt?.trim()) {
    return post.translations.en.excerpt;
  }
  return post.excerpt;
}

function displayPostCategory(post: AdminPost, locale: "ar" | "fr" | "en"): string {
  if (locale === "fr" && post.translations?.fr?.category?.trim()) {
    return post.translations.fr.category;
  }
  if (locale === "en" && post.translations?.en?.category?.trim()) {
    return post.translations.en.category;
  }
  return post.category;
}

export default function AdminArticlesPage() {
  const { locale, t, allPosts, deletedPosts, articleStatsMap, refresh } =
    useAdminWorkspace();
  const a = t.articles;

  const [composerOpen, setComposerOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<AdminPost | null>(null);
  const [sourceFilter, setSourceFilter] = useState<SourceFilter>("all");
  const [categoryFilter, setCategoryFilter] = useState("الكل");
  const [query, setQuery] = useState("");
  const [busyKey, setBusyKey] = useState<string | null>(null);
  const [actionError, setActionError] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("compose") === "1") {
      const timer = window.setTimeout(() => {
        setEditingPost(null);
        setComposerOpen(true);
      }, 0);
      return () => window.clearTimeout(timer);
    }
  }, []);

  const counts = useMemo(() => {
    const published = allPosts.filter((p) => p.published).length;
    const draft = allPosts.filter((p) => !p.published).length;
    const curated = allPosts.filter((p) => p.isCurated).length;
    const custom = allPosts.filter((p) => !p.isCurated).length;
    return {
      all: allPosts.length,
      published,
      draft,
      curated,
      custom,
      deleted: deletedPosts.length,
    };
  }, [allPosts, deletedPosts.length]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const pool = sourceFilter === "deleted" ? deletedPosts : allPosts;

    return pool.filter((p) => {
      if (sourceFilter === "published" && !p.published) return false;
      if (sourceFilter === "draft" && p.published) return false;
      if (sourceFilter === "curated" && !p.isCurated) return false;
      if (sourceFilter === "custom" && p.isCurated) return false;
      if (categoryFilter !== "الكل" && p.category !== categoryFilter) {
        return false;
      }
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.translations?.fr?.title ?? "").toLowerCase().includes(q) ||
        (p.translations?.en?.title ?? "").toLowerCase().includes(q)
      );
    });
  }, [allPosts, deletedPosts, sourceFilter, categoryFilter, query]);

  function openNewComposer() {
    setEditingPost(null);
    setComposerOpen((prev) => (editingPost ? true : !prev));
  }

  function openEditComposer(post: AdminPost) {
    setEditingPost(post);
    setComposerOpen(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function togglePublished(post: AdminPost) {
    const key = `${post.slug}-${post.id}`;
    setBusyKey(key);
    setActionError("");
    try {
      let res: Response;
      if (post.id < 0) {
        // Persist curated article override in D1 with toggled published state
        res = await fetch("/api/admin/posts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "same-origin",
          body: JSON.stringify({
            overrideSlug: post.slug,
            publishedAt: post.publishedAt,
            title: post.title,
            excerpt: post.excerpt,
            category: post.category,
            content: post.content,
            image: post.image ?? "",
            readMinutes: post.readMinutes,
            published: !post.published,
            translations: post.translations,
          }),
        });
      } else {
        res = await fetch("/api/admin/posts", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          credentials: "same-origin",
          body: JSON.stringify({ id: post.id, published: !post.published }),
        });
      }

      const json = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };
      if (!res.ok || !json.ok) {
        setActionError(json.error ?? a.updateStatusError);
        return;
      }
      await refresh();
    } catch {
      setActionError(a.networkError);
    } finally {
      setBusyKey(null);
    }
  }

  async function handleDelete(post: AdminPost) {
    const titleShown = displayPostTitle(post, locale);
    if (!window.confirm(`${a.confirmDelete} "${titleShown}"?`)) {
      return;
    }
    const key = `${post.slug}-${post.id}`;
    setBusyKey(key);
    setActionError("");
    try {
      const res = await fetch("/api/admin/posts", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({
          id: post.id,
          slug: post.slug,
          isCurated: Boolean(post.isCurated),
          title: post.title,
          excerpt: post.excerpt,
          category: post.category,
          content: post.content,
          publishedAt: post.publishedAt,
        }),
      });
      const json = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };
      if (!res.ok || !json.ok) {
        setActionError(json.error ?? a.deleteError);
        return;
      }
      if (editingPost?.slug === post.slug) {
        setEditingPost(null);
        setComposerOpen(false);
      }
      await refresh();
    } catch {
      setActionError(a.networkError);
    } finally {
      setBusyKey(null);
    }
  }

  async function handleRestore(post: AdminPost) {
    if (!window.confirm(a.confirmRestore)) return;
    const key = `${post.slug}-${post.id}`;
    setBusyKey(key);
    setActionError("");
    try {
      const res = await fetch("/api/admin/posts", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ slug: post.slug, restore: true }),
      });
      const json = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };
      if (!res.ok || !json.ok) {
        setActionError(json.error ?? a.restoreError);
        return;
      }
      await refresh();
    } catch {
      setActionError(a.networkError);
    } finally {
      setBusyKey(null);
    }
  }

  const filterTabs: { value: SourceFilter; label: string; count: number }[] = [
    { value: "all", label: a.filterAll, count: counts.all },
    { value: "published", label: a.filterPublished, count: counts.published },
    { value: "draft", label: a.filterDraft, count: counts.draft },
    { value: "curated", label: a.filterCurated, count: counts.curated },
    { value: "custom", label: a.filterCustom, count: counts.custom },
    ...(counts.deleted > 0
      ? [{ value: "deleted" as const, label: a.filterDeleted, count: counts.deleted }]
      : []),
  ];

  const textAlign = locale === "ar" ? "text-right" : "text-left";

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="section-eyebrow">{a.eyebrow}</span>
          <h1 className="mt-2 text-2xl font-bold text-wine sm:text-3xl">
            {a.title}
          </h1>
          <p className="mt-1 text-xs text-ink-soft">{a.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={openNewComposer}
          className="rounded-full bg-gold px-5 py-2.5 text-xs font-bold text-wine-deep transition-colors hover:bg-gold-soft"
        >
          {composerOpen && !editingPost ? a.closeComposer : a.newArticleBtn}
        </button>
      </div>

      {/* Composer / Editor */}
      <AdminBlogComposer
        key={editingPost ? `edit-${editingPost.slug}-${editingPost.id}` : "create"}
        open={composerOpen}
        editingPost={editingPost}
        onClose={() => {
          setComposerOpen(false);
          setEditingPost(null);
        }}
        onSaved={refresh}
      />

      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {filterTabs.map((tab) => {
          const active = sourceFilter === tab.value;
          return (
            <button
              key={tab.value}
              type="button"
              onClick={() => setSourceFilter(tab.value)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold transition-all ${
                active
                  ? "border-wine bg-wine text-on-wine shadow-sm"
                  : "border-ink/10 bg-white/80 text-ink-soft hover:border-gold/50 hover:text-wine"
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`numeral rounded-full px-2 py-0.5 text-[10px] ${
                  active ? "bg-white/15 text-on-wine" : "bg-beige text-ink-soft"
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Search & Category */}
      <div className="grid gap-3 rounded-2xl border border-ink/10 bg-white/85 p-4 shadow-[var(--shadow-card)] sm:grid-cols-3">
        <div className="sm:col-span-2">
          <label htmlFor="art-search" className="sr-only">
            {a.searchPlaceholder}
          </label>
          <input
            id="art-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={a.searchPlaceholder}
            className="w-full rounded-xl border border-ink/15 bg-white px-4 py-2.5 text-xs text-ink outline-none transition-all focus:border-gold focus:ring-2 focus:ring-gold/25"
          />
        </div>
        <div>
          <label htmlFor="art-category" className="sr-only">
            {a.allCategories}
          </label>
          <select
            id="art-category"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="w-full rounded-xl border border-ink/15 bg-white px-4 py-2.5 text-xs text-ink outline-none transition-all focus:border-gold focus:ring-2 focus:ring-gold/25"
          >
            {BLOG_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat === "الكل" ? a.allCategories : cat}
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

      {/* Articles Table */}
      <div className="overflow-x-auto rounded-2xl border border-ink/10 bg-white/85 shadow-[var(--shadow-card)]">
        <table className={`w-full min-w-[960px] text-sm ${textAlign}`}>
          <thead>
            <tr className="border-b border-ink/10 bg-beige/70 text-[11px] font-bold text-ink-soft">
              <th className="px-5 py-4">{a.colTitle}</th>
              <th className="px-5 py-4">{a.colLanguages}</th>
              <th className="px-5 py-4">{a.colCategory}</th>
              <th className="px-5 py-4">{a.colReadTime}</th>
              <th className="px-5 py-4">{a.colViews}</th>
              <th className="px-5 py-4">{a.colStatus}</th>
              <th className="px-5 py-4">{a.colDate}</th>
              <th className="px-5 py-4">{a.colActions}</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr>
                <td colSpan={8} className="px-5 py-12 text-center text-xs text-ink-faint">
                  {a.empty}
                </td>
              </tr>
            )}
            {filtered.map((p) => {
              const localePrefix = locale === "ar" ? "" : `/${locale}`;
              const publicHref =
                p.isCurated && !p.isOverriddenCurated
                  ? `${localePrefix}/blog/${p.slug}`
                  : `${localePrefix}/blog/read?slug=${encodeURIComponent(p.slug)}`;

              const rowKey = `${p.slug}-${p.id}`;
              const isBusy = busyKey === rowKey;
              const frReady = hasTranslation(p.translations?.fr);
              const enReady = hasTranslation(p.translations?.en);

              const sourceLabel = p.isCurated
                ? p.isOverriddenCurated
                  ? a.sourceEditedCurated
                  : a.sourceCurated
                : a.sourceCustom;

              return (
                <tr
                  key={rowKey}
                  className="border-b border-ink/5 align-top transition-colors last:border-0 hover:bg-cream/50"
                >
                  <td className="max-w-[320px] px-5 py-4">
                    <Link
                      href={publicHref}
                      className="text-xs font-bold text-wine hover:text-gold-deep hover:underline"
                    >
                      {displayPostTitle(p, locale)}
                    </Link>
                    <p className="mt-1 line-clamp-1 text-[11px] text-ink-faint">
                      {displayPostExcerpt(p, locale)}
                    </p>
                    <span className="mt-1.5 inline-block rounded-full border border-ink/10 bg-beige/60 px-2 py-0.5 text-[10px] font-semibold text-ink-soft">
                      {sourceLabel}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex flex-wrap gap-1">
                      <span className="rounded-full bg-wine px-2 py-0.5 text-[10px] font-bold text-on-wine">
                        AR
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          frReady
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-ink/5 text-ink-faint"
                        }`}
                      >
                        FR
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          enReady
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-ink/5 text-ink-faint"
                        }`}
                      >
                        EN
                      </span>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-xs text-ink-soft">
                    {displayPostCategory(p, locale)}
                  </td>

                  <td className="numeral whitespace-nowrap px-5 py-4 text-xs text-ink-faint">
                    {p.readMinutes} {a.minUnit}
                  </td>

                  <td className="px-5 py-4">
                    <Link
                      href="/admin/analytics"
                      className="numeral inline-flex items-center rounded-full border border-ink/10 bg-cream px-2.5 py-0.5 text-[11px] font-bold text-wine hover:border-gold hover:text-gold-deep"
                    >
                      {(articleStatsMap.get(p.slug)?.totalViews ?? 0).toLocaleString()}
                    </Link>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`inline-block rounded-full px-3 py-1 text-[10px] font-bold ${
                        p.deleted
                          ? "bg-red-100 text-red-700"
                          : p.published
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {p.deleted
                        ? a.statusDeleted
                        : p.published
                          ? a.statusPublished
                          : a.statusDraft}
                    </span>
                  </td>

                  <td className="numeral whitespace-nowrap px-5 py-4 text-[11px] text-ink-faint">
                    {formatAdminDate(p.publishedAt, locale)}
                  </td>

                  <td className="px-5 py-4">
                    {p.deleted ? (
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => void handleRestore(p)}
                        className="rounded-full border border-emerald-300 bg-emerald-50 px-3.5 py-1 text-[10px] font-bold text-emerald-700 transition-colors hover:bg-emerald-100 disabled:opacity-50"
                      >
                        {isBusy ? "…" : a.restoreBtn}
                      </button>
                    ) : (
                      <div className="flex flex-wrap items-center gap-1.5">
                        <Link
                          href={publicHref}
                          className="rounded-full border border-ink/15 px-3 py-1 text-[10px] font-bold text-ink-soft transition-colors hover:border-gold hover:text-wine"
                        >
                          {a.previewBtn}
                        </Link>
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => openEditComposer(p)}
                          className="rounded-full border border-gold/50 bg-gold/10 px-3 py-1 text-[10px] font-bold text-gold-deep transition-colors hover:bg-gold/20 disabled:opacity-50"
                        >
                          {a.editBtn}
                        </button>
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => void togglePublished(p)}
                          className={`rounded-full border px-3 py-1 text-[10px] font-bold transition-colors disabled:opacity-50 ${
                            p.published
                              ? "border-amber-300 text-amber-800 hover:bg-amber-50"
                              : "border-emerald-300 text-emerald-700 hover:bg-emerald-50"
                          }`}
                        >
                          {p.published ? a.unpublishBtn : a.publishBtn}
                        </button>
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => void handleDelete(p)}
                          className="rounded-full border border-red-200 px-3 py-1 text-[10px] font-bold text-red-600 transition-colors hover:bg-red-50 disabled:opacity-50"
                        >
                          {isBusy ? "…" : a.deleteBtn}
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
