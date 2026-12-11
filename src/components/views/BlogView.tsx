import Link from "next/link";
import PageHero from "@/components/PageHero";
import BlogList from "@/components/BlogList";
import { getPublishedArticles } from "@/lib/articles";
import { getDictionary, localeHref, type SiteLocale } from "@/lib/i18n";

export default async function BlogView({
  locale = "ar",
}: {
  locale?: SiteLocale;
}) {
  const dict = getDictionary(locale);
  const b = dict.blog;
  const posts = await getPublishedArticles(locale);

  return (
    <>
      <PageHero
        locale={locale}
        crumb={b.crumb}
        eyebrow={b.eyebrow}
        title={b.heroTitle}
        description={b.heroDesc}
      />

      <section className="mx-auto max-w-[1360px] px-[clamp(18px,4.2vw,56px)] py-20">
        <BlogList posts={posts} locale={locale} />
      </section>

      {/* CTA */}
      <section className="border-t border-ink/8 bg-beige/55 py-16">
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-6 px-[clamp(18px,4.2vw,56px)]">
          <div>
            <h2 className="text-xl font-bold text-wine">{b.ctaTitle}</h2>
            <p className="mt-2 text-sm text-ink-soft">{b.ctaDesc}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href={localeHref(locale, "/booking")}
              className="rounded-full bg-gold px-7 py-3.5 text-sm font-bold text-wine-deep transition-all hover:bg-gold-soft"
            >
              {b.ctaBook}
            </Link>
            <Link
              href={localeHref(locale, "/contact")}
              className="rounded-full bg-wine px-7 py-3.5 text-sm font-bold text-on-wine transition-all hover:bg-wine-soft"
            >
              {b.ctaContact}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
