"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { localeHref, type SiteLocale } from "@/lib/i18n";

const LOCALES: { code: SiteLocale; label: string; title: string }[] = [
  { code: "ar", label: "ع", title: "العربية" },
  { code: "fr", label: "FR", title: "Français" },
  { code: "en", label: "EN", title: "English" },
];

export default function LanguageSwitcher() {
  const pathname = usePathname() || "/";
  const [search, setSearch] = useState("");
  useEffect(() => {
    const timer = window.setTimeout(() => setSearch(window.location.search), 0);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  const current: SiteLocale =
    (/^\/(fr|en)(?:\/|$)/.exec(pathname)?.[1] as SiteLocale | undefined) ?? "ar";
  const stripped = pathname.replace(/^\/(fr|en)(?=\/|$)/, "") || "/";

  return (
    <nav
      aria-label="Language / Langue / اللغة"
      className="inline-flex items-center gap-0.5 rounded-full border border-on-wine/15 bg-wine-deep/55 p-1 text-[11px] font-semibold backdrop-blur-sm"
      dir="ltr"
    >
      {LOCALES.map(({ code, label, title }) => {
        const active = code === current;
        return (
          <Link
            key={code}
            href={`${localeHref(code, stripped)}${search}`}
            hrefLang={code}
            lang={code}
            title={title}
            aria-current={active ? "page" : undefined}
            className={`rounded-full px-2.5 py-1.5 leading-none transition-all duration-200 ${
              active
                ? "bg-gold text-wine-deep shadow-sm"
                : "text-on-wine/80 hover:text-gold-soft"
            }`}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
