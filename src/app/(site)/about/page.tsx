import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { PILLARS, SITE, WHY_US } from "@/lib/content";
import portrait from "@/assets/lawyer-portrait.jpg";

export const metadata: Metadata = {
  title: "عن المكتب والأستاذة عبير الواعر",
  description:
    "تعرّف على مكتب الأستاذة المحامية عبير الواعر للمحاماة والاستشارات القانونية — خبرة مهنية راسخة منذ عام 2010 في القضايا المدنية والعقارية والتجارية والشخصية والجناحية والجنائية وتحرير العقود والأنظمة الأساسية للشركات.",
  alternates: { canonical: "/about" },
};

const TIMELINE = [
  {
    year: "2010",
    title: "انطلاق المسيرة المهنية",
    text: "بداية الممارسة المهنية في ميدان المحاماة والترافع أمام المحاكم، وإرساء دعائم المكتب على مبادئ الأمانة، الاستقلالية، ودقة البحث القانوني.",
  },
  {
    year: "2014",
    title: "ترسيخ الخبرة القضائية المتعددة",
    text: "توسيع نطاق الترافع ليشمل النزاعات المدنية والعقارية الدقيقة، قضايا الأحوال الشخصية والتركات، والمؤازرة الفاعلة في القضايا الجناحية والجنائية.",
  },
  {
    year: "2019",
    title: "التخصص في العقود والشركات",
    text: "تطوير قسم خاص لتحرير العقود المدنية والتجارية والعقارية، وصياغة الأنظمة الأساسية للشركات ومرافقة المؤسسات في تأسيسها وهيكلة معاملاتها.",
  },
  {
    year: "2026",
    title: "أكثر من 16 عامًا من الثقة",
    text: "مكتب مرجعي متكامل يوازن بين صلابة المرافعة القضائية وبُعد النظر الاستباقي في الصياغة التعاقدية والاستشارات القانونية.",
  },
];

const CREDENTIALS = [
  "ممارسة مهنية متواصلة في المحاماة منذ عام 2010",
  "الترافع في القضايا المدنية والعقارية والتجارية",
  "تمثيل متخصص في قضايا الأحوال الشخصية والمواريث",
  "مؤازرة ودفاع في القضايا الجناحية والجنائية الكبرى",
  "خبرة دقيقة في تحرير وصياغة العقود والاتفاقيات",
  "إعداد وتحرير النظام الأساسي للشركات وتعديلاته",
];

const COMMITMENTS = [
  "رأي قانوني صريح وواضح يضعك أمام حقيقة مركزك القانوني والمخاطر والخيارات المتاحة.",
  "تواصل مباشر وإشراف شخصي من الأستاذة عبير الواعر على تكييف الملف وصياغة مذكراته وعقوده.",
  "سرّية مهنية مطلقة تحيط بكل وثيقة ومعلومة وتفصيل يُودَع لدى المكتب.",
  "متابعة دؤوبة ومستمرة منذ لحظة استلام الملف وحتى استيفاء الحقوق وتنفيذ الأحكام.",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumb="عن المكتب"
        eyebrow="من نحن · منذ 2010"
        title={`مكتب ${SITE.lawyerTitleAr} للمحاماة والاستشارات القانونية`}
        description="ممارسة قانونية قائمة على الرصانة، الاستقلالية، وإتقان الصياغة والمرافعة؛ أكثر من ستة عشر عامًا في صون الحقوق ومرافقة الأفراد والمؤسسات."
      />

      <section className="mx-auto max-w-[1360px] px-[clamp(18px,4.2vw,56px)] py-24">
        <div className="grid items-start gap-14 lg:grid-cols-[1fr_1.15fr]">
          {/* image */}
          <div className="relative">
            <div className="overflow-hidden rounded-3xl border border-ink/10 shadow-[var(--shadow-lg)]">
              <Image
                src={portrait}
                alt={`${SITE.lawyerTitleAr} في مكتبها`}
                placeholder="blur"
                preload
                fetchPriority="high"
                sizes="(min-width: 1024px) 560px, calc(100vw - 36px)"
                className="h-[420px] w-full object-cover lg:h-[560px]"
              />
            </div>
            <div className="glass-panel absolute -bottom-8 start-6 hidden max-w-xs rounded-2xl p-6 sm:block">
              <p className="numeral font-display text-3xl font-bold text-gold-deep">
                +16
              </p>
              <p className="mt-1 text-sm font-semibold text-wine">
                عامًا من الممارسة المهنية (منذ 2010)
              </p>
              <p className="mt-1 text-xs leading-6 text-ink-soft">
                خبرة متراكمة في التقاضي، الدفاع الجزائي، وتحرير العقود والأنظمة
                الأساسية للشركات.
              </p>
            </div>
          </div>

          {/* bio */}
          <div>
            <p className="section-eyebrow">المؤسِّسة والمحامية</p>
            <h2 className="mt-4 text-balance text-3xl font-bold leading-[1.4] text-wine sm:text-4xl">
              الأستاذة عبير الواعر — ممارسة تدرس المسألة بعمق قبل أن تصدر رأيها.
            </h2>
            <div className="mt-7 space-y-5 text-[15px] leading-8 text-ink-soft">
              <p>
                باشرت الأستاذة المحامية <strong>{SITE.nameAr}</strong> مسيرتها
                المهنية منذ عام <strong>2010</strong>، واضعةً نصب عينيها مبدأً
                ثابتًا: أن المحاماة الحقّة تجمع بين نبل الرسالة وصرامة المنهج.
                وعلى امتداد أكثر من ستة عشر عامًا، بنت سجلًا مهنيًا حافلًا يشمل
                الترافع في القضايا <strong>المدنية والعقارية والتجارية</strong>،
                وقضايا <strong>الأحوال الشخصية</strong>، فضلًا عن المؤازرة
                والدفاع في القضايا <strong>الجناحية والجنائية</strong>.
              </p>
              <p>
                وإلى جانب العمل القضائي أمام مختلف درجات المحاكم، أولت الأستاذة{" "}
                {SITE.nameAr} عناية خاصة للقانون الوقائي من خلال التخصص الدقيق في{" "}
                <strong>تحرير العقود</strong> المدنية والتجارية والعقارية، و
                <strong>تحرير النظام الأساسي للشركات</strong> ومواكبة هيكلة
                المؤسسات؛ إيمانًا منها بأن العقد المحكم والنظام الأساسي المتقن
                يحسمان مواطن الخلاف قبل أن تتحول إلى منازعات قضائية مكلفة.
              </p>
              <p>
                تؤمن الأستاذة {SITE.nameAr} بأن الموكل الواعي بحقيقة مركزه
                القانوني يتخذ قرارات أصلب وأحكم؛ لذلك تشرف شخصيًا على تشخيص كل
                ملف، وبناء حججه القانونية، ومصارحة الموكل بفرص النجاح والمسارات
                الأنسب لتحقيق مصلحته.
              </p>
            </div>

            <div className="mt-9 grid gap-3 sm:grid-cols-2">
              {CREDENTIALS.map((c) => (
                <div
                  key={c}
                  className="flex items-center gap-3 rounded-xl border border-ink/10 bg-white/75 px-4 py-3.5 text-[13px] font-medium text-ink-soft"
                >
                  <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-gold/15 text-[11px] text-gold-deep">
                    ✓
                  </span>
                  {c}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* commitments split section */}
      <section className="border-y border-ink/8 bg-beige/55 py-20">
        <div className="mx-auto grid max-w-[1360px] gap-12 px-[clamp(18px,4.2vw,56px)] lg:grid-cols-[0.95fr_1.25fr]">
          <div>
            <p className="section-eyebrow">التزاماتنا تجاهك</p>
            <h2 className="mt-4 text-2xl font-bold leading-[1.45] text-wine sm:text-3xl">
              اسمنا هو معيار عملنا في كل ملف وعقد.
            </h2>
            <p className="mt-4 font-display text-xl italic text-gold-deep">
              «{SITE.slogan}»
            </p>
          </div>
          <ul className="space-y-4">
            {COMMITMENTS.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-4 rounded-2xl border border-ink/10 bg-white/80 p-5"
              >
                <span className="numeral font-display text-xl italic text-gold-deep">
                  0{idx + 1}
                </span>
                <p className="text-sm leading-7 text-ink-soft">{item}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* pillars */}
      <section className="mx-auto max-w-[1360px] px-[clamp(18px,4.2vw,56px)] py-20">
        <div className="mb-12 max-w-xl">
          <p className="section-eyebrow">ثوابت الممارسة</p>
          <h2 className="mt-4 text-2xl font-bold leading-[1.45] text-wine sm:text-3xl">
            أربعة مرتكزات راسخة تحكم كل ملف يدخل المكتب.
          </h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p, i) => (
            <div
              key={p.title}
              className="card-lift rounded-2xl border border-ink/10 bg-white/75 p-6"
            >
              <span className="numeral font-display text-xl italic text-gold-deep">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-bold text-wine">{p.title}</h3>
              <p className="mt-2 text-[13px] leading-7 text-ink-soft">
                {p.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* timeline */}
      <section className="border-t border-ink/8 bg-beige/40 py-24">
        <div className="mx-auto max-w-[1360px] px-[clamp(18px,4.2vw,56px)]">
          <div className="mb-14 max-w-xl">
            <p className="section-eyebrow">المسيرة المهنية (2010 – 2026)</p>
            <h2 className="mt-4 text-3xl font-bold leading-[1.4] text-wine">
              محطة بعد محطة… ستة عشر عامًا من العمل القانوني المتقن.
            </h2>
          </div>
          <div className="relative grid gap-10 lg:grid-cols-4 lg:gap-6">
            {TIMELINE.map((t) => (
              <div
                key={t.year}
                className="group relative ps-16 lg:ps-0 lg:pt-16"
              >
                <span className="numeral absolute start-0 top-0 flex h-12 w-14 items-center justify-center rounded-full border border-gold/50 bg-cream text-xs font-bold text-gold-deep transition-all group-hover:bg-gold group-hover:text-wine-deep">
                  {t.year}
                </span>
                <h3 className="text-lg font-bold text-wine">{t.title}</h3>
                <p className="mt-2 text-[13px] leading-7 text-ink-soft">
                  {t.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* quote + cta */}
      <section className="on-dark bg-wine py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <p className="font-display text-3xl italic leading-relaxed text-gold-soft sm:text-4xl">
            «الحجة المتينة لا تصنعها كثرة الكلام، بل دقة الفهم، وصواب التكييف،
            وإحكام الصياغة.»
          </p>
          <p className="mt-6 text-sm font-semibold text-on-wine">
            — {SITE.lawyerTitleAr}، مؤسِّسة المكتب
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/booking"
              className="rounded-full bg-gold px-8 py-4 text-sm font-bold text-wine-deep transition-all hover:bg-gold-soft"
            >
              احجز موعد استشارة
            </Link>
            <Link
              href="/services"
              className="rounded-full border border-on-wine/25 px-8 py-4 text-sm font-semibold text-on-wine transition-all hover:border-gold hover:text-gold"
            >
              استعراض مجالات الاختصاص
            </Link>
          </div>
        </div>
      </section>

      {/* why us compact */}
      <section className="mx-auto max-w-[1360px] px-[clamp(18px,4.2vw,56px)] py-20">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_US.map((w) => (
            <div
              key={w.n}
              className="rounded-2xl border border-ink/10 bg-white/75 p-6"
            >
              {/* decorative watermark: generated by CSS, so it is not page text */}
              <span
                aria-hidden="true"
                data-n={w.n}
                className="numeral font-display text-2xl italic text-gold/45 before:content-[attr(data-n)]"
              />
              <h3 className="mt-3 font-bold text-wine">{w.title}</h3>
              <p className="mt-2 text-[13px] leading-7 text-ink-soft">
                {w.text}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
