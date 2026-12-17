"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import JsonLd from "@/components/JsonLd";
import type { LocalizedBlogPost } from "@/lib/articles";
import { getDictionary, localeHref, type SiteLocale } from "@/lib/i18n";
import { renderBlogContent } from "@/lib/markdown";
import { articleJsonLd } from "@/lib/seo";

function formatDate(date: Date | string, locale: SiteLocale) {
  const intlLocale =
    locale === "fr" ? "fr-FR" : locale === "en" ? "en-GB" : "ar-u-nu-latn";
  return new Intl.DateTimeFormat(intlLocale, {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(date));
}

export default function LiveBlogPostClient({
  initialPost,
  relatedPosts,
  locale,
}: {
  initialPost: LocalizedBlogPost;
  relatedPosts: LocalizedBlogPost[];
  locale: SiteLocale;
}) {
  const dict = getDictionary(locale);
  const b = dict.blog;
  const [post, setPost] = useState<LocalizedBlogPost>(initialPost);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(`/api/posts?slug=${encodeURIComponent(initialPost.slug)}&locale=${locale}`, {
      cache: "no-store",
    })
      .then(async (res) => {
        if (!res.ok) return null;
        return (await res.json()) as {
          post?: LocalizedBlogPost | null;
          hidden?: boolean;
        };
      })
      .then((payload) => {
        if (!active || !payload) return;
        if (payload.hidden) {
          setHidden(true);
          return;
        }
        if (payload.post?.published) {
          setPost(payload.post);
        }
      })
      .catch(() => {
        // Keep static fallback if API is unavailable.
      });

    return () => {
      active = false;
    };
  }, [initialPost.slug, locale]);

  if (hidden) {
    return (
      <main className="flex min-h-[70svh] flex-col items-center justify-center gap-5 px-6 pt-28 text-center">
        <h1 className="text-2xl font-bold text-wine">{b.notFoundTitle}</h1>
        <Link
          href={localeHref(locale, "/blog")}
          className="rounded-full bg-wine px-6 py-3 text-sm font-bold text-on-wine"
        >
          {b.crumb}
        </Link>
      </main>
    );
  }

  const crumbSep = locale === "ar" ? "‹" : "›";
  const homeLabel = dict.nav.items[0]?.label ?? "Home";

  return (
    <>
      <JsonLd data={articleJsonLd(post, locale)} />

      {/* article hero */}
      <section className="on-dark relative overflow-hidden bg-wine-deep pb-16 pt-36 sm:pt-44">
        <div className="pointer-events-none absolute -top-24 end-[-8%] h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
        <div className="relative mx-auto max-w-3xl px-6">
          <nav className="rise mb-8 flex flex-wrap items-center gap-2 text-xs text-on-wine-faint">
            <Link href={localeHref(locale, "/")} className="hover:text-gold">
              {homeLabel}
            </Link>
            <span className="text-gold/60">{crumbSep}</span>
            <Link href={localeHref(locale, "/blog")} className="hover:text-gold">
              {b.crumb}
            </Link>
            <span className="text-gold/60">{crumbSep}</span>
            <span className="text-gold-soft">{post.category}</span>
          </nav>
          <span className="rise inline-block rounded-full border border-gold/40 px-4 py-1.5 text-[11px] font-semibold text-gold-soft">
            {post.category}
          </span>
          <h1 className="rise rise-1 mt-6 text-balance text-3xl font-bold leading-snug text-on-wine sm:text-4xl sm:leading-tight">
            {post.title}
          </h1>
          <div className="rise rise-2 numeral mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-on-wine-faint">
            <span className="font-semibold text-gold-soft">{post.author}</span>
            <span className="h-1 w-1 rounded-full bg-gold/70" />
            <time dateTime={new Date(post.publishedAt).toISOString()}>
              {formatDate(post.publishedAt, locale)}
            </time>
            <span className="h-1 w-1 rounded-full bg-gold/70" />
            <span>
              {post.readMinutes} {b.minReadSuffix}
            </span>
          </div>
        </div>
      </section>

      {/* cover image */}
      {post.image && (
        <div className="mx-auto mt-8 max-w-4xl px-6">
          <div className="overflow-hidden rounded-3xl border border-ink/10 shadow-[var(--shadow-lg)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.image}
              alt={post.title}
              decoding="async"
              className="h-[280px] w-full object-cover sm:h-[400px]"
            />
          </div>
        </div>
      )}

      {/* body */}
      <article className="mx-auto max-w-3xl px-6 py-16">
        {post.isOriginalArabicOnly && locale !== "ar" && (
          <div className="mb-8 rounded-2xl border border-gold/35 bg-gold/10 p-5 text-sm leading-7 text-ink-soft">
            <p>{b.arabicOnlyBanner}</p>
            <Link
              href={`/blog/${post.slug}`}
              hrefLang="ar"
              className="mt-2 inline-block font-semibold text-gold-deep underline"
            >
              {b.readOriginalArabic} →
            </Link>
          </div>
        )}

        <div
          dir={post.isOriginalArabicOnly ? "rtl" : dict.dir}
          className="prose-law text-[15px]"
        >
          {renderBlogContent(post.content)}
        </div>

        {/* disclaimer */}
        <div className="mt-12 rounded-2xl border border-gold/30 bg-gold/8 p-6 text-[13px] leading-7 text-ink-soft">
          <strong className="text-wine">{b.disclaimerTitle}</strong>{" "}
          {b.disclaimerBody}
        </div>

        {/* author card */}
        <div className="mt-12 flex flex-wrap items-center gap-5 rounded-3xl border border-ink/10 bg-white/80 p-7 shadow-[var(--shadow-card)]">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-wine font-display text-2xl font-bold text-gold">
            {dict.firm.initials}
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-bold text-wine">{dict.firm.lawyerTitle}</p>
            <p className="mt-1 text-xs leading-6 text-ink-soft">
              {b.authorRole}
            </p>
          </div>
          <Link
            href={localeHref(locale, "/booking")}
            className="rounded-full bg-wine px-6 py-3 text-xs font-bold text-on-wine transition-colors hover:bg-wine-soft"
          >
            {b.consultBtn}
          </Link>
        </div>
      </article>

      {/* related */}
      {relatedPosts.length > 0 && (
        <section className="border-t border-ink/8 bg-beige/50 py-16">
          <div className="mx-auto max-w-[1360px] px-[clamp(18px,4.2vw,56px)]">
            <h2 className="mb-8 text-xl font-bold text-wine">
              {b.relatedTitle}
            </h2>
            <div className="grid gap-5 md:grid-cols-3">
              {relatedPosts.map((p) => (
                <Link
                  key={p.slug}
                  href={localeHref(locale, `/blog/${p.slug}`)}
                  className="card-lift group rounded-2xl border border-ink/10 bg-white/80 p-6"
                >
                  <span className="text-[11px] font-semibold text-gold-deep">
                    {p.category}
                  </span>
                  <h3 className="mt-2 font-bold leading-7 text-wine transition-colors group-hover:text-gold-deep">
                    {p.title}
                  </h3>
                  <p className="numeral mt-3 text-[11px] text-ink-faint">
                    {formatDate(p.publishedAt, locale)} · {p.readMinutes}{" "}
                    {b.minReadSuffix}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
