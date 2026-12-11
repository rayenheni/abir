import Link from "next/link";
import PageHero from "@/components/PageHero";
import LegalIcon from "@/components/LegalIcon";
import { getDictionary, localeHref, type SiteLocale } from "@/lib/i18n";

export default function ServicesView({
  locale = "ar",
}: {
  locale?: SiteLocale;
}) {
  const dict = getDictionary(locale);
  const s = dict.services;
  const arrow = locale === "ar" ? "←" : "→";

  return (
    <>
      <PageHero
        locale={locale}
        crumb={s.crumb}
        eyebrow={s.eyebrow}
        title={s.heroTitle}
        description={s.heroDesc}
      />

      {/* quick jump strip */}
      <section className="sticky top-[73px] z-30 border-b border-ink/10 bg-cream/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1360px] items-center gap-3 overflow-x-auto px-[clamp(18px,4.2vw,56px)] py-3.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:flex-wrap lg:overflow-visible">
          <span className="shrink-0 text-xs font-bold text-wine">
            {s.jumpLabel}
          </span>
          <div className="flex items-center gap-2 lg:flex-wrap">
            {s.areas.map((a) => (
              <a
                key={a.id}
                href={`#${a.id}`}
                className="shrink-0 rounded-full border border-ink/15 bg-white/85 px-3.5 py-1.5 text-xs font-semibold text-ink-soft transition-all hover:border-gold hover:bg-gold hover:text-wine-deep"
              >
                {a.shortBadge}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* areas */}
      <section className="mx-auto max-w-[1360px] px-[clamp(18px,4.2vw,56px)] py-20">
        <div className="space-y-7">
          {s.areas.map((area, i) => {
            const reverseDesktop = i % 2 === 1;
            return (
              <article
                key={area.id}
                id={area.id}
                className="scroll-mt-36 overflow-hidden rounded-3xl border border-ink/10 bg-white/75 shadow-[var(--shadow-card)] transition-colors duration-500 hover:border-gold/55"
              >
                <div
                  className={`grid lg:grid-cols-[1.5fr_1fr] ${
                    reverseDesktop ? "lg:[grid-template-columns:1fr_1.5fr]" : ""
                  }`}
                >
                  {/* main */}
                  <div
                    className={`p-8 sm:p-10 ${
                      reverseDesktop ? "lg:order-2" : ""
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-wine text-gold shadow-inner">
                          <LegalIcon name={area.icon} className="h-6 w-6" />
                        </span>
                        <div>
                          <span className="numeral text-xs font-semibold text-gold-deep">
                            {s.areaLabelPrefix} {String(i + 1).padStart(2, "0")}{" "}
                            · {area.shortBadge}
                          </span>
                          <h2 className="mt-0.5 text-2xl font-bold text-wine">
                            {area.title}
                          </h2>
                        </div>
                      </div>
                    </div>

                    <p className="mt-5 text-sm font-semibold text-gold-deep">
                      {area.tagline}
                    </p>
                    <p className="mt-3 max-w-2xl text-[15px] leading-8 text-ink-soft">
                      {area.text}
                    </p>

                    <div className="mt-7 flex flex-wrap items-center gap-5">
                      <Link
                        href={localeHref(locale, "/booking")}
                        className="rounded-full bg-wine px-6 py-2.5 text-xs font-bold text-on-wine transition-colors hover:bg-wine-soft"
                      >
                        {s.bookAreaCta}
                      </Link>
                      <Link
                        href={localeHref(locale, "/contact")}
                        className="link-underline inline-flex items-center gap-2 text-sm font-semibold text-gold-deep"
                      >
                        {s.discussMatterCta} <span>{arrow}</span>
                      </Link>
                    </div>
                  </div>

                  {/* tags panel */}
                  <div
                    className={`on-dark relative flex flex-col justify-center gap-3.5 bg-wine p-8 sm:p-10 ${
                      reverseDesktop ? "lg:order-1" : ""
                    }`}
                  >
                    <div className="pointer-events-none absolute -top-16 end-0 h-48 w-48 rounded-full bg-gold/10 blur-2xl" />
                    <p className="text-xs font-semibold tracking-wide text-gold">
                      {s.scopeLabel}
                    </p>
                    <div className="flex flex-wrap gap-2.5">
                      {area.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-on-wine/20 bg-on-wine/5 px-4 py-2 text-xs font-medium text-on-wine/90"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* method */}
      <section className="border-t border-ink/8 bg-beige/50 py-24">
        <div className="mx-auto max-w-[1360px] px-[clamp(18px,4.2vw,56px)]">
          <div className="mb-14 max-w-xl">
            <p className="section-eyebrow">{s.methodEyebrow}</p>
            <h2 className="mt-4 text-3xl font-bold leading-[1.35] text-wine">
              {s.methodTitle}
            </h2>
            <p className="mt-4 text-sm leading-7 text-ink-soft">
              {s.methodNote}
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {dict.home.methodItems.map((m) => (
              <div
                key={m.n}
                className="card-lift rounded-2xl border border-ink/10 bg-white/80 p-6"
              >
                <span className="numeral font-display text-2xl italic text-gold-deep">
                  {m.n}
                </span>
                <h3 className="mt-3 font-bold text-wine">{m.title}</h3>
                <p className="mt-2 text-xs leading-6 text-ink-soft">
                  {m.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h2 className="text-balance text-3xl font-bold leading-[1.35] text-wine">
          {s.crossTitle}
        </h2>
        <p className="mt-4 text-[15px] leading-8 text-ink-soft">
          {s.crossDesc}
        </p>
        <Link
          href={localeHref(locale, "/booking")}
          className="mt-8 inline-block rounded-full bg-gold px-8 py-4 text-sm font-bold text-wine-deep transition-all hover:bg-gold-soft hover:shadow-[0_14px_44px_-12px_rgba(197,159,88,0.85)]"
        >
          {s.crossCta}
        </Link>
      </section>
    </>
  );
}
