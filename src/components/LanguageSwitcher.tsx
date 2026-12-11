"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
export default function LanguageSwitcher() {
  const pathname = usePathname();
  const current = /^\/(fr|en)(\/|$)/.exec(pathname)?.[1] ?? "ar";
  const stripped = pathname.replace(/^\/(fr|en)(?=\/|$)/, "") || "/";
  const path = stripped.startsWith("/blog/") ? "/blog" : stripped;
  return <nav aria-label="Language / Langue / اللغة" className="flex items-center gap-2 text-xs" dir="ltr">
    {(["ar", "fr", "en"] as const).map((locale) => <Link key={locale} href={locale === "ar" ? path : `/${locale}${path === "/" ? "" : path}`} hrefLang={locale} lang={locale} aria-current={locale === current ? "page" : undefined} className={`rounded-sm px-1.5 py-2 ${locale === current ? "bg-gold text-wine-deep" : "text-on-wine hover:text-gold"}`}>{locale === "ar" ? "ع" : locale.toUpperCase()}</Link>)}
  </nav>;
}
