"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { CURATED_ARTICLES } from "@/lib/curated-articles";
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

function getCuratedPost(slug: string, locale: SiteLocale): LocalizedBlogPost | null {
  const article = CURATED_ARTICLES.find((item) => item.slug === slug);
  if (!article) return null;
  const translation = article[locale];
  return {
    id: article.id,
    slug: article.slug,
    title: translation.title,
    excerpt: translation.excerpt,
    category: translation.category,
    author: translation.author,
    readMinutes: translation.readMinutes,
    published: true,
    image: article.image,
    content: translation.content,
    publishedAt: article.publishedAt,
    isCurated: true,
  };
}

export default function BlogPostReader({
  locale = "ar",
}: {
  locale?: SiteLocale;
}) {
  const dict = getDictionary(locale);
  const blog = dict.blog;
  const [post, setPost] = useState<LocalizedBlogPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let active = true;

    const loadPost = async (): Promise<LocalizedBlogPost | null> => {
      const slug = new URL(window.location.href).searchParams.get("slug")?.trim();
      if (!slug) return null;

      try {
        const response = await fetch(
          `/api/posts?slug=${encodeURIComponent(slug)}&locale=${locale}`,
          { cache: "no-store" }
        );
        if (response.ok) {
          const payload = (await response.json()) as {
            post?: LocalizedBlogPost | null;
            hidden?: boolean;
          };
          if (payload.hidden) return null;
          if (payload.post?.published) return payload.post;
        }
      } catch {
        // Fallback to curated article if API is unreachable
      }

      return getCuratedPost(slug, locale);
    };

    void loadPost().then((data) => {
      if (!active) return;
      if (data) setPost(data);
      else setNotFound(true);
      setLoading(false);
    });

    return () => {
      active = false;
    };
  }, [locale]);

  if (loading) {
    return (
      <main className="flex min-h-[70svh] items-center justify-center px-6 pt-28 text-sm text-ink-faint">
        {locale === "fr" ? "Chargement de l’article…" : "Loading article…"}
      </main>
    );
  }

  if (notFound || !post) {
    return (
      <main className="flex min-h-[70svh] flex-col items-center justify-center gap-5 px-6 pt-28 text-center">
        <h1 className="text-2xl font-bold text-wine">{blog.notFoundTitle}</h1>
        <Link
          href={localeHref(locale, "/blog")}
          className="rounded-full bg-wine px-6 py-3 text-sm font-bold text-on-wine"
        >
          {blog.crumb}
        </Link>
      </main>
    );
  }

  const crumbSep = locale === "ar" ? "‹" : "›";
  return (
    <>
      <JsonLd data={articleJsonLd(post, locale)} />
      <section className="on-dark relative overflow-hidden bg-wine-deep pb-16 pt-36 sm:pt-44">
        <div className="pointer-events-none absolute -top-24 end-[-8%] h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
        <div className="relative mx-auto max-w-3xl px-6">
          <nav className="mb-8 flex flex-wrap items-center gap-2 text-xs text-on-wine-faint">
            <Link href={localeHref(locale, "/")} className="hover:text-gold">
              {dict.nav.items[0]?.label ?? "Home"}
            </Link>
            <span className="text-gold/60">{crumbSep}</span>
            <Link href={localeHref(locale, "/blog")} className="hover:text-gold">
              {blog.crumb}
            </Link>
            <span className="text-gold/60">{crumbSep}</span>
            <span className="text-gold-soft">{post.category}</span>
          </nav>
          <span className="inline-block rounded-full border border-gold/40 px-4 py-1.5 text-[11px] font-semibold text-gold-soft">
            {post.category}
          </span>
          <h1 className="mt-6 text-balance text-3xl font-bold leading-snug text-on-wine sm:text-4xl sm:leading-tight">
            {post.title}
          </h1>
          <div className="numeral mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-on-wine-faint">
            <span className="font-semibold text-gold-soft">{post.author}</span>
            <span className="h-1 w-1 rounded-full bg-gold/70" />
            <time dateTime={new Date(post.publishedAt).toISOString()}>
              {formatDate(post.publishedAt, locale)}
            </time>
            <span className="h-1 w-1 rounded-full bg-gold/70" />
            <span>
              {post.readMinutes} {blog.minReadSuffix}
            </span>
          </div>
        </div>
      </section>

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

      <article className="mx-auto max-w-3xl px-6 py-16">
        {post.isOriginalArabicOnly && locale !== "ar" && (
          <div className="mb-8 rounded-2xl border border-gold/35 bg-gold/10 p-5 text-sm leading-7 text-ink-soft">
            <p>{blog.arabicOnlyBanner}</p>
            <Link
              href={
                post.isCurated
                  ? `/blog/${post.slug}`
                  : `/blog/read?slug=${encodeURIComponent(post.slug)}`
              }
              hrefLang="ar"
              className="mt-2 inline-block font-semibold text-gold-deep underline"
            >
              {blog.readOriginalArabic} →
            </Link>
          </div>
        )}
        <div
          dir={post.isOriginalArabicOnly ? "rtl" : dict.dir}
          className="prose-law text-[15px]"
        >
          {renderBlogContent(post.content)}
        </div>
        <div className="mt-12 rounded-2xl border border-gold/30 bg-gold/8 p-6 text-[13px] leading-7 text-ink-soft">
          <strong className="text-wine">{blog.disclaimerTitle}</strong>{" "}
          {blog.disclaimerBody}
        </div>
        <div className="mt-10">
          <Link
            href={localeHref(locale, "/booking")}
            className="rounded-full bg-wine px-6 py-3 text-xs font-bold text-on-wine transition-colors hover:bg-wine-soft"
          >
            {blog.consultBtn}
          </Link>
        </div>
      </article>
    </>
  );
}
