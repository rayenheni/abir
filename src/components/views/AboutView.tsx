import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { getDictionary, localeHref, type SiteLocale } from "@/lib/i18n";
import portrait from "@/assets/lawyer-portrait.jpg";

export default function AboutView({ locale = "ar" }: { locale?: SiteLocale }) {
  const dict = getDictionary(locale);
  const a = dict.about;

  return (
    <>
      <PageHero
        locale={locale}
        crumb={a.crumb}
        eyebrow={a.eyebrow}
        title={a.heroTitle}
        description={a.heroDesc}
      />

      <section className="mx-auto max-w-[1360px] px-[clamp(18px,4.2vw,56px)] py-24">
        <div className="grid items-start gap-14 lg:grid-cols-[1fr_1.15fr]">
          {/* image */}
          <div className="relative">
            <div className="overflow-hidden rounded-3xl border border-ink/10 shadow-[var(--shadow-lg)]">
              <Image
                src={portrait}
                alt={a.portraitAlt}
                placeholder="blur"
                preload
                fetchPriority="high"
                sizes="(min-width: 1024px) 560px, calc(100vw - 36px)"
                className="h-[420px] w-full object-cover object-top lg:h-[560px]"
              />
            </div>
            <div className="glass-panel absolute -bottom-8 start-6 hidden max-w-xs rounded-2xl p-6 sm:block">
              <p className="numeral font-display text-3xl font-bold text-gold-deep">
                +16
              </p>
              <p className="mt-1 text-sm font-semibold text-wine">
                {a.expCardTitle}
              </p>
              <p className="mt-1 text-xs leading-6 text-ink-soft">
                {a.expCardDesc}
              </p>
            </div>
          </div>

          {/* bio */}
          <div>
            <p className="section-eyebrow">{a.founderEyebrow}</p>
            <h2 className="mt-4 text-balance text-3xl font-bold leading-[1.35] text-wine sm:text-4xl">
              {a.founderTitle}
            </h2>
            <div className="mt-7 space-y-5 text-[15px] leading-8 text-ink-soft">
              {a.bioParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-9 grid gap-3 sm:grid-cols-2">
              {a.credentials.map((c) => (
                <div
                  key={c}
                  className="flex items-center gap-3 rounded-xl border border-ink/10 bg-white/75 px-4 py-3.5 text-[13px] font-medium text-ink-soft"
                >
                  <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-gold/15 text-[11px] text-gold-deep">
                    ✓
                  </span>
                  {c}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* commitments split section */}
      <section className="border-y border-ink/8 bg-beige/55 py-20">
        <div className="mx-auto grid max-w-[1360px] gap-12 px-[clamp(18px,4.2vw,56px)] lg:grid-cols-[0.95fr_1.25fr]">
          <div>
            <p className="section-eyebrow">{a.commitEyebrow}</p>
            <h2 className="mt-4 text-2xl font-bold leading-[1.4] text-wine sm:text-3xl">
              {a.commitTitle}
            </h2>
            <p className="mt-4 font-display text-xl italic text-gold-deep">
              {locale === "en"
                ? `“${dict.firm.slogan}”`
                : `« ${dict.firm.slogan} »`}
            </p>
          </div>
          <ul className="space-y-4">
            {a.commitments.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-4 rounded-2xl border border-ink/10 bg-white/80 p-5"
              >
                <span className="numeral font-display text-xl italic text-gold-deep">
                  0{idx + 1}
                </span>
                <p className="text-sm leading-7 text-ink-soft">{item}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* pillars */}
      <section className="mx-auto max-w-[1360px] px-[clamp(18px,4.2vw,56px)] py-20">
        <div className="mb-12 max-w-xl">
          <p className="section-eyebrow">{a.pillarsEyebrow}</p>
          <h2 className="mt-4 text-2xl font-bold leading-[1.4] text-wine sm:text-3xl">
            {a.pillarsTitle}
          </h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {a.pillars.map((p, i) => (
            <div
              key={p.title}
              className="card-lift rounded-2xl border border-ink/10 bg-white/75 p-6"
            >
              <span className="numeral font-display text-xl italic text-gold-deep">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-bold text-wine">{p.title}</h3>
              <p className="mt-2 text-[13px] leading-7 text-ink-soft">
                {p.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* timeline */}
      <section className="border-t border-ink/8 bg-beige/40 py-24">
        <div className="mx-auto max-w-[1360px] px-[clamp(18px,4.2vw,56px)]">
          <div className="mb-14 max-w-xl">
            <p className="section-eyebrow">{a.timelineEyebrow}</p>
            <h2 className="mt-4 text-3xl font-bold leading-[1.35] text-wine">
              {a.timelineTitle}
            </h2>
          </div>
          <div className="relative grid gap-10 lg:grid-cols-4 lg:gap-6">
            {a.timeline.map((t) => (
              <div
                key={t.year}
                className="group relative ps-16 lg:ps-0 lg:pt-16"
              >
                <span className="numeral absolute start-0 top-0 flex h-12 w-14 items-center justify-center rounded-full border border-gold/50 bg-cream text-xs font-bold text-gold-deep transition-all group-hover:bg-gold group-hover:text-wine-deep">
                  {t.year}
                </span>
                <h3 className="text-lg font-bold text-wine">{t.title}</h3>
                <p className="mt-2 text-[13px] leading-7 text-ink-soft">
                  {t.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* quote + cta */}
      <section className="on-dark bg-wine py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <p className="font-display text-3xl italic leading-relaxed text-gold-soft sm:text-4xl">
            {a.quoteText}
          </p>
          <p className="mt-6 text-sm font-semibold text-on-wine">
            {a.quoteAuthor}
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href={localeHref(locale, "/booking")}
              className="rounded-full bg-gold px-8 py-4 text-sm font-bold text-wine-deep transition-all hover:bg-gold-soft"
            >
              {a.quoteBook}
            </Link>
            <Link
              href={localeHref(locale, "/services")}
              className="rounded-full border border-on-wine/25 px-8 py-4 text-sm font-semibold text-on-wine transition-all hover:border-gold hover:text-gold"
            >
              {a.quoteServices}
            </Link>
          </div>
        </div>
      </section>

      {/* why us compact */}
      <section className="mx-auto max-w-[1360px] px-[clamp(18px,4.2vw,56px)] py-20">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {dict.home.whyItems.map((w) => (
            <div
              key={w.n}
              className="rounded-2xl border border-ink/10 bg-white/75 p-6"
            >
              <span
                aria-hidden="true"
                data-n={w.n}
                className="numeral font-display text-2xl italic text-gold/45 before:content-[attr(data-n)]"
              />
              <h3 className="mt-3 font-bold text-wine">{w.title}</h3>
              <p className="mt-2 text-[13px] leading-7 text-ink-soft">
                {w.text}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
