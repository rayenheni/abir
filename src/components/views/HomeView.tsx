import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/content";
import { getDictionary, localeHref, type SiteLocale } from "@/lib/i18n";
import { legalServiceJsonLd } from "@/lib/seo";
import portrait from "@/assets/lawyer-portrait.jpg";
import cabinet from "@/assets/hero-cabinet-soft.jpg";
import JsonLd from "@/components/JsonLd";
import StatCounter from "@/components/StatCounter";
import LatestPosts, { LatestPostsSkeleton } from "@/components/LatestPosts";
import LegalIcon from "@/components/LegalIcon";

const PORTRAIT_SIZES =
  "(min-width: 1024px) 500px, (min-width: 480px) 420px, calc(100vw - 36px)";

export default function HomeView({ locale = "ar" }: { locale?: SiteLocale }) {
  const dict = getDictionary(locale);
  const h = dict.home;
  const arrow = locale === "ar" ? "←" : "→";

  return (
    <>
      <JsonLd data={legalServiceJsonLd(locale)} />

      {/* ================= Hero ================= */}
      <section className="home-hero on-dark relative flex min-h-[92svh] items-center overflow-hidden bg-wine-deep">
        <div
          className="hero-backdrop absolute inset-0"
          style={{ backgroundImage: `url(${cabinet.src})` }}
          aria-hidden="true"
        />
        <div className="hero-veil absolute inset-0" aria-hidden="true" />

        {/* Subtle architectural frame lines */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent"
          aria-hidden="true"
        />

        <div className="relative mx-auto grid w-full max-w-[1360px] items-center gap-12 px-[clamp(18px,4.2vw,56px)] pb-24 pt-32 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 lg:pb-28 lg:pt-36">
          {/* Editorial lead */}
          <div className="relative">
            <div className="rise inline-flex items-center gap-3 rounded-full border border-gold/30 bg-wine-deep/65 px-4 py-1.5 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-gold shadow-[0_0_8px_rgba(201,163,91,0.9)]" />
              <span className="text-[11px] font-semibold tracking-wider text-gold-soft uppercase">
                {h.heroBadge}
              </span>
            </div>

            <h1 className="hero-title mt-7 max-w-3xl text-balance font-display">
              <span className="hero-headline-line block">{h.headlineLine1}</span>
              <span className="hero-headline-line hero-headline-line-second mt-1.5 block">
                {h.headlineLine2}
              </span>
            </h1>

            <p className="hero-description rise rise-2 mt-6 max-w-xl text-[15px] leading-8 lg:text-[17px]">
              {h.introBeforeHighlight}{" "}
              <mark className="hero-copy-highlight">{h.introHighlight}</mark>
            </p>

            <div className="rise rise-3 mt-9 flex flex-wrap items-center gap-4">
              <Link
                href={localeHref(locale, "/booking")}
                className="group inline-flex items-center gap-3 rounded-full bg-gold px-8 py-4 text-sm font-bold text-wine-deep shadow-[0_14px_40px_-14px_rgba(201,163,91,0.75)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-soft"
              >
                <span>{h.ctaPrimary}</span>
                <span
                  aria-hidden="true"
                  className={`transition-transform duration-300 ${
                    locale === "ar"
                      ? "group-hover:-translate-x-1"
                      : "group-hover:translate-x-1"
                  }`}
                >
                  {arrow}
                </span>
              </Link>
              <Link
                href={localeHref(locale, "/services")}
                className="rounded-full border border-gold/35 bg-wine-deep/40 px-8 py-4 text-sm font-semibold text-on-wine backdrop-blur-sm transition-all duration-300 hover:border-gold hover:bg-wine/70 hover:text-gold-soft"
              >
                {h.ctaSecondary}
              </Link>
            </div>

            {/* Refined practice index strip */}
            <div className="rise rise-4 mt-11 max-w-2xl border-t border-gold/20 pt-6">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-soft/85">
                {h.coreDomainsLabel}
              </p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
                {dict.services.areas.slice(0, 5).map((area, idx) => (
                  <Link
                    key={area.id}
                    href={`${localeHref(locale, "/services")}#${area.id}`}
                    className="group inline-flex items-center gap-2 text-xs font-medium text-on-wine/85 transition-colors hover:text-gold-soft"
                  >
                    <span className="numeral text-[10px] text-gold/70">
                      0{idx + 1}
                    </span>
                    <span className="border-b border-transparent transition-colors group-hover:border-gold/60">
                      {area.shortBadge}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Double-matted editorial portrait */}
          <div className="rise rise-2 relative mx-auto w-full max-w-[400px] lg:max-w-[430px]">
            <div className="relative rounded-2xl border border-gold/25 bg-wine-deep/50 p-2.5 shadow-[0_40px_100px_-25px_rgba(0,0,0,0.9)] backdrop-blur-sm">
              <div className="hero-portrait-frame relative overflow-hidden rounded-xl">
                <Image
                  src={portrait}
                  alt={h.portraitTitle}
                  placeholder="blur"
                  preload
                  fetchPriority="high"
                  sizes={PORTRAIT_SIZES}
                  className="aspect-[4/5] w-full object-cover object-top"
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-wine-deep via-wine-deep/75 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                  <div>
                    <p className="font-display text-xl font-semibold leading-snug text-on-wine sm:text-2xl">
                      {h.portraitTitle}
                    </p>
                    <p className="mt-1 text-xs text-gold-soft/90">
                      {h.portraitRole}
                    </p>
                  </div>
                  <div className="shrink-0 rounded-xl border border-gold/35 bg-wine-deep/85 px-3.5 py-2 text-center backdrop-blur-md">
                    <p
                      className="numeral font-display text-2xl font-bold leading-none text-gold"
                      dir="ltr"
                    >
                      {new Date().getFullYear() - SITE.foundedYear}+
                    </p>
                    <p className="mt-1 text-[9px] font-semibold uppercase tracking-wider text-on-wine/80">
                      {locale === "fr"
                        ? "Ans"
                        : locale === "en"
                          ? "Years"
                          : "سنة"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <p className="mt-3 text-center text-[11px] font-medium tracking-wider text-gold-soft/75">
              {h.expSuffix}
            </p>
          </div>
        </div>

        {/* scroll hint */}
        <div className="absolute bottom-6 start-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-on-wine-faint/65 md:flex">
          <span className="text-[10px] uppercase tracking-[0.28em]">
            {h.scrollHint}
          </span>
          <span className="h-8 w-px animate-pulse bg-gradient-to-b from-gold to-transparent" />
        </div>
      </section>

      {/* ================= Priority & Decision (Editorial Split) ================= */}
      <section className="mx-auto max-w-[1360px] px-[clamp(18px,4.2vw,56px)] py-24 sm:py-28">
        <div className="grid items-start gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
          <div className="lg:sticky lg:top-32">
            <p className="section-eyebrow">{h.decisionEyebrow}</p>
            <h2 className="mt-5 text-balance text-3xl font-bold leading-[1.25] text-wine sm:text-4xl lg:text-[2.6rem]">
              {h.decisionTitle}
            </h2>
            <div className="mt-6 border-s-2 border-gold/55 ps-5">
              <p className="text-[15px] leading-8 text-ink-soft">
                {h.decisionBody}
              </p>
            </div>
            <Link
              href={localeHref(locale, "/about")}
              className="link-underline mt-8 inline-flex items-center gap-2.5 text-sm font-semibold text-gold-deep"
            >
              <span>{h.decisionLink}</span>
              <span aria-hidden="true">{arrow}</span>
            </Link>
          </div>

          <div className="divide-y divide-ink/10 border-y border-ink/10">
            {h.decisionSteps.map((s) => (
              <div
                key={s.n}
                className="group flex items-start gap-6 py-7 transition-colors first:pt-6 last:pb-6 hover:bg-beige/35 sm:px-4"
              >
                <span className="numeral font-display text-3xl italic text-gold-deep/70 transition-colors group-hover:text-gold-deep sm:text-4xl">
                  {s.n}
                </span>
                <div>
                  <h3 className="text-lg font-bold text-wine transition-colors group-hover:text-gold-deep">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-ink-soft">
                    {s.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= Stats ================= */}
      <section className="on-dark relative overflow-hidden bg-wine-deep py-20 sm:py-24">
        <div className="pointer-events-none absolute -top-24 start-1/3 h-80 w-80 rounded-full bg-gold/10 blur-3xl" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
        <div className="relative mx-auto max-w-[1360px] px-[clamp(18px,4.2vw,56px)]">
          <div className="mb-14 text-center">
            <p className="section-eyebrow">{h.statsEyebrow}</p>
            <h2 className="mx-auto mt-4 max-w-2xl text-balance text-3xl font-bold leading-[1.3] text-on-wine sm:text-4xl">
              {h.statsTitle}
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4 lg:divide-x lg:divide-gold/15 rtl:lg:divide-x-reverse">
            {h.stats.map((s) => (
              <div key={s.label} className="px-2 text-center lg:px-6">
                <p className="font-display text-5xl font-bold text-gold sm:text-6xl">
                  <StatCounter value={s.value} suffix={s.suffix} locale={locale} />
                </p>
                <h3 className="mt-4 text-base font-bold text-on-wine">
                  {s.label}
                </h3>
                <p className="mx-auto mt-2 max-w-[230px] text-xs leading-6 text-on-wine-faint">
                  {s.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= Practice areas ================= */}
      <section className="mx-auto max-w-[1360px] px-[clamp(18px,4.2vw,56px)] py-24 sm:py-28">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="section-eyebrow">{h.servicesEyebrow}</p>
            <h2 className="mt-4 text-balance text-3xl font-bold leading-[1.3] text-wine sm:text-4xl">
              {h.servicesTitle}
            </h2>
          </div>
          <Link
            href={localeHref(locale, "/services")}
            className="link-underline inline-flex items-center gap-2 text-sm font-semibold text-gold-deep"
          >
            <span>{h.servicesAllLink}</span>
            <span aria-hidden="true">{arrow}</span>
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {dict.services.areas.slice(0, 4).map((area, idx) => (
            <Link
              key={area.id}
              href={`${localeHref(locale, "/services")}#${area.id}`}
              className="practice-card card-lift group flex flex-col rounded-2xl border border-ink/10 bg-white/85 p-7 shadow-[var(--shadow-card)]"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-wine text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-wine-deep">
                  <LegalIcon name={area.icon} className="h-5 w-5" />
                </span>
                <span className="numeral font-display text-xl italic text-gold-deep/55 transition-colors group-hover:text-gold-deep">
                  0{idx + 1}
                </span>
              </div>
              <span className="mt-5 inline-block self-start rounded-full border border-gold/30 bg-gold/10 px-3 py-0.5 text-[11px] font-semibold text-gold-deep">
                {area.shortBadge}
              </span>
              <h3 className="mt-3 text-lg font-bold leading-snug text-wine transition-colors group-hover:text-gold-deep">
                {area.title}
              </h3>
              <p className="mt-2 line-clamp-3 text-[13px] leading-7 text-ink-soft">
                {area.text}
              </p>
              <div className="mt-auto border-t border-ink/8 pt-4">
                <span className="inline-flex items-center gap-2.5 text-xs font-semibold text-gold-deep">
                  {h.learnMore}{" "}
                  <span className="practice-arrow" aria-hidden="true">
                    {arrow}
                  </span>
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Full 10-domain index strip */}
        <div className="mt-8 rounded-2xl border border-ink/10 bg-beige/55 p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2.5">
              {dict.services.areas.slice(4).map((area) => (
                <Link
                  key={area.id}
                  href={`${localeHref(locale, "/services")}#${area.id}`}
                  className="rounded-full border border-ink/12 bg-white/85 px-3.5 py-1.5 text-xs font-medium text-ink-soft transition-all hover:border-gold hover:bg-gold/15 hover:text-wine"
                >
                  {area.shortBadge}
                </Link>
              ))}
            </div>
            <Link
              href={localeHref(locale, "/services")}
              className="shrink-0 text-xs font-bold text-wine transition-colors hover:text-gold-deep"
            >
              {h.servicesAllLink} {arrow}
            </Link>
          </div>
        </div>
      </section>

      {/* ================= Why us ================= */}
      <section className="border-t border-ink/8 bg-beige/45 py-24 sm:py-28">
        <div className="mx-auto max-w-[1360px] px-[clamp(18px,4.2vw,56px)]">
          <div className="mb-14 max-w-2xl">
            <p className="section-eyebrow">{h.whyEyebrow}</p>
            <h2 className="mt-4 text-balance text-3xl font-bold leading-[1.3] text-wine sm:text-4xl">
              {h.whyTitle}
            </h2>
            <p className="mt-5 text-[15px] leading-8 text-ink-soft">
              {h.whySubtitle}
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {h.whyItems.map((w) => (
              <div
                key={w.n}
                className="card-lift group relative overflow-hidden rounded-2xl border border-ink/10 bg-white/85 p-7 shadow-[var(--shadow-card)]"
              >
                <span
                  aria-hidden="true"
                  data-n={w.n}
                  className="numeral font-display text-4xl italic text-gold/40 transition-colors duration-300 before:content-[attr(data-n)] group-hover:text-gold-deep"
                />
                <h3 className="mt-5 text-lg font-bold text-wine">{w.title}</h3>
                <p className="mt-3 text-[13px] leading-7 text-ink-soft">
                  {w.text}
                </p>
                <div className="gold-rule mt-6" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= Method ================= */}
      <section className="border-y border-ink/8 bg-cream py-24 sm:py-28">
        <div className="mx-auto max-w-[1360px] px-[clamp(18px,4.2vw,56px)]">
          <div className="mb-16 max-w-2xl">
            <p className="section-eyebrow">{h.methodEyebrow}</p>
            <h2 className="mt-4 text-balance text-3xl font-bold leading-[1.3] text-wine sm:text-4xl">
              {h.methodTitle}
            </h2>
          </div>
          <div className="relative">
            {/* Desktop connecting hairline */}
            <div
              className="pointer-events-none absolute inset-x-6 top-6 hidden h-px bg-gradient-to-r from-gold/15 via-gold/50 to-gold/15 lg:block"
              aria-hidden="true"
            />
            <ol className="relative grid gap-10 lg:grid-cols-5 lg:gap-6">
              {h.methodItems.map((m) => (
                <li key={m.n} className="group relative ps-14 lg:ps-0 lg:pt-16">
                  <span className="numeral absolute start-0 top-0 flex h-12 w-12 items-center justify-center rounded-full border border-gold/55 bg-cream text-sm font-bold text-gold-deep shadow-sm transition-all duration-300 group-hover:bg-gold group-hover:text-wine-deep">
                    {m.n}
                  </span>
                  <h3 className="text-lg font-bold text-wine">{m.title}</h3>
                  <p className="mt-2 text-[13px] leading-7 text-ink-soft">
                    {m.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ================= Blog preview ================= */}
      <section className="bg-beige/45 py-24 sm:py-28">
        <div className="mx-auto max-w-[1360px] px-[clamp(18px,4.2vw,56px)]">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="section-eyebrow">{h.blogEyebrow}</p>
              <h2 className="mt-4 text-balance text-3xl font-bold leading-[1.3] text-wine sm:text-4xl">
                {h.blogTitle}
              </h2>
              <p className="mt-3 text-sm leading-7 text-ink-soft">
                {h.blogSubtitle}
              </p>
            </div>
            <Link
              href={localeHref(locale, "/blog")}
              className="link-underline inline-flex items-center gap-2 text-sm font-semibold text-gold-deep"
            >
              <span>{h.blogAllLink}</span>
              <span aria-hidden="true">{arrow}</span>
            </Link>
          </div>

          <Suspense fallback={<LatestPostsSkeleton />}>
            <LatestPosts locale={locale} />
          </Suspense>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="on-dark relative overflow-hidden bg-wine-deep py-24 sm:py-28">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -bottom-32 end-1/4 h-96 w-96 rounded-full bg-gold/12 blur-3xl" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/45 to-transparent" />
        </div>
        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <p className="section-eyebrow">{h.ctaEyebrow}</p>
          <h2 className="mt-5 text-balance text-3xl font-bold leading-[1.3] text-on-wine sm:text-4xl lg:text-[2.6rem]">
            {h.ctaTitle}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[15px] leading-8 text-on-wine-faint">
            {h.ctaBody}
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href={localeHref(locale, "/booking")}
              className="rounded-full bg-gold px-8 py-4 text-sm font-bold text-wine-deep shadow-[0_14px_44px_-12px_rgba(201,163,91,0.85)] transition-all hover:-translate-y-0.5 hover:bg-gold-soft"
            >
              {h.ctaBookNow}
            </Link>
            <a
              href={SITE.phoneHref}
              dir="ltr"
              className="numeral rounded-full border border-on-wine/25 px-8 py-4 text-sm font-semibold text-on-wine transition-all hover:border-gold hover:text-gold"
            >
              {SITE.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
