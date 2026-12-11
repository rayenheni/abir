import Link from "next/link";
import type { ReactNode } from "react";
import { getDictionary, localeHref, type SiteLocale } from "@/lib/i18n";

export default function PageHero({
  eyebrow,
  title,
  description,
  crumb,
  locale = "ar",
  children,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  crumb?: string;
  locale?: SiteLocale;
  children?: ReactNode;
}) {
  const dict = getDictionary(locale);
  const homeLabel = dict.nav.items[0]?.label ?? "Home";

  return (
    <section className="on-dark relative overflow-hidden bg-wine-deep pb-20 pt-36 sm:pb-24 sm:pt-44">
      {/* decorative */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 end-[-10%] h-[420px] w-[420px] rounded-full bg-gold/10 blur-3xl" />
        <div className="absolute bottom-[-30%] start-[-5%] h-[380px] w-[380px] rounded-full bg-wine-soft/60 blur-3xl" />
        <svg
          className="absolute inset-x-0 top-24 mx-auto h-40 w-full opacity-[0.05]"
          viewBox="0 0 1200 200"
          fill="none"
          aria-hidden="true"
        >
          <path d="M0 100h1200M600 20v160" stroke="#C59F58" strokeWidth="1" />
          <circle cx="600" cy="100" r="70" stroke="#C59F58" />
        </svg>
      </div>

      <div className="relative mx-auto max-w-[1360px] px-[clamp(18px,4.2vw,56px)]">
        {crumb && (
          <nav className="rise mb-6 flex items-center gap-2 text-xs text-on-wine-faint">
            <Link
              href={localeHref(locale, "/")}
              className="transition-colors hover:text-gold"
            >
              {homeLabel}
            </Link>
            <span className="text-gold/60">{locale === "ar" ? "‹" : "›"}</span>
            <span className="text-gold-soft">{crumb}</span>
          </nav>
        )}
        <p className="section-eyebrow rise">{eyebrow}</p>
        <h1 className="rise rise-1 mt-4 max-w-3xl text-balance text-3xl font-bold leading-[1.35] text-on-wine sm:text-4xl lg:text-[2.9rem]">
          {title}
        </h1>
        {description && (
          <p className="rise rise-2 mt-6 max-w-2xl text-[15px] leading-8 text-on-wine-faint">
            {description}
          </p>
        )}
        {children}
      </div>

      {/* bottom seam */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-l from-transparent via-gold/50 to-transparent" />
    </section>
  );
}
