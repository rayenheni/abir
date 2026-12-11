import Link from "next/link";
import type { LocalizedBlogPost } from "@/lib/articles";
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

export default function BlogCard({
  post,
  featured = false,
  locale = "ar",
}: {
  post: LocalizedBlogPost;
  featured?: boolean;
  locale?: SiteLocale;
}) {
  const dict = getDictionary(locale);
  const arrow = locale === "ar" ? "←" : "→";

  return (
    <article
      className={`card-lift group overflow-hidden rounded-2xl border border-ink/10 bg-white/75 ${
        featured ? "lg:col-span-2 lg:row-span-2" : ""
      }`}
    >
      <Link
        href={localeHref(locale, `/blog/${post.slug}`)}
        className="flex h-full flex-col"
      >
        <div
          className={`relative overflow-hidden ${
            featured ? "h-64 lg:h-[380px]" : "h-48"
          }`}
        >
          {post.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={post.image}
              alt={post.title}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <div className="h-full w-full bg-gradient-to-br from-wine to-wine-soft" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-wine-deep/75 via-transparent to-transparent" />
          <span className="absolute bottom-4 start-4 rounded-full bg-wine-deep/85 px-3.5 py-1.5 text-[11px] font-semibold text-gold-soft backdrop-blur-sm">
            {post.category}
          </span>
        </div>

        <div className={`flex flex-1 flex-col p-6 ${featured ? "lg:p-8" : ""}`}>
          <div className="numeral mb-3 flex flex-wrap items-center gap-2.5 text-[11px] text-ink-faint">
            <time dateTime={new Date(post.publishedAt).toISOString()}>
              {formatDate(post.publishedAt, locale)}
            </time>
            <span className="h-1 w-1 rounded-full bg-gold" />
            <span>
              {post.readMinutes} {dict.blog.minReadSuffix}
            </span>
          </div>

          <h3
            className={`font-bold leading-snug text-wine transition-colors group-hover:text-gold-deep ${
              featured ? "text-xl lg:text-2xl" : "text-lg"
            }`}
          >
            {post.title}
          </h3>

          <p
            className={`mt-3 text-sm leading-7 text-ink-soft ${
              featured ? "line-clamp-4" : "line-clamp-3"
            }`}
          >
            {post.excerpt}
          </p>

          <div className="mt-auto flex items-center justify-between pt-5">
            <span className="text-[11px] font-medium text-ink-faint">
              {post.author}
            </span>
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-gold-deep">
              {dict.blog.readArticle}
              <span
                className={`transition-transform duration-300 ${
                  locale === "ar"
                    ? "group-hover:-translate-x-1"
                    : "group-hover:translate-x-1"
                }`}
              >
                {arrow}
              </span>
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
