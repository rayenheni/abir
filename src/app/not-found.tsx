import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getDictionary, localeHref, normalizeLocale } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const locale = normalizeLocale((await headers()).get("x-site-locale"));
  const dict = getDictionary(locale);
  return { title: dict.notFound.metaTitle };
}

export default async function NotFound() {
  const locale = normalizeLocale((await headers()).get("x-site-locale"));
  const dict = getDictionary(locale);
  const nf = dict.notFound;

  return (
    <>
      <Header locale={locale} />
      <main
        id="main"
        className="on-dark flex min-h-[80svh] flex-col items-center justify-center bg-wine-deep px-6 pb-20 pt-40 text-center"
      >
        <p
          className="font-display text-7xl italic text-gold/80"
          aria-hidden="true"
        >
          404
        </p>
        <h1 className="mt-6 text-2xl font-bold text-on-wine sm:text-3xl">
          {nf.heading}
        </h1>
        <p className="mt-4 max-w-md text-sm leading-8 text-on-wine-faint">
          {nf.description}
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Link
            href={localeHref(locale, "/")}
            className="rounded-full bg-gold px-7 py-3.5 text-sm font-bold text-wine-deep transition-colors hover:bg-gold-soft"
          >
            {nf.homeBtn}
          </Link>
          <Link
            href={localeHref(locale, "/blog")}
            className="rounded-full border border-on-wine/25 px-7 py-3.5 text-sm font-semibold text-on-wine transition-colors hover:border-gold hover:text-gold"
          >
            {nf.blogBtn}
          </Link>
        </div>
      </main>
      <Footer locale={locale} />
    </>
  );
}
