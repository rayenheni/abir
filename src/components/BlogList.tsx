"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { articleHref, type LocalizedBlogPost } from "@/lib/articles";
import BlogCard from "@/components/BlogCard";
import { getDictionary, localeHref, type SiteLocale } from "@/lib/i18n";

function formatDate(date: Date | string, locale: SiteLocale) {
  const intlLocale =
    locale === "fr" ? "fr-FR" : locale === "en" ? "en-GB" : "ar-u-nu-latn";
  return new Intl.DateTimeFormat(intlLocale, {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(date));
}

export default function BlogList({
  posts,
  locale = "ar",
}: {
  posts: LocalizedBlogPost[];
  locale?: SiteLocale;
}) {
  const dict = getDictionary(locale);
  const allLabel = dict.blog.allCategory;
  const arrow = locale === "ar" ? "←" : "→";
  const [runtimePosts, setRuntimePosts] = useState<LocalizedBlogPost[]>([]);
  const [hiddenSlugs, setHiddenSlugs] = useState<Set<string>>(() => new Set());

  useEffect(() => {
    let active = true;
    fetch(`/api/posts?locale=${locale}`, { cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) return { posts: [], hiddenSlugs: [] };
        const payload = (await response.json()) as {
          posts?: LocalizedBlogPost[];
          hiddenSlugs?: string[];
        };
        return {
          posts: Array.isArray(payload.posts) ? payload.posts : [],
          hiddenSlugs: Array.isArray(payload.hiddenSlugs) ? payload.hiddenSlugs : [],
        };
      })
      .then(({ posts: items, hiddenSlugs: hidden }) => {
        if (!active) return;
        setRuntimePosts(items);
        setHiddenSlugs(new Set(hidden));
      })
      .catch(() => {
        // The curated articles remain available if the Pages Function is not configured.
      });
    return () => {
      active = false;
    };
  }, [locale]);

  const allPosts = useMemo(() => {
    const bySlug = new Map<string, LocalizedBlogPost>();
    for (const post of posts) {
      if (!hiddenSlugs.has(post.slug)) bySlug.set(post.slug, post);
    }
    for (const post of runtimePosts) bySlug.set(post.slug, post);
    return [...bySlug.values()].sort(
      (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
  }, [posts, runtimePosts, hiddenSlugs]);

  const categories = useMemo(() => {
    const set = new Set(allPosts.map((p) => p.category));
    return [allLabel, ...Array.from(set)];
  }, [allPosts, allLabel]);

  const [active, setActive] = useState(allLabel);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allPosts.filter((p) => {
      const matchCat = active === allLabel || p.category === active;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    });
  }, [allPosts, active, allLabel, query]);

  const featured = filtered[0];
  const rest = filtered.slice(1);
  const countUnit =
    filtered.length === 1
      ? dict.blog.browseUnitSingular
      : dict.blog.browseUnitPlural;

  return (
    <div>
      {/* Search + Category filters */}
      <div className="mb-12 space-y-5">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <p className="text-xs font-semibold tracking-wide text-ink-faint">
            {dict.blog.browsePrefix} ({filtered.length} {countUnit})
          </p>
          <div className="relative w-full sm:w-80">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={dict.blog.searchPlaceholder}
              aria-label={dict.blog.searchAria}
              className="w-full rounded-full border border-ink/15 bg-white/85 py-2.5 pe-4 ps-10 text-base text-ink outline-none transition-all placeholder:text-ink-faint/85 focus:border-gold focus:ring-2 focus:ring-gold/25 sm:text-xs"
            />
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gold-deep"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActive(cat)}
              className={`rounded-full border px-5 py-2.5 text-[13px] font-medium transition-all duration-300 ${
                active === cat
                  ? "border-gold bg-gold text-wine-deep shadow-[0_10px_30px_-12px_rgba(197,159,88,0.9)]"
                  : "border-ink/15 bg-white/75 text-ink-soft hover:border-gold/60 hover:text-gold-deep"
              }`}
            >
              {cat}
              {cat !== allLabel && (
                <span className="numeral ms-2 text-[10px] opacity-75">
                  {allPosts.filter((p) => p.category === cat).length}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-ink/20 bg-white/60 p-12 text-center">
          <p className="text-sm font-medium text-ink-soft">
            {dict.blog.noResults}
          </p>
          <button
            type="button"
            onClick={() => {
              setActive(allLabel);
              setQuery("");
            }}
            className="mt-4 rounded-full border border-wine/25 px-5 py-2 text-xs font-semibold text-wine hover:border-gold hover:text-gold-deep"
          >
            {dict.blog.resetFilters}
          </button>
        </div>
      ) : (
        <>
          {/* Editorial Feature Card */}
          {featured && (
            <article className="card-lift group mb-10 overflow-hidden rounded-3xl border border-ink/12 bg-white/80 shadow-[var(--shadow-card)]">
              <Link
                href={articleHref(featured, locale)}
                className="grid lg:grid-cols-[1.15fr_1fr]"
              >
                <div className="flex flex-col justify-between p-8 sm:p-11">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="rounded-full bg-wine px-3.5 py-1 text-[11px] font-semibold text-gold-soft">
                        {dict.blog.featuredBadge}
                      </span>
                      <span className="rounded-full border border-gold/40 bg-gold/10 px-3.5 py-1 text-[11px] font-semibold text-gold-deep">
                        {featured.category}
                      </span>
                    </div>
                    <h2 className="mt-5 text-2xl font-bold leading-snug text-wine transition-colors group-hover:text-gold-deep sm:text-3xl">
                      {featured.title}
                    </h2>
                    <p className="mt-4 text-[15px] leading-8 text-ink-soft">
                      {featured.excerpt}
                    </p>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 pt-5">
                    <div className="numeral flex flex-wrap items-center gap-3 text-xs text-ink-faint">
                      <span className="font-semibold text-wine">
                        {featured.author}
                      </span>
                      <span className="h-1 w-1 rounded-full bg-gold" />
                      <time dateTime={new Date(featured.publishedAt).toISOString()}>
                        {formatDate(featured.publishedAt, locale)}
                      </time>
                      <span className="h-1 w-1 rounded-full bg-gold" />
                      <span>
                        {featured.readMinutes} {dict.blog.minReadSuffix}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-2 text-sm font-bold text-gold-deep">
                      {dict.blog.readArticle}
                      <span
                        className={`transition-transform duration-300 ${
                          locale === "ar"
                            ? "group-hover:-translate-x-1.5"
                            : "group-hover:translate-x-1.5"
                        }`}
                      >
                        {arrow}
                      </span>
                    </span>
                  </div>
                </div>

                <div className="relative min-h-[260px] overflow-hidden lg:min-h-[380px]">
                  {featured.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={featured.image}
                      alt={featured.title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="h-full w-full bg-gradient-to-br from-wine to-wine-soft" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-wine-deep/65 via-wine-deep/15 to-transparent" />
                </div>
              </Link>
            </article>
          )}

          {/* Grid of remaining articles */}
          {rest.length > 0 && (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {rest.map((post) => (
                <BlogCard key={post.id} post={post} locale={locale} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
