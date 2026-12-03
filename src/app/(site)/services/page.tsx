import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import LegalIcon from "@/components/LegalIcon";
import { METHOD, PRACTICE_AREAS, SITE } from "@/lib/content";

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
        eyebrow="اختصاصات المكتب · منذ 2010"
        title="عشرة مجالات ممارسة متخصصة، ومرتكزها الأساسي: حماية مركزك القانوني."
        description={`يقدّم ${SITE.firmNameAr} خدمات التقاضي والاستشارة والتحرير القانوني في المواد المدنية، العقارية، التجارية، الشخصية، الجناحية، الجنائية، وصياغة العقود والأنظمة الأساسية للشركات.`}
      />

      {/* quick jump strip */}
      <section className="sticky top-[73px] z-30 border-b border-ink/10 bg-cream/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1360px] items-center gap-3 overflow-x-auto px-[clamp(18px,4.2vw,56px)] py-4">
          <span className="shrink-0 text-xs font-bold text-wine">
            انتقل إلى الاختصاص:
          </span>
          <div className="flex items-center gap-2">
            {PRACTICE_AREAS.map((a) => (
              <a
                key={a.id}
                href={`#${a.id}`}
                className="shrink-0 rounded-full border border-ink/15 bg-white/85 px-4 py-1.5 text-xs font-semibold text-ink-soft transition-all hover:border-gold hover:bg-gold hover:text-wine-deep"
              >
                {a.shortBadge}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* areas */}
      <section className="mx-auto max-w-[1360px] px-[clamp(18px,4.2vw,56px)] py-20">
        <div className="space-y-7">
          {PRACTICE_AREAS.map((area, i) => (
            <article
              key={area.id}
              id={area.id}
              className="scroll-mt-36 overflow-hidden rounded-3xl border border-ink/10 bg-white/75 shadow-[var(--shadow-card)] transition-colors duration-500 hover:border-gold/55"
            >
              <div
                className={`grid lg:grid-cols-[1.5fr_1fr] ${
                  i % 2 === 1 ? "lg:[direction:ltr]" : ""
                }`}
              >
                {/* main */}
                <div
                  className={`p-8 sm:p-10 ${
                    i % 2 === 1 ? "lg:[direction:rtl]" : ""
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-wine text-gold shadow-inner">
                        <LegalIcon name={area.icon} className="h-6 w-6" />
                      </span>
                      <div>
                        <span className="numeral text-xs font-semibold text-gold-deep">
                          الاختصاص {String(i + 1).padStart(2, "0")} ·{" "}
                          {area.shortBadge}
                        </span>
                        <h2 className="mt-0.5 text-2xl font-bold text-wine">
                          {area.title}
                        </h2>
                      </div>
                    </div>
                  </div>

                  <p className="mt-5 text-sm font-semibold text-gold-deep">
                    {area.tagline}
                  </p>
                  <p className="mt-3 max-w-2xl text-[15px] leading-8 text-ink-soft">
                    {area.text}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-5">
                    <Link
                      href="/booking"
                      className="rounded-full bg-wine px-6 py-2.5 text-xs font-bold text-on-wine transition-colors hover:bg-wine-soft"
                    >
                      احجز استشارة في هذا المجال
                    </Link>
                    <Link
                      href="/contact"
                      className="link-underline inline-flex items-center gap-2 text-sm font-semibold text-gold-deep"
                    >
                      ناقش تفاصيل مسألتك معنا <span>←</span>
                    </Link>
                  </div>
                </div>

                {/* tags panel */}
                <div
                  className={`on-dark relative flex flex-col justify-center gap-3.5 bg-wine p-8 sm:p-10 ${
                    i % 2 === 1 ? "lg:[direction:rtl]" : ""
                  }`}
                >
                  <div className="pointer-events-none absolute -top-16 end-0 h-48 w-48 rounded-full bg-gold/10 blur-2xl" />
                  <p className="text-xs font-semibold tracking-wide text-gold">
                    نطاق التدخل والتمثيل القانوني:
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    {area.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-on-wine/20 bg-on-wine/5 px-4 py-2 text-xs font-medium text-on-wine/90"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* method */}
      <section className="border-t border-ink/8 bg-beige/50 py-24">
        <div className="mx-auto max-w-[1360px] px-[clamp(18px,4.2vw,56px)]">
          <div className="mb-14 max-w-xl">
            <p className="section-eyebrow">آلية عملنا</p>
            <h2 className="mt-4 text-3xl font-bold leading-[1.4] text-wine">
              منهجية من خمس مراحل نطبقها بصرامة في كل ملف وعقد.
            </h2>
            <p className="mt-4 text-sm leading-7 text-ink-soft">
              تبقى على اطلاع دائم بالمرحلة التي وصل إليها ملفك في كل وقت.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {METHOD.map((m) => (
              <div
                key={m.n}
                className="card-lift rounded-2xl border border-ink/10 bg-white/80 p-6"
              >
                <span className="numeral font-display text-2xl italic text-gold-deep">
                  {m.n}
                </span>
                <h3 className="mt-3 font-bold text-wine">{m.title}</h3>
                <p className="mt-2 text-xs leading-6 text-ink-soft">
                  {m.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h2 className="text-balance text-3xl font-bold leading-[1.4] text-wine">
          هل تتداخل مسألتك بين أكثر من فرع قانوني؟
        </h2>
        <p className="mt-4 text-[15px] leading-8 text-ink-soft">
          كثير من القضايا تجمع بين شقٍّ مدني أو تجاري وشقٍّ عقاري أو جزائي أو
          تعاقدي. اعرض ملفك على الأستاذة عبير الواعر لبناء استراتيجية متكاملة.
        </p>
        <Link
          href="/booking"
          className="mt-8 inline-block rounded-full bg-gold px-8 py-4 text-sm font-bold text-wine-deep transition-all hover:bg-gold-soft hover:shadow-[0_14px_44px_-12px_rgba(197,159,88,0.85)]"
        >
          احجز موعدًا الآن
        </Link>
      </section>
    </>
  );
}
