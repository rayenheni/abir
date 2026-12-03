import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { PRACTICE_AREAS, SITE } from "@/lib/content";
import { legalServiceJsonLd } from "@/lib/seo";
import { BTN_GOLD, WRAP } from "@/lib/ui";
import portrait from "@/assets/lawyer-portrait.jpg";
import cabinet from "@/assets/hero-cabinet.jpg";
import JsonLd from "@/components/JsonLd";
import Arrow from "@/components/Arrow";
import LatestPosts, { LatestPostsSkeleton } from "@/components/LatestPosts";

// The blog preview reads the database on every request.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const PORTRAIT_SIZES =
  "(min-width: 1024px) 440px, (min-width: 480px) 420px, calc(100vw - 36px)";

// Sections below the hero: a short label on one side, the content on the other.
const SPLIT = "grid gap-6 lg:grid-cols-[0.5fr_1.5fr] lg:gap-16";
const LABEL = "text-sm font-bold text-gold-deep";

export default function HomePage() {
  return (
    <>
      <JsonLd data={legalServiceJsonLd()} />

      {/* ================= Hero ================= */}
      <section className="on-dark relative flex min-h-[90svh] items-center overflow-hidden bg-wine-deep">
        {/* Office photo behind the copy; the veil keeps the text readable. It is
            decorative and low priority, so the portrait (the LCP image) and the
            fonts are fetched first. To use a real photo of the office, replace
            src/assets/hero-cabinet.jpg: keep it dark, with the detail on the
            right (the copy sits there), and re-check the text contrast. */}
        <Image
          src={cabinet}
          alt=""
          fill
          loading="eager"
          fetchPriority="low"
          sizes="100vw"
          className="hero-backdrop object-cover"
        />
        <div className="hero-veil absolute inset-0" aria-hidden="true" />

        <div className="relative mx-auto grid w-full max-w-[1360px] items-center gap-12 px-[clamp(18px,4.2vw,56px)] pb-20 pt-32 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20 lg:pt-36">
          {/* On phones the first screen is just the headline over the photo and the
              portrait follows. Keeping the portrait out of that first screen also
              means the (text) headline is what the browser times as the main
              content, instead of an image that has to wait for the fonts and
              scripts on a slow connection. */}
          <div className="max-sm:flex max-sm:min-h-[calc(100svh-8rem)] max-sm:flex-col max-sm:justify-center">
            <h1 className="rise max-w-3xl text-balance text-4xl font-bold leading-[1.35] text-on-wine sm:text-5xl lg:text-[3.6rem] lg:leading-[1.28]">
              {SITE.slogan}.
            </h1>
            <p className="rise rise-1 mt-6 max-w-xl text-lg leading-9 text-on-wine/90">
              محامية ومستشارة قانونية، تتولى منذ عام 2010 القضايا المدنية
              والتجارية والجزائية، وتحرير العقود وتأسيس الشركات.
            </p>
            <div className="rise rise-2 mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link href="/booking" className={BTN_GOLD}>
                احجز موعد استشارة
              </Link>
              <a
                href={SITE.phoneHref}
                dir="ltr"
                className="numeral text-sm font-semibold text-on-wine transition-colors hover:text-gold"
              >
                {SITE.phone}
              </a>
            </div>
          </div>

          <figure className="rise rise-1 mx-auto w-full max-w-[420px] lg:max-w-[440px]">
            <Image
              src={portrait}
              alt={SITE.lawyerTitleAr}
              placeholder="blur"
              preload
              fetchPriority="high"
              sizes={PORTRAIT_SIZES}
              className="aspect-[4/5] w-full rounded-sm object-cover object-top ring-1 ring-gold/30"
            />
            <figcaption className="mt-4">
              <span className="block text-base font-bold text-on-wine">
                {SITE.lawyerTitleAr}
              </span>
              <span className="mt-1 block text-xs text-gold-soft">
                محامية ومستشارة قانونية · مؤسِّسة المكتب
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ================= About ================= */}
      <section className={`${WRAP} py-24 sm:py-32`}>
        <div className={SPLIT}>
          <h2 className={LABEL}>عن المكتب</h2>
          <div>
            <p className="text-2xl font-medium leading-[2] text-wine sm:text-[1.7rem] sm:leading-[2.05]">
              منذ عام 2010 تتولى الأستاذة {SITE.nameAr} قضايا الأفراد
              والشركات، من النزاعات المدنية والتجارية إلى القضايا الجزائية
              وتحرير العقود. تشرف بنفسها على كل ملف، وتصارح موكلها بحقيقة
              مركزه القانوني قبل أي خطوة.
            </p>
            <Link
              href="/about"
              className="link-underline mt-8 inline-block text-sm font-semibold text-gold-deep"
            >
              المزيد عن الأستاذة {SITE.nameAr} <Arrow />
            </Link>
          </div>
        </div>
      </section>

      {/* ================= Practice areas ================= */}
      <section className="border-y border-ink/10 bg-beige/50 py-24 sm:py-32">
        <div className={WRAP}>
          <div className={SPLIT}>
            <h2 className={LABEL}>مجالات الممارسة</h2>
            <ul className="grid border-b border-ink/15 sm:grid-cols-2">
              {PRACTICE_AREAS.map((area) => (
                <li
                  key={area.id}
                  className="border-t border-ink/15 sm:odd:pe-8 sm:even:ps-8"
                >
                  <Link
                    href={`/services#${area.id}`}
                    className="group flex items-center justify-between gap-4 py-5 text-lg font-semibold leading-8 text-wine transition-colors hover:text-gold-deep"
                  >
                    {area.title}
                    <Arrow className="shrink-0 text-gold-deep transition-transform duration-300 group-hover:-translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ================= Latest articles ================= */}
      <section className={`${WRAP} py-24 sm:py-32`}>
        <div className={SPLIT}>
          <h2 className={LABEL}>المعرفة القانونية</h2>
          <div>
            <Suspense fallback={<LatestPostsSkeleton />}>
              <LatestPosts />
            </Suspense>
            <Link
              href="/blog"
              className="link-underline mt-8 inline-block text-sm font-semibold text-gold-deep"
            >
              جميع المقالات <Arrow />
            </Link>
          </div>
        </div>
      </section>

      {/* ================= Contact ================= */}
      <section className="on-dark bg-wine-deep py-20 sm:py-24">
        <div
          className={`${WRAP} flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center`}
        >
          <h2 className="text-3xl font-bold leading-snug text-on-wine sm:text-4xl">
            هل لديك مسألة قانونية؟
          </h2>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link href="/booking" className={BTN_GOLD}>
              احجز موعدًا
            </Link>
            <a
              href={SITE.phoneHref}
              dir="ltr"
              className="numeral text-sm font-semibold text-on-wine transition-colors hover:text-gold"
            >
              {SITE.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
