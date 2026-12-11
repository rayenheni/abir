"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { NAV, SITE } from "@/lib/content";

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
      <path d="M15 19l-2.6 5.4a3.2 3.2 0 0 0 5.2 0L15 19zM33 19l-2.6 5.4a3.2 3.2 0 0 0 5.2 0L33 19z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
      <circle cx="24" cy="10" r="1.8" fill="currentColor" />
    </svg>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  // The menu counts as open only for the page it was opened on, so navigating
  // closes it automatically (no effect needed to reset it).
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const toggleRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While the mobile menu is open: Escape closes it, the page behind it does
  // not scroll, and Tab stays inside the menu.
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

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-wine-deep/92 backdrop-blur-xl shadow-[0_10px_40px_-20px_rgba(0,0,0,0.6)] border-b border-gold/15"
            : "bg-gradient-to-b from-wine-deep/85 to-transparent border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-4 px-[clamp(18px,4.2vw,56px)] py-4">
          {/* Brand */}
          <Link href="/" className="group flex items-center gap-3" aria-label={SITE.firmNameAr}>
            <LogoMark className="h-11 w-11 text-gold transition-transform duration-500 group-hover:rotate-[8deg]" />
            <span className="leading-tight">
              <strong className="block text-lg font-bold text-on-wine">
                الأستاذة {SITE.nameAr}
              </strong>
              <span className="block text-[11px] tracking-wide text-on-wine-faint">
                للمحاماة والاستشارات القانونية · منذ 2010
              </span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-7 lg:flex" aria-label="التنقل الرئيسي">
            {NAV.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`link-underline text-sm font-medium transition-colors ${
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

          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <Link
              href="/booking"
              className="hidden rounded-sm bg-gold px-5 py-2.5 text-sm font-semibold text-wine-deep transition-all duration-300 hover:bg-gold-soft hover:shadow-[0_8px_30px_-10px_rgba(197,159,88,0.8)] sm:inline-block"
            >
              احجز موعدًا
            </Link>
            <button
              ref={toggleRef}
              type="button"
              aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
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
            open ? "translate-x-0" : "translate-x-full"
          }`}
          aria-label="التنقل في الجوال"
        >
          {NAV.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex items-baseline gap-4 border-b border-on-wine/10 py-4 text-on-wine transition-colors hover:text-gold"
            >
              <span className="numeral text-xs text-gold/70">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-lg font-medium">{item.label}</span>
            </Link>
          ))}
          <Link
            href="/booking"
            className="mt-8 rounded-full bg-gold px-6 py-3.5 text-center font-semibold text-wine-deep"
          >
            احجز موعدًا
          </Link>
          <div className="mt-auto space-y-2 pt-8 text-sm text-on-wine-faint">
            <a href={SITE.phoneHref} dir="ltr" className="block hover:text-gold">
              {SITE.phone}
            </a>
            <a href={`mailto:${SITE.email}`} className="block hover:text-gold">
              {SITE.email}
            </a>
            <p className="pt-2 text-gold-soft/80">{SITE.slogan}</p>
          </div>
        </nav>
      </div>
    </>
  );
}