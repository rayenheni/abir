import Link from "next/link";
import type { ReactNode } from "react";
import { WRAP } from "@/lib/ui";

export default function PageHero({
  title,
  description,
  crumb,
  children,
}: {
  title: string;
  description?: string;
  crumb?: string;
  children?: ReactNode;
}) {
  return (
    <section className="on-dark relative bg-wine-deep pb-16 pt-36 sm:pb-20 sm:pt-44">
      <div className={WRAP}>
        {crumb && (
          <nav
            aria-label="مسار التصفح"
            className="rise mb-6 flex items-center gap-2 text-xs text-on-wine-faint"
          >
            <Link href="/" className="transition-colors hover:text-gold">
              الرئيسية
            </Link>
            <span aria-hidden="true" className="text-gold/60">
              ‹
            </span>
            <span className="text-gold-soft">{crumb}</span>
          </nav>
        )}
        <h1 className="rise rise-1 max-w-3xl text-balance text-3xl font-bold leading-[1.35] text-on-wine sm:text-4xl lg:text-[2.75rem]">
          {title}
        </h1>
        {description && (
          <p className="rise rise-2 mt-5 max-w-2xl text-base leading-8 text-on-wine-faint">
            {description}
          </p>
        )}
        {children}
      </div>

      <div className="absolute inset-x-0 bottom-0 h-px bg-gold/25" />
    </section>
  );
}
