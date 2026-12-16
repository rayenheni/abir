import Image from "next/image";
import PageHero from "@/components/PageHero";
import LegalIcon from "@/components/LegalIcon";
import OfficeMap from "@/components/OfficeMap";
import InquiryForm from "@/components/forms/InquiryForm";
import { SITE } from "@/lib/content";
import office from "@/assets/office-sign.jpg";
import { getDictionary, type SiteLocale } from "@/lib/i18n";

export default function ContactView({
  locale = "ar",
}: {
  locale?: SiteLocale;
}) {
  const dict = getDictionary(locale);
  const c = dict.contact;

  return (
    <>
      <PageHero
        locale={locale}
        crumb={c.crumb}
        eyebrow={c.eyebrow}
        title={c.heroTitle}
        description={c.heroDesc}
      />

      <section className="mx-auto max-w-[1360px] px-[clamp(18px,4.2vw,56px)] py-20">
        <div className="grid items-start gap-10 lg:grid-cols-[1.5fr_1fr]">
          {/* form */}
          <div className="rounded-3xl border border-ink/10 bg-white/70 p-7 shadow-[var(--shadow-card)] sm:p-10">
            <h2 className="text-xl font-bold text-wine">{c.formTitle}</h2>
            <p className="mb-8 mt-2 text-sm text-ink-soft">{c.formSubtitle}</p>
            <InquiryForm locale={locale} />
          </div>

          {/* info column */}
          <div className="space-y-5">
            <div className="on-dark relative overflow-hidden rounded-3xl bg-wine p-8">
              <div className="pointer-events-none absolute -top-16 end-0 h-48 w-48 rounded-full bg-gold/15 blur-2xl" />
              <h3 className="relative text-lg font-bold text-on-wine">
                {c.directTitle}
              </h3>
              <ul className="relative mt-6 space-y-5 text-sm">
                <li className="flex items-start gap-3">
                  <LegalIcon
                    name="phone"
                    className="mt-0.5 h-[18px] w-[18px] shrink-0 text-gold"
                  />
                  <div className="space-y-1">
                    <a
                      href={SITE.phoneHref}
                      dir="ltr"
                      className="numeral block text-on-wine transition-colors hover:text-gold"
                    >
                      {SITE.phone}
                    </a>
                    <a
                      href={SITE.phoneAltHref}
                      dir="ltr"
                      className="numeral block text-on-wine/70 transition-colors hover:text-gold"
                    >
                      {SITE.phoneAlt}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <LegalIcon
                    name="mail"
                    className="mt-0.5 h-[18px] w-[18px] shrink-0 text-gold"
                  />
                  <a
                    href={`mailto:${SITE.email}`}
                    className="break-all text-on-wine transition-colors hover:text-gold"
                  >
                    {SITE.email}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <LegalIcon
                    name="pin"
                    className="mt-0.5 h-[18px] w-[18px] shrink-0 text-gold"
                  />
                  <a
                    href={SITE.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="leading-7 text-gold-soft hover:underline"
                  >
                    {c.mapsLink} ↗
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <LegalIcon
                    name="clock"
                    className="mt-0.5 h-[18px] w-[18px] shrink-0 text-gold"
                  />
                  <span className="leading-6 text-on-wine/90">
                    {dict.firm.hours}
                  </span>
                </li>
              </ul>
              <a
                href={SITE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="relative mt-8 block rounded-full bg-gold px-6 py-3.5 text-center text-sm font-bold text-wine-deep transition-colors hover:bg-gold-soft"
              >
                {c.whatsappCta}
              </a>
            </div>

            <div className="overflow-hidden rounded-3xl border border-ink/10 bg-white shadow-[var(--shadow-card)]">
              <Image
                src={office}
                alt={c.officePhotoAlt}
                loading="lazy"
                sizes="(min-width: 1024px) 500px, calc(100vw - 36px)"
                className="h-auto w-full"
              />
            </div>

            <OfficeMap locale={locale} />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-ink/8 bg-beige/50 py-20">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="mb-10 text-center text-2xl font-bold text-wine">
            {c.faqTitle}
          </h2>
          <div className="space-y-4">
            {c.faqs.map((f) => (
              <details
                key={f.q}
                className="group rounded-2xl border border-ink/10 bg-white/80 px-6 py-5 open:border-gold/50"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-wine">
                  {f.q}
                  <span className="text-gold-deep transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 text-[13px] leading-7 text-ink-soft">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
