import Link from "next/link";
import { SITE } from "@/lib/content";
import { getDictionary, localeHref, type SiteLocale } from "@/lib/i18n";

export default function Footer({ locale = "ar" }: { locale?: SiteLocale }) {
  const dict = getDictionary(locale);

  return (
    <footer className="on-dark relative overflow-hidden bg-wine-deep text-on-wine">
      {/* decorative top seam */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-gold/60 to-transparent" />
      <div className="pointer-events-none absolute -top-40 start-1/4 h-80 w-80 rounded-full bg-gold/8 blur-3xl" />

      <div className="relative mx-auto max-w-[1360px] px-[clamp(18px,4.2vw,56px)] pb-10 pt-16">
        <div className="grid gap-12 lg:grid-cols-[1.35fr_0.85fr_1.2fr_1.15fr]">
          {/* Brand */}
          <div>
            <p className="text-xl font-bold text-on-wine">{dict.firm.firmName}</p>
            <p className="mt-1 text-xs tracking-widest text-gold/80">
              {dict.footer.brandSubtitle}
            </p>
            <p className="mt-5 max-w-sm text-sm leading-8 text-on-wine-faint">
              {dict.footer.description}
            </p>
            <p className="mt-6 font-display text-2xl italic text-gold-soft/90">
              {locale === "en"
                ? `“${dict.firm.slogan}”`
                : `« ${dict.firm.slogan} »`}
            </p>
          </div>

          {/* Nav */}
          <div>
            <h2 className="mb-5 text-sm font-semibold tracking-wide text-gold">
              {dict.footer.navTitle}
            </h2>
            <ul className="space-y-3 text-sm">
              {dict.nav.items.map((item) => (
                <li key={item.path}>
                  <Link
                    href={localeHref(locale, item.path)}
                    className="text-on-wine-faint transition-colors hover:text-gold-soft"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={localeHref(locale, "/booking")}
                  className="font-medium text-gold transition-colors hover:text-gold-soft"
                >
                  {dict.nav.bookingCta}
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h2 className="mb-5 text-sm font-semibold tracking-wide text-gold">
              {dict.footer.servicesTitle}
            </h2>
            <ul className="grid grid-cols-1 gap-2.5 text-sm sm:grid-cols-2 lg:grid-cols-1">
              {dict.services.areas.slice(0, 8).map((area) => (
                <li key={area.id}>
                  <Link
                    href={`${localeHref(locale, "/services")}#${area.id}`}
                    className="text-on-wine-faint transition-colors hover:text-gold-soft"
                  >
                    {area.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="mb-5 text-sm font-semibold tracking-wide text-gold">
              {dict.footer.contactTitle}
            </h2>
            <ul className="space-y-3 text-sm text-on-wine-faint">
              <li>
                <a
                  href={SITE.phoneHref}
                  dir="ltr"
                  className="numeral transition-colors hover:text-gold-soft"
                >
                  {SITE.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="transition-colors hover:text-gold-soft"
                >
                  {SITE.email}
                </a>
              </li>
              <li className="leading-7">
                <a
                  href={SITE.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold-soft hover:underline"
                >
                  {dict.footer.mapsLink} ↗
                </a>
              </li>
              <li className="text-on-wine-faint/80">{dict.firm.hours}</li>
            </ul>
            <div className="mt-5 flex gap-3">
              <a
                href={SITE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={dict.footer.whatsappAria}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-on-wine/15 text-on-wine-faint transition-all hover:border-gold hover:text-gold"
              >
                <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="currentColor">
                  <path d="M12.04 2c-5.46 0-9.9 4.44-9.9 9.9 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.87 9.87 0 0 0 4.74 1.21c5.46 0 9.9-4.44 9.9-9.9 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.23-8.24 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.17.24-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.13-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28z" />
                </svg>
              </a>
              <Link
                href={localeHref(locale, "/contact")}
                aria-label={dict.footer.mailAria}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-on-wine/15 text-on-wine-faint transition-all hover:border-gold hover:text-gold"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M4 6h16v12H4z" />
                  <path d="m4 7 8 6 8-6" />
                </svg>
              </Link>
              <Link
                href={localeHref(locale, "/blog")}
                aria-label={dict.footer.blogAria}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-on-wine/15 text-on-wine-faint transition-all hover:border-gold hover:text-gold"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                  <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                </svg>
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-on-wine/10 pt-7 text-xs text-on-wine-faint/80 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {dict.firm.firmName}. {dict.footer.rights}
          </p>
          <div className="flex items-center gap-6">
            <Link
              href={localeHref(locale, "/about")}
              className="transition-colors hover:text-gold-soft"
            >
              {dict.footer.aboutLink}
            </Link>
            <Link
              href={localeHref(locale, "/blog")}
              className="transition-colors hover:text-gold-soft"
            >
              {dict.footer.blogLink}
            </Link>
            <span className="flex items-center gap-2 text-gold/80">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-gold" />
              {dict.footer.sinceBadge}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
