"use client";

import { useState, type FormEvent } from "react";
import { BLOG_CATEGORIES } from "@/lib/content";
import { renderBlogContent } from "@/lib/markdown";
import { useAdminWorkspace } from "@/components/admin/AdminContext";
import {
  hasTranslation,
  type AdminPost,
  type ArticleTranslationFields,
} from "@/components/admin/types";

const inputCls =
  "w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-xs text-ink outline-none transition-all focus:border-gold focus:ring-2 focus:ring-gold/25";

const CATEGORIES = BLOG_CATEGORIES.filter((c) => c !== "الكل");

type ContentLang = "ar" | "fr" | "en";

function estimateReadMinutes(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.min(45, Math.ceil(words / 180)));
}

function isValidHttpsUrl(value: string): boolean {
  if (!value.trim()) return false;
  try {
    return new URL(value.trim()).protocol === "https:";
  } catch {
    return false;
  }
}

function extractArabicStructure(arabicContent: string): string {
  return arabicContent
    .split(/\n{2,}/)
    .map((block) => {
      const trimmed = block.trim();
      if (trimmed.startsWith("## ")) return "## ";
      if (trimmed.split("\n").every((line) => line.trim().startsWith("- "))) {
        return trimmed
          .split("\n")
          .map(() => "- ")
          .join("\n");
      }
      return "";
    })
    .filter(Boolean)
    .join("\n\n");
}

export default function AdminBlogComposer({
  open,
  editingPost,
  onClose,
  onSaved,
}: {
  open: boolean;
  editingPost?: AdminPost | null;
  onClose: () => void;
  onSaved?: () => void | Promise<void>;
}) {
  const { t } = useAdminWorkspace();
  const c = t.composer;

  const isEditing = Boolean(editingPost);
  const [title, setTitle] = useState(editingPost?.title ?? "");
  const [category, setCategory] = useState(
    editingPost?.category && CATEGORIES.includes(editingPost.category)
      ? editingPost.category
      : CATEGORIES[0] ?? "مدني"
  );
  const [excerpt, setExcerpt] = useState(editingPost?.excerpt ?? "");
  const [content, setContent] = useState(editingPost?.content ?? "");

  const [fr, setFr] = useState<ArticleTranslationFields>(
    editingPost?.translations?.fr ?? {
      title: "",
      excerpt: "",
      category: "",
      content: "",
    }
  );
  const [en, setEn] = useState<ArticleTranslationFields>(
    editingPost?.translations?.en ?? {
      title: "",
      excerpt: "",
      category: "",
      content: "",
    }
  );

  const [image, setImage] = useState(editingPost?.image ?? "");
  const [readMinutes, setReadMinutes] = useState(editingPost?.readMinutes ?? 6);
  const [published, setPublished] = useState(editingPost?.published ?? true);
  const [tab, setTab] = useState<"edit" | "preview">("edit");
  const [langTab, setLangTab] = useState<ContentLang>("ar");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  if (!open) return null;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const isCuratedWithoutDbRow = Boolean(editingPost && editingPost.id < 0);
      const method = isEditing && !isCuratedWithoutDbRow ? "PATCH" : "POST";

      const payload = {
        ...(isEditing && editingPost && editingPost.id > 0
          ? { id: editingPost.id }
          : {}),
        ...(isCuratedWithoutDbRow && editingPost
          ? {
              overrideSlug: editingPost.slug,
              publishedAt: editingPost.publishedAt,
            }
          : {}),
        title,
        category,
        image,
        readMinutes,
        excerpt,
        content,
        published,
        translations: { fr, en },
      };

      const res = await fetch("/api/admin/posts", {
        method,
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify(payload),
      });
      const json = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };
      if (res.ok && json.ok) {
        await onSaved?.();
        onClose();
      } else {
        setError(json.error ?? c.saveError);
      }
    } catch {
      setError(c.networkError);
    } finally {
      setBusy(false);
    }
  }

  const activeContent =
    langTab === "fr" ? fr.content : langTab === "en" ? en.content : content;
  const activeTitle =
    langTab === "fr" ? fr.title : langTab === "en" ? en.title : title;
  const activeExcerpt =
    langTab === "fr" ? fr.excerpt : langTab === "en" ? en.excerpt : excerpt;
  const activeCategory =
    langTab === "fr"
      ? fr.category || category
      : langTab === "en"
        ? en.category || category
        : category;

  const wordCount = activeContent.trim()
    ? activeContent.trim().split(/\s+/).length
    : 0;

  const frReady = hasTranslation(fr);
  const enReady = hasTranslation(en);

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-5 rounded-3xl border border-gold/45 bg-white/95 p-6 shadow-[var(--shadow-card)] sm:p-7"
    >
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 pb-4">
        <div>
          <h3 className="text-base font-bold text-wine">
            {isEditing
              ? `${c.editTitlePrefix} ${editingPost?.title}`
              : c.createTitle}
          </h3>
          <p className="mt-0.5 text-[11px] text-ink-faint">{c.subtitle}</p>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-ink/10 bg-beige/60 p-1">
          <button
            type="button"
            onClick={() => setTab("edit")}
            className={`rounded-full px-4 py-1.5 text-[11px] font-bold transition-colors ${
              tab === "edit"
                ? "bg-wine text-on-wine"
                : "text-ink-soft hover:text-wine"
            }`}
          >
            {c.tabEdit}
          </button>
          <button
            type="button"
            onClick={() => setTab("preview")}
            className={`rounded-full px-4 py-1.5 text-[11px] font-bold transition-colors ${
              tab === "preview"
                ? "bg-wine text-on-wine"
                : "text-ink-soft hover:text-wine"
            }`}
          >
            {c.tabPreview}
          </button>
        </div>
      </div>

      {/* Article Language Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setLangTab("ar")}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-bold transition-colors ${
              langTab === "ar"
                ? "border-gold bg-gold text-wine-deep"
                : "border-ink/15 bg-white text-ink-soft hover:border-gold/60"
            }`}
          >
            <span>{c.langAr}</span>
          </button>
          <button
            type="button"
            onClick={() => setLangTab("fr")}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-bold transition-colors ${
              langTab === "fr"
                ? "border-gold bg-gold text-wine-deep"
                : "border-ink/15 bg-white text-ink-soft hover:border-gold/60"
            }`}
          >
            <span>{c.langFr}</span>
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] ${
                frReady
                  ? "bg-emerald-100 text-emerald-800"
                  : "bg-ink/10 text-ink-faint"
              }`}
            >
              {frReady ? c.translatedBadge : c.optionalBadge}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setLangTab("en")}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-bold transition-colors ${
              langTab === "en"
                ? "border-gold bg-gold text-wine-deep"
                : "border-ink/15 bg-white text-ink-soft hover:border-gold/60"
            }`}
          >
            <span>{c.langEn}</span>
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] ${
                enReady
                  ? "bg-emerald-100 text-emerald-800"
                  : "bg-ink/10 text-ink-faint"
              }`}
            >
              {enReady ? c.translatedBadge : c.optionalBadge}
            </span>
          </button>
        </div>

        {langTab !== "ar" && tab === "edit" && (
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                const structure = extractArabicStructure(content);
                if (!structure) return;
                if (langTab === "fr") {
                  setFr((prev) => ({
                    ...prev,
                    content: prev.content.trim() ? prev.content : structure,
                  }));
                } else {
                  setEn((prev) => ({
                    ...prev,
                    content: prev.content.trim() ? prev.content : structure,
                  }));
                }
              }}
              className="rounded-full border border-gold/45 bg-gold/10 px-3 py-1 text-[11px] font-semibold text-gold-deep hover:bg-gold/20"
            >
              {c.copyStructureBtn}
            </button>
            <button
              type="button"
              onClick={() => {
                const empty = { title: "", excerpt: "", category: "", content: "" };
                if (langTab === "fr") setFr(empty);
                else setEn(empty);
              }}
              className="rounded-full border border-ink/15 px-3 py-1 text-[11px] font-semibold text-ink-faint hover:border-red-300 hover:text-red-600"
            >
              {c.clearTranslationBtn}
            </button>
          </div>
        )}
      </div>

      {tab === "edit" ? (
        <>
          {/* Arabic Fields (always mounted or controlled so required validation works cleanly) */}
          <div className={langTab === "ar" ? "space-y-4" : "hidden"} dir="rtl">
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-semibold text-wine">
                  {c.arTitleLabel}
                </label>
                <input
                  name="title"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={c.arTitlePlaceholder}
                  className={inputCls}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-wine">
                  {c.arCategoryLabel}
                </label>
                <select
                  name="category"
                  required
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className={inputCls}
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-wine">
                {c.arExcerptLabel}
              </label>
              <textarea
                name="excerpt"
                required
                rows={2}
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                placeholder={c.arExcerptPlaceholder}
                className={inputCls}
              />
            </div>

            <div>
              <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                <label className="block text-xs font-semibold text-wine">
                  {c.arContentLabel}
                </label>
                <span className="numeral text-[10px] text-ink-faint">
                  {wordCount} {c.wordsLabel} · ~{estimateReadMinutes(content)}{" "}
                  {c.minReadEstimate}
                </span>
              </div>
              <textarea
                name="content"
                required
                rows={10}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder={
                  "مقدمة المقال...\n\n## أولًا: الإطار القانوني\n\n- النقطة الأولى\n- **نقطة مهمة:** تفاصيل إضافية"
                }
                className={inputCls}
              />
            </div>
          </div>

          {/* French Fields */}
          {langTab === "fr" && (
            <div className="space-y-4" dir="ltr">
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-semibold text-wine">
                    {c.frTitleLabel}
                  </label>
                  <input
                    value={fr.title}
                    onChange={(e) =>
                      setFr((prev) => ({ ...prev, title: e.target.value }))
                    }
                    placeholder={c.frTitlePlaceholder}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-wine">
                    {c.frCategoryLabel}
                  </label>
                  <input
                    value={fr.category}
                    onChange={(e) =>
                      setFr((prev) => ({ ...prev, category: e.target.value }))
                    }
                    placeholder={c.frCategoryPlaceholder}
                    className={inputCls}
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-wine">
                  {c.frExcerptLabel}
                </label>
                <textarea
                  rows={2}
                  value={fr.excerpt}
                  onChange={(e) =>
                    setFr((prev) => ({ ...prev, excerpt: e.target.value }))
                  }
                  placeholder={c.frExcerptPlaceholder}
                  className={inputCls}
                />
              </div>

              <div>
                <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                  <label className="block text-xs font-semibold text-wine">
                    {c.frContentLabel}
                  </label>
                  <span className="numeral text-[10px] text-ink-faint">
                    {wordCount} {c.wordsLabel}
                  </span>
                </div>
                <textarea
                  rows={10}
                  value={fr.content}
                  onChange={(e) =>
                    setFr((prev) => ({ ...prev, content: e.target.value }))
                  }
                  placeholder={
                    "Introduction...\n\n## 1. Cadre juridique\n\n- Premier point\n- **Point clé :** précisions"
                  }
                  className={inputCls}
                />
              </div>
            </div>
          )}

          {/* English Fields */}
          {langTab === "en" && (
            <div className="space-y-4" dir="ltr">
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-semibold text-wine">
                    {c.enTitleLabel}
                  </label>
                  <input
                    value={en.title}
                    onChange={(e) =>
                      setEn((prev) => ({ ...prev, title: e.target.value }))
                    }
                    placeholder={c.enTitlePlaceholder}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-wine">
                    {c.enCategoryLabel}
                  </label>
                  <input
                    value={en.category}
                    onChange={(e) =>
                      setEn((prev) => ({ ...prev, category: e.target.value }))
                    }
                    placeholder={c.enCategoryPlaceholder}
                    className={inputCls}
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-wine">
                  {c.enExcerptLabel}
                </label>
                <textarea
                  rows={2}
                  value={en.excerpt}
                  onChange={(e) =>
                    setEn((prev) => ({ ...prev, excerpt: e.target.value }))
                  }
                  placeholder={c.enExcerptPlaceholder}
                  className={inputCls}
                />
              </div>

              <div>
                <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                  <label className="block text-xs font-semibold text-wine">
                    {c.enContentLabel}
                  </label>
                  <span className="numeral text-[10px] text-ink-faint">
                    {wordCount} {c.wordsLabel}
                  </span>
                </div>
                <textarea
                  rows={10}
                  value={en.content}
                  onChange={(e) =>
                    setEn((prev) => ({ ...prev, content: e.target.value }))
                  }
                  placeholder={
                    "Introduction...\n\n## 1. Legal Framework\n\n- First point\n- **Key note:** details"
                  }
                  className={inputCls}
                />
              </div>
            </div>
          )}

          {/* Shared Meta (Image & Read Time) */}
          <div className="grid gap-4 border-t border-ink/10 pt-4 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-semibold text-wine">
                {c.imageLabel}
              </label>
              <input
                name="image"
                dir="ltr"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                placeholder="https://images.pexels.com/..."
                className={`${inputCls} text-left`}
              />
            </div>
            <div>
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <label className="block text-xs font-semibold text-wine">
                  {c.readMinutesLabel}
                </label>
                <button
                  type="button"
                  onClick={() => setReadMinutes(estimateReadMinutes(content))}
                  className="text-[10px] font-semibold text-gold-deep hover:underline"
                >
                  {c.autoEstimateBtn}
                </button>
              </div>
              <input
                name="readMinutes"
                type="number"
                min={1}
                max={45}
                value={readMinutes}
                onChange={(e) =>
                  setReadMinutes(
                    Math.max(1, Math.min(45, Number(e.target.value) || 1))
                  )
                }
                className={`${inputCls} numeral`}
              />
            </div>
          </div>

          {isValidHttpsUrl(image) && (
            <div className="overflow-hidden rounded-2xl border border-ink/10 bg-beige/40">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image.trim()}
                alt=""
                className="h-40 w-full object-cover"
              />
            </div>
          )}
        </>
      ) : (
        <div
          dir={langTab === "ar" ? "rtl" : "ltr"}
          className="rounded-2xl border border-ink/10 bg-cream p-6"
        >
          <div className="flex flex-wrap items-center gap-2 text-xs text-ink-faint">
            <span className="rounded-full border border-gold/40 bg-gold/10 px-3 py-1 font-semibold text-gold-deep">
              {activeCategory}
            </span>
            <span className="numeral">
              {readMinutes} {c.minReadEstimate}
            </span>
            <span>·</span>
            <span>
              {published ? c.previewPublishedHint : c.previewDraftHint}
            </span>
          </div>
          <h4 className="mt-4 text-2xl font-bold text-wine">
            {activeTitle.trim() || c.previewPlaceholderTitle}
          </h4>
          {activeExcerpt.trim() && (
            <p className="mt-2 text-sm leading-7 text-ink-soft">
              {activeExcerpt}
            </p>
          )}
          <div className="prose-law mt-6 border-t border-ink/10 pt-5 text-sm">
            {activeContent.trim() ? (
              renderBlogContent(activeContent)
            ) : (
              <p className="text-ink-faint">{c.previewPlaceholderBody}</p>
            )}
          </div>
        </div>
      )}

      {error && (
        <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs text-red-700">
          {error}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 pt-4">
        <label className="inline-flex cursor-pointer items-center gap-2.5 text-xs font-semibold text-wine">
          <input
            type="checkbox"
            checked={published}
            onChange={(e) => setPublished(e.target.checked)}
            className="h-4 w-4 rounded border-ink/30 accent-wine"
          />
          <span>{c.publishCheckbox}</span>
        </label>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-ink/20 px-5 py-2.5 text-xs font-semibold text-ink-soft transition-colors hover:border-ink/40"
          >
            {c.cancelBtn}
          </button>
          <button
            type="submit"
            disabled={busy}
            className="rounded-full bg-wine px-6 py-2.5 text-xs font-bold text-on-wine transition-colors hover:bg-wine-soft disabled:opacity-60"
          >
            {busy
              ? c.saving
              : isEditing
                ? c.saveEdit
                : published
                  ? c.saveCreatePublish
                  : c.saveCreateDraft}
          </button>
        </div>
      </div>
    </form>
  );
}
