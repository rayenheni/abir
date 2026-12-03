import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import OpenOnHash from "@/components/OpenOnHash";
import Arrow from "@/components/Arrow";
import { PRACTICE_AREAS, SITE } from "@/lib/content";
import { BTN_GOLD, WRAP } from "@/lib/ui";

export const metadata: Metadata = {
  title: "مجالات الممارسة القانونية",
  description:
    "مجالات اختصاص مكتب الأستاذة المحامية عبير الواعر: مدني، عقاري، تجاري، أحوال شخصية، جناحي، جنائي، تحرير العقود، وتحرير النظام الأساسي للشركات.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumb="مجالات الممارسة"
        title="مجالات الممارسة"
        description="من التقاضي إلى تحرير العقود وتأسيس الشركات."
      />
      <OpenOnHash />

      <section className={`${WRAP} py-16 sm:py-24`}>
        {/* Each area is collapsed to its title and one line; the details open
            on demand (and when the URL points at one, e.g. /services#civil). */}
        <div className="mx-auto max-w-4xl border-b border-ink/15">
          {PRACTICE_AREAS.map((area) => (
            <details
              key={area.id}
              id={area.id}
              className="group scroll-mt-28 border-t border-ink/15"
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-7 [&::-webkit-details-marker]:hidden">
                <span>
                  <span className="block text-xl font-bold leading-9 text-wine transition-colors group-hover:text-gold-deep">
                    {area.title}
                  </span>
                  <span className="mt-1 block text-[15px] leading-8 text-ink-soft">
                    {area.tagline}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="mt-1 text-2xl leading-none text-gold-deep transition-transform duration-300 group-open:rotate-45"
                >
                  +
                </span>
              </summary>

              <div className="pb-10 pe-10">
                <p className="max-w-3xl text-[15px] leading-8 text-ink-soft">
                  {area.text}
                </p>
                <ul className="mt-6 grid max-w-3xl gap-x-10 gap-y-2 text-sm leading-7 text-ink-soft sm:grid-cols-2">
                  {area.tags.map((tag) => (
                    <li key={tag} className="flex gap-2">
                      <span aria-hidden="true" className="text-gold-deep">
                        –
                      </span>
                      {tag}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/booking"
                  className="link-underline mt-7 inline-block text-sm font-semibold text-gold-deep"
                >
                  احجز استشارة في هذا المجال <Arrow />
                </Link>
              </div>
            </details>
          ))}
        </div>
      </section>

      <section className="border-t border-ink/10 bg-beige/50">
        <div
          className={`${WRAP} flex flex-col items-start justify-between gap-8 py-16 sm:flex-row sm:items-center`}
        >
          <div>
            <h2 className="text-2xl font-bold text-wine">
              هل تجمع مسألتك أكثر من مجال؟
            </h2>
            <p className="mt-2 text-[15px] leading-8 text-ink-soft">
              اعرض ملفك على الأستاذة {SITE.nameAr} لتحديد المسار الأنسب.
            </p>
          </div>
          <Link href="/booking" className={BTN_GOLD}>
            احجز موعدًا
          </Link>
        </div>
      </section>
    </>
  );
}
