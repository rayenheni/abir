"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { SITE } from "@/lib/content";
import { getDictionary, localeHref, type SiteLocale } from "@/lib/i18n";

function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="24" cy="24" r="22.5" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M24 10v26M14 36h20M24 14l-9 4m9-4l9 4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M11 19a4.5 4.5 0 0 0 8 0M29 19a4.5 4.5 0 0 0 8 0"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M15 19l-2.6 5.4a3.2 3.2 0 0 0 5.2 0L15 19zM33 19l-2.6 5.4a3.2 3.2 0 0 0 5.2 0L33 19z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <circle cx="24" cy="10" r="1.8" fill="currentColor" />
    </svg>
  );
}

export default function Header({ locale: localeProp }: { locale?: SiteLocale }) {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname() || "/";
  const derivedLocale: SiteLocale =
    localeProp ??
    ((/^\/(fr|en)(?:\/|$)/.exec(pathname)?.[1] as SiteLocale | undefined) ?? "ar");
  const dict = getDictionary(derivedLocale);

  // The menu counts as open only for the page it was opened on, so navigating
  // closes it automatically.
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const toggleRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.lang = derivedLocale;
    document.documentElement.dir = derivedLocale === "ar" ? "rtl" : "ltr";
  }, [derivedLocale]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const drawer = drawerRef.current;
    const toggle = toggleRef.current;
    const focusables = () => [
      ...(toggle ? [toggle] : []),
      ...Array.from(drawer?.querySelectorAll<HTMLElement>("a[href]") ?? []),
    ];
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenPath(null);
        toggle?.focus();
        return;
      }
      if (e.key !== "Tab") return;
      const items = focusables();
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    drawer?.querySelector<HTMLElement>("a[href]")?.focus();
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const homeHref = localeHref(derivedLocale, "/");
  const bookingHref = localeHref(derivedLocale, "/booking");

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-gold/15 bg-wine-deep/92 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.6)] backdrop-blur-xl"
            : "border-b border-transparent bg-gradient-to-b from-wine-deep/85 to-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-4 px-[clamp(18px,4.2vw,56px)] py-4">
          {/* Brand */}
          <Link
            href={homeHref}
            className="group flex shrink-0 items-center gap-2.5 sm:gap-3"
            aria-label={dict.firm.firmName}
          >
            <LogoMark className="h-10 w-10 shrink-0 text-gold transition-transform duration-500 group-hover:rotate-[8deg] sm:h-11 sm:w-11" />
            <span className="leading-tight">
              <strong className="block whitespace-nowrap text-base font-bold text-on-wine xl:text-lg">
                {derivedLocale === "ar"
                  ? `الأستاذة ${SITE.nameAr}`
                  : derivedLocale === "fr"
                    ? "Maître Abir El Waer"
                    : "Abir El Waer"}
              </strong>
              <span className="hidden whitespace-nowrap text-[11px] tracking-wide text-on-wine-faint xl:block">
                {dict.firm.subtitle}
              </span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav
            className="hidden items-center gap-4 text-[13px] lg:flex xl:gap-7 xl:text-sm"
            aria-label={dict.nav.ariaMain}
          >
            {dict.nav.items.map((item) => {
              const target = localeHref(derivedLocale, item.path);
              const active =
                item.path === "/"
                  ? pathname === target
                  : pathname.startsWith(target);
              return (
                <Link
                  key={item.path}
                  href={target}
                  aria-current={active ? "page" : undefined}
                  className={`link-underline whitespace-nowrap font-medium transition-colors ${
                    active
                      ? "text-gold"
                      : "text-on-wine/85 hover:text-gold-soft"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
            <LanguageSwitcher />
            <Link
              href={bookingHref}
              className="hidden whitespace-nowrap rounded-full bg-gold px-5 py-2 text-xs font-semibold text-wine-deep transition-all duration-300 hover:bg-gold-soft hover:shadow-[0_8px_30px_-10px_rgba(201,163,91,0.8)] sm:inline-block xl:px-6 xl:py-2.5 xl:text-sm"
            >
              {dict.nav.bookingCta}
            </Link>
            <button
              ref={toggleRef}
              type="button"
              aria-label={open ? dict.nav.closeMenu : dict.nav.openMenu}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpenPath(open ? null : pathname)}
              className="flex h-11 w-11 flex-col items-center justify-center gap-[7px] rounded-full border border-on-wine/20 text-on-wine transition-colors hover:border-gold lg:hidden"
            >
              <span
                className={`h-[1.6px] w-5 bg-current transition-transform duration-300 ${
                  open ? "translate-y-[4.3px] rotate-45" : ""
                }`}
              />
              <span
                className={`h-[1.6px] w-5 bg-current transition-transform duration-300 ${
                  open ? "-translate-y-[4.3px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        id="mobile-menu"
        ref={drawerRef}
        inert={!open}
        className={`fixed inset-0 z-40 transition-opacity duration-500 lg:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div
          className="absolute inset-0 bg-wine-deep/70 backdrop-blur-sm"
          onClick={() => setOpenPath(null)}
        />
        <nav
          className={`absolute inset-y-0 start-0 flex w-[86%] max-w-sm flex-col bg-wine-deep px-8 pb-10 pt-28 transition-transform duration-500 ${
            open
              ? "translate-x-0"
              : derivedLocale === "ar"
                ? "translate-x-full"
                : "-translate-x-full"
          }`}
          aria-label={dict.nav.ariaMobile}
        >
          {dict.nav.items.map((item, i) => {
            const target = localeHref(derivedLocale, item.path);
            const active =
              item.path === "/"
                ? pathname === target
                : pathname.startsWith(target);
            return (
              <Link
                key={item.path}
                href={target}
                aria-current={active ? "page" : undefined}
                className={`group flex items-baseline gap-4 border-b border-on-wine/10 py-4 transition-colors hover:text-gold ${
                  active ? "text-gold" : "text-on-wine"
                }`}
              >
                <span className="numeral text-xs text-gold/70">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-lg font-medium">{item.label}</span>
              </Link>
            );
          })}
          <Link
            href={bookingHref}
            className="mt-8 rounded-full bg-gold px-6 py-3.5 text-center font-semibold text-wine-deep"
          >
            {dict.nav.bookingCta}
          </Link>
          <div className="mt-auto space-y-2 pt-8 text-sm text-on-wine-faint">
            <a href={SITE.phoneHref} dir="ltr" className="block hover:text-gold">
              {SITE.phone}
            </a>
            <a href={`mailto:${SITE.email}`} className="block hover:text-gold">
              {SITE.email}
            </a>
            <p className="pt-2 text-gold-soft/80">{dict.firm.slogan}</p>
          </div>
        </nav>
      </div>
    </>
  );
}
