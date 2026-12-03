import Link from "next/link";
import { NAV, SITE } from "@/lib/content";
import { WRAP } from "@/lib/ui";

const linkClass = "text-on-wine-faint transition-colors hover:text-gold-soft";

export default function Footer() {
  return (
    <footer className="on-dark bg-wine-deep text-on-wine">
      <div className={`${WRAP} pb-8 pt-16`}>
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1.3fr]">
          <div>
            <p className="text-lg font-bold">{SITE.firmNameAr}</p>
            <p className="mt-3 max-w-xs text-sm leading-7 text-on-wine-faint">
              {SITE.address}
            </p>
          </div>

          <ul className="space-y-3 text-sm">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/booking"
                className="font-semibold text-gold transition-colors hover:text-gold-soft"
              >
                احجز موعدًا
              </Link>
            </li>
          </ul>

          <ul className="space-y-3 text-sm">
            <li>
              <a
                href={SITE.phoneHref}
                dir="ltr"
                className={`numeral ${linkClass}`}
              >
                {SITE.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className={linkClass}>
                {SITE.email}
              </a>
            </li>
            <li>
              <a
                href={SITE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                واتساب
              </a>
            </li>
            <li className="leading-7 text-on-wine-faint/85">{SITE.hours}</li>
          </ul>
        </div>

        <p className="mt-14 border-t border-on-wine/10 pt-6 text-xs text-on-wine-faint/80">
          © {new Date().getFullYear()} {SITE.firmNameAr}. جميع الحقوق محفوظة.
        </p>
      </div>
    </footer>
  );
}
