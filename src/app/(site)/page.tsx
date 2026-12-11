import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  METHOD,
  PRACTICE_AREAS,
  SITE,
  STATS,
  WHY_US,
} from "@/lib/content";
import { legalServiceJsonLd } from "@/lib/seo";
import portrait from "@/assets/lawyer-portrait.jpg";
import cabinet from "@/assets/hero-cabinet-soft.jpg";
import JsonLd from "@/components/JsonLd";
import StatCounter from "@/components/StatCounter";
import LatestPosts, { LatestPostsSkeleton } from "@/components/LatestPosts";
import LegalIcon from "@/components/LegalIcon";

// The blog preview reads the database on every request.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const PORTRAIT_SIZES =
  "(min-width: 1024px) 520px, (min-width: 480px) 420px, calc(100vw - 36px)";

const DECISION_STEPS = [
  {
    n: "01",
    title: "استيعاب الوقائع والتكييف القانوني",
    text: "قراءة معمّقة لوقائع مسألتك ومؤيداتك لضبط الوصف القانوني السليم قبل اتخاذ أي خطوة.",
  },
  {
    n: "02",
    title: "تقييم الخيارات والمخاطر",
    text: "حصر المسارات القضائية أو التعاقدية المتاحة بوضوح وشفافية تامة تضعك في صورة موقفك الفعلي.",
  },
  {
    n: "03",
    title: "الحسم والتمثيل القانوني",
    text: "مرافقتك بثبات في الترافع أو التفاوض أو تحرير العقود حتى صون الحق وتنفيذ النتيجة.",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={legalServiceJsonLd()} />

      {/* ================= Hero ================= */}
      <section className="home-hero on-dark relative flex min-h-[88svh] items-center overflow-hidden bg-wine-deep">
        <div
          className="hero-backdrop absolute inset-0"
          style={{ backgroundImage: `url(${cabinet.src})` }}
          aria-hidden="true"
        />
        <div className="hero-veil absolute inset-0" aria-hidden="true" />

        <div className="relative mx-auto grid w-full max-w-[1360px] items-center gap-12 px-[clamp(18px,4.2vw,56px)] pb-24 pt-36 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:pt-40">
          {/* Localized contrast keeps the office visible around the copy. */}
          <div className="hero-copy">
            <div className="rise inline-flex items-center gap-3 rounded-full border border-gold/35 bg-wine-deep/55 px-4 py-1.5 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              <span className="text-xs font-semibold tracking-wide text-gold-soft">
                {SITE.lawyerTitleAr} · ممارسة قانونية منذ عام 2010
              </span>
            </div>

            <h1 className="hero-title mt-6 max-w-3xl text-balance font-display text-on-wine">
              <span className="hero-headline-line block">دفاعٌ راسخ عن حقوقك.</span>
              <span className="hero-headline-line hero-headline-line-second mt-2 block text-gold-soft">ورؤيةٌ واضحة لقرارك.</span>
            </h1>

            <p className="hero-description rise rise-2 mt-5 max-w-xl text-[15px] leading-8 text-on-wine lg:text-base">
              ترافقك الأستاذة عبير الواعر بمشورة مستقلة وتمثيل قضائي دقيق.
              من دراسة الملف إلى صياغة العقود والمرافعة،{" "}
              <mark className="hero-copy-highlight">نضع مصلحتك في صميم كل خطوة.</mark>
            </p>

            <div className="rise rise-3 mt-7 flex flex-wrap items-center gap-4">
              <Link
                href="/booking"
                className="rounded-sm bg-gold px-8 py-4 text-sm font-bold text-wine-deep transition-all duration-300 hover:bg-gold-soft hover:shadow-[0_14px_44px_-12px_rgba(197,159,88,0.85)]"
              >
                احجز موعد استشارة
              </Link>
              <Link
                href="/services"
                className="rounded-sm border border-on-wine/25 px-8 py-4 text-sm font-semibold text-on-wine transition-all duration-300 hover:border-gold hover:text-gold"
              >
                استكشف مجالات الاختصاص
              </Link>
            </div>

            {/* Core domains quick strip */}
            <div className="rise rise-4 mt-9 max-w-4xl border-t border-gold/20 pt-6">
              <p className="mb-3 text-[11px] font-semibold tracking-wider text-gold-soft">
                مجالات الاختصاص الرئيسية:
              </p>
              <div className="flex flex-wrap gap-3">
                {PRACTICE_AREAS.slice(0, 4).map((area) => (
                  <Link
                    key={area.id}
                    href={`/services#${area.id}`}
                    className="rounded-sm border border-on-wine/20 px-3 py-2 text-xs font-medium text-on-wine/95 transition-all duration-300 hover:border-gold hover:text-gold-soft"
                  >
                    {area.shortBadge}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Open-top framing avoids a decorative line above the head. */}
          <div className="hero-portrait rise rise-2 relative mx-auto w-full max-w-[420px] lg:max-w-none">
            <div className="hero-portrait-frame relative overflow-hidden shadow-[0_40px_90px_-30px_rgba(0,0,0,0.85)]">
              <Image
                src={portrait}
                alt={SITE.lawyerTitleAr}
                placeholder="blur"
                preload
                fetchPriority="high"
                sizes={PORTRAIT_SIZES}
                className="aspect-[4/5] w-full object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-wine-deep via-wine-deep/60 to-transparent" aria-hidden="true" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="font-display text-lg font-semibold leading-relaxed text-on-wine sm:text-xl">
                  {SITE.lawyerTitleAr}
                </p>
                <p className="mt-2 text-xs leading-6 text-gold-soft">
                  محامية ومستشارة قانونية · مؤسِّسة المكتب
                </p>
              </div>
            </div>
            <div className="hero-experience absolute -top-3 -end-2 border border-gold/35 bg-wine-deep/95 px-4 py-2.5 text-center shadow-lg sm:-end-4">
              <p className="numeral text-2xl font-semibold leading-none text-gold" dir="ltr">
                {new Date().getFullYear() - SITE.foundedYear}+
              </p>
              <p className="mt-2 text-[10px] font-medium leading-5 text-on-wine">سنة من الخبرة · منذ 2010</p>
            </div>
          </div>
        </div>

        {/* scroll hint */}
        <div className="absolute bottom-8 start-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-on-wine-faint/70 md:flex">
          <span className="text-[10px] tracking-[0.3em]">اكتشف</span>
          <span className="h-10 w-px animate-pulse bg-gradient-to-b from-gold to-transparent" />
        </div>
      </section>

      {/* ================= Decision ================= */}
      <section className="mx-auto max-w-[1360px] px-[clamp(18px,4.2vw,56px)] py-20 sm:py-24">
        <div className="grid items-start gap-14 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="section-eyebrow">مصلحتك.. هي أولويتنا</p>
            <h2 className="mt-4 text-balance text-3xl font-bold leading-[1.4] text-wine sm:text-4xl">
              كل مسألة قانونية تبدأ بقرار، وكل حق يصان بحجة متقنة.
            </h2>
            <p className="mt-6 text-[15px] leading-8 text-ink-soft">
              منذ عام 2010، كرّست الأستاذة المحامية عبير الواعر ممارستها المهنية
              لتكون شريكًا قانونيًا موثوقًا للأفراد والشركات؛ سواء تعلق الأمر
              بنزاع مدني أو عقاري أو تجاري، أو قضية شخصية، أو مؤازرة دقيقة في
              المادة الجناحية والجنائية، أو تحرير عقد ونظام أساسي يُحصّن المؤسسة
              منذ لحظة تأسيسها.
            </p>
            <Link
              href="/about"
              className="link-underline mt-8 inline-flex items-center gap-2 text-sm font-semibold text-gold-deep"
            >
              تعرّف على مسيرة الأستاذة عبير الواعر <span>←</span>
            </Link>
          </div>

          <div className="space-y-4">
            {DECISION_STEPS.map((s) => (
              <div
                key={s.n}
                className="card-lift glass-panel flex items-start gap-5 rounded-2xl p-6"
              >
                <span className="numeral font-display text-2xl italic text-gold-deep">
                  {s.n}
                </span>
                <div>
                  <h3 className="font-bold text-wine">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-7 text-ink-soft">
                    {s.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= Stats ================= */}
      <section className="on-dark relative overflow-hidden bg-wine py-20 sm:py-24">
        <div className="pointer-events-none absolute -top-24 start-1/3 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
        <div className="relative mx-auto max-w-[1360px] px-[clamp(18px,4.2vw,56px)]">
          <div className="mb-14 text-center">
            <p className="section-eyebrow">سجلّنا المهني منذ 2010</p>
            <h2 className="mx-auto mt-4 max-w-2xl text-balance text-3xl font-bold leading-[1.4] text-on-wine">
              سجلٌّ مهني يُبنى بالثقة والرصانة، مسألةً تلو الأخرى.
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label} className="text-center">
                <p className="font-display text-5xl font-bold text-gold sm:text-6xl">
                  <StatCounter value={s.value} suffix={s.suffix} />
                </p>
                <h3 className="mt-4 text-base font-bold text-on-wine">
                  {s.label}
                </h3>
                <p className="mx-auto mt-2 max-w-[230px] text-xs leading-6 text-on-wine-faint">
                  {s.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= Practice areas ================= */}
      <section className="mx-auto max-w-[1360px] px-[clamp(18px,4.2vw,56px)] py-24 sm:py-28">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="section-eyebrow">مجالات الممارسة القانونية</p>
            <h2 className="mt-4 text-balance text-3xl font-bold leading-[1.4] text-wine sm:text-4xl">
              اختصاصات متكاملة تغطي التقاضي، الدفاع الجزائي، وتحرير العقود والشركات.
            </h2>
          </div>
          <Link
            href="/services"
            className="link-underline text-sm font-semibold text-gold-deep"
          >
            استعراض الاختصاصات العشرة بالتفصيل ←
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PRACTICE_AREAS.slice(0, 4).map((area) => (
            <Link
              key={area.id}
              href={`/services#${area.id}`}
              className="practice-card card-lift group flex flex-col rounded-sm border border-ink/10 bg-white/75 p-7"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-wine text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-wine-deep">
                  <LegalIcon name={area.icon} className="h-5 w-5" />
                </span>
                <span className="rounded-full border border-gold/35 bg-gold/10 px-3 py-1 text-[11px] font-semibold text-gold-deep">
                  {area.shortBadge}
                </span>
              </div>
              <h3 className="mt-5 text-[17px] font-bold text-wine transition-colors group-hover:text-gold-deep">
                {area.title}
              </h3>
              <p className="mt-2 text-xs font-medium text-gold-deep/90">
                {area.tagline}
              </p>
              <p className="mt-3 line-clamp-3 text-[13px] leading-7 text-ink-soft">
                {area.text}
              </p>
              <div className="mt-auto pt-6">
                <span className="inline-flex items-center gap-3 text-xs font-semibold text-gold-deep">اكتشف المزيد <span className="practice-arrow" aria-hidden="true">←</span></span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ================= Why us ================= */}
      <section className="border-t border-ink/8 bg-beige/40 py-24 sm:py-28">
        <div className="mx-auto max-w-[1360px] px-[clamp(18px,4.2vw,56px)]">
          <div className="mb-14 max-w-2xl">
            <p className="section-eyebrow">لماذا مكتب الأستاذة {SITE.nameAr}</p>
            <h2 className="mt-4 text-balance text-3xl font-bold leading-[1.4] text-wine sm:text-4xl">
              وضوح حين تكون القرارات صعبة، وقوة حين تكون الحقوق على المحك.
            </h2>
            <p className="mt-5 text-[15px] leading-8 text-ink-soft">
              أربعة معايير احترافية تحكم منهجيتنا في قراءة الملفات، تحرير العقود،
              والمرافعة أمام القضاء.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_US.map((w) => (
              <div
                key={w.n}
                className="card-lift group relative overflow-hidden rounded-2xl border border-ink/10 bg-white/80 p-7"
              >
                {/* decorative watermark: generated by CSS, so it is not page text */}
                <span
                  aria-hidden="true"
                  data-n={w.n}
                  className="numeral font-display text-4xl italic text-gold/35 transition-colors duration-300 before:content-[attr(data-n)] group-hover:text-gold"
                />
                <h3 className="mt-5 text-lg font-bold text-wine">{w.title}</h3>
                <p className="mt-3 text-[13px] leading-7 text-ink-soft">
                  {w.text}
                </p>
                <div className="gold-rule mt-6" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= Method ================= */}
      <section className="border-y border-ink/8 bg-cream py-24 sm:py-28">
        <div className="mx-auto max-w-[1360px] px-[clamp(18px,4.2vw,56px)]">
          <div className="mb-16 max-w-2xl">
            <p className="section-eyebrow">منهجيتنا</p>
            <h2 className="mt-4 text-balance text-3xl font-bold leading-[1.4] text-wine sm:text-4xl">
              لا نتعجل الإجابة، بل نمنح الأولوية للفهم العميق والتشخيص الدقيق.
            </h2>
          </div>
          <ol className="relative grid gap-10 lg:grid-cols-5 lg:gap-6">
            {METHOD.map((m) => (
              <li key={m.n} className="group relative ps-14 lg:ps-0 lg:pt-16">
                <span className="numeral absolute start-0 top-0 flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 bg-beige/70 text-sm font-bold text-gold-deep shadow-sm transition-all duration-300 group-hover:bg-gold group-hover:text-wine-deep">
                  {m.n}
                </span>
                <h3 className="text-lg font-bold text-wine">{m.title}</h3>
                <p className="mt-2 text-[13px] leading-7 text-ink-soft">
                  {m.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ================= Blog preview ================= */}
      <section className="bg-beige/45 py-24 sm:py-28">
        <div className="mx-auto max-w-[1360px] px-[clamp(18px,4.2vw,56px)]">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="section-eyebrow">المعرفة القانونية</p>
              <h2 className="mt-4 text-balance text-3xl font-bold leading-[1.4] text-wine sm:text-4xl">
                قراءات استباقية في القانون، لدرء النزاع قبل وقوعه.
              </h2>
              <p className="mt-3 text-sm leading-7 text-ink-soft">
                مقالات وتحليلات عملية بقلم الأستاذة عبير الواعر في القانون المدني،
                العقاري، التجاري، الأحوال الشخصية، المادة الجناحية والجنائية،
                تحرير العقود، والأنظمة الأساسية للشركات.
              </p>
            </div>
            <Link
              href="/blog"
              className="link-underline text-sm font-semibold text-gold-deep"
            >
              تصفح جميع القراءات القانونية ←
            </Link>
          </div>

          <Suspense fallback={<LatestPostsSkeleton />}>
            <LatestPosts />
          </Suspense>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="on-dark relative overflow-hidden bg-wine-deep py-24">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -bottom-32 end-1/4 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <p className="section-eyebrow">تحدث مع المحامية</p>
          <h2 className="mt-5 text-balance text-3xl font-bold leading-[1.4] text-on-wine sm:text-4xl">
            عندما تتخذ مسألتك بعدًا قانونيًا، نقف إلى جانبك بثبات.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[15px] leading-8 text-on-wine-faint">
            سواء كنت بصدد تحرير عقد أو نظام أساسي لشركتك، أو تواجه نزاعًا مدنيًا
            أو عقاريًا أو تجاريًا أو شخصيًا أو جزائيًا؛ احجز موعدك اليوم لتقييم
            مركزك القانوني بدقة.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href="/booking"
              className="rounded-sm bg-gold px-8 py-4 text-sm font-bold text-wine-deep transition-all hover:bg-gold-soft hover:shadow-[0_14px_44px_-12px_rgba(197,159,88,0.85)]"
            >
              احجز موعدًا الآن
            </Link>
            <a
              href={SITE.phoneHref}
              dir="ltr"
              className="numeral rounded-sm border border-on-wine/25 px-8 py-4 text-sm font-semibold text-on-wine transition-all hover:border-gold hover:text-gold"
            >
              {SITE.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
