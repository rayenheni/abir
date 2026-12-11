import PageHero from "@/components/PageHero";
import BookingForm from "@/components/forms/BookingForm";
import { SITE } from "@/lib/content";
import { getDictionary, type SiteLocale } from "@/lib/i18n";

export default function BookingView({
  locale = "ar",
}: {
  locale?: SiteLocale;
}) {
  const dict = getDictionary(locale);
  const bk = dict.booking;

  return (
    <>
      <PageHero
        locale={locale}
        crumb={bk.crumb}
        eyebrow={bk.eyebrow}
        title={bk.heroTitle}
        description={bk.heroDesc}
      />

      <section className="mx-auto max-w-[1360px] px-[clamp(18px,4.2vw,56px)] py-20">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          {/* form card */}
          <div className="rounded-3xl border border-ink/10 bg-white/60 p-7 shadow-[var(--shadow-card)] sm:p-10">
            <h2 className="text-xl font-bold text-wine">{bk.formTitle}</h2>
            <p className="mb-8 mt-2 text-sm text-ink-soft">
              {bk.formRequiredBefore}
              <span className="text-gold-deep">*</span>
              {bk.formRequiredAfter}
            </p>
            <BookingForm locale={locale} />
          </div>

          {/* side info */}
          <div className="space-y-5">
            <div className="rounded-3xl border border-ink/10 bg-white/70 p-8">
              <h3 className="text-lg font-bold text-wine">{bk.stepsTitle}</h3>
              <ol className="mt-6 space-y-6">
                {bk.steps.map((s) => (
                  <li key={s.n} className="flex gap-4">
                    <span className="numeral flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-gold/50 text-xs font-bold text-gold-deep">
                      {s.n}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-wine">{s.t}</p>
                      <p className="mt-1 text-xs leading-6 text-ink-soft">
                        {s.d}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="on-dark relative overflow-hidden rounded-3xl bg-wine p-8">
              <div className="pointer-events-none absolute -bottom-16 start-0 h-44 w-44 rounded-full bg-gold/15 blur-2xl" />
              <h3 className="relative text-base font-bold text-on-wine">
                {bk.directTitle}
              </h3>
              <p className="relative mt-2 text-xs leading-6 text-on-wine-faint">
                {bk.directDesc}
              </p>
              <div className="relative mt-6 flex flex-col gap-3">
                <a
                  href={SITE.phoneHref}
                  dir="ltr"
                  className="numeral rounded-full border border-on-wine/25 px-6 py-3 text-center text-sm font-semibold text-on-wine transition-colors hover:border-gold hover:text-gold"
                >
                  {SITE.phone}
                </a>
                <a
                  href={SITE.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-gold px-6 py-3 text-center text-sm font-bold text-wine-deep transition-colors hover:bg-gold-soft"
                >
                  {bk.whatsappBtn}
                </a>
              </div>
            </div>

            <div className="rounded-3xl border border-gold/40 bg-gold/10 p-7">
              <p className="text-[13px] leading-7 text-ink-soft">
                <strong className="text-wine">{bk.urgentTitle}</strong>{" "}
                {bk.urgentDesc}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
