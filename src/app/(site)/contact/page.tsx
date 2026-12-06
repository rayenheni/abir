import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import LegalIcon from "@/components/LegalIcon";
import InquiryForm from "@/components/forms/InquiryForm";
import { SITE } from "@/lib/content";

export const metadata: Metadata = {
  title: "تواصل معنا",
  description:
    "تواصل مع مكتب الأستاذة المحامية عبير الواعر للمحاماة والاستشارات القانونية. اعرض مسألتك المدنية أو العقارية أو التجارية أو الشخصية أو الجزائية أو طلب تحرير عقد أو نظام أساسي للشركات.",
  alternates: { canonical: "/contact" },
};

const FAQ = [
  {
    q: "كيف تتم دراسة الملف في الاستشارة الأولى؟",
    a: "تطّلع الأستاذة عبير الواعر على وقائع مسألتك والوثائق المتوفرة لديك، وتقدّم لك تشخيصًا قانونيًا صريحًا يوضح مركزك القانوني، فرص النجاح، والمسار الإجرائي أو التعاقدي الأنسب.",
  },
  {
    q: "ما المدة المتوقعة للرد على الرسائل والاستفسارات؟",
    a: "نعاود التواصل بشأن كافة الرسائل الواردة خلال 24 ساعة في أيام العمل، وتُعطى الأولوية القصوى للملفات المرتبطة بآجال طعن أو استدعاءات قضائية قريبة.",
  },
  {
    q: "هل يمكن تكليف المكتب بتحرير عقود أو النظام الأساسي للشركات عن بُعد؟",
    a: "نعم، نؤمّن خدمة صياغة ومراجعة العقود وتحرير القوانين والأنظمة الأساسية للشركات ومحاضر الجلسات عن بُعد، مع عقد اجتماعات مرئية لمناقشة كافة البنود قبل الصياغة النهائية.",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumb="تواصل معنا"
        eyebrow="تواصل مع المكتب"
        title="اعرض مسألتك القانونية… ودع التكييف والصياغة علينا."
        description={`سجّل تفاصيل مسألتك أو طلبك التعاقدي، وسيتواصل معك ${SITE.firmNameAr} لتحديد المسار القانوني الأمثل بسرّية مهنية تامة.`}
      />

      <section className="mx-auto max-w-[1360px] px-[clamp(18px,4.2vw,56px)] py-20">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          {/* form */}
          <div className="rounded-3xl border border-ink/10 bg-white/70 p-7 shadow-[var(--shadow-card)] sm:p-10">
            <h2 className="text-xl font-bold text-wine">أرسل تفاصيل مسألتك</h2>
            <p className="mb-8 mt-2 text-sm text-ink-soft">
              جميع البيانات والوثائق المرسلة محمية بواجب السرّية المهنية للمحامي.
            </p>
            <InquiryForm />
          </div>

          {/* info column */}
          <div className="space-y-5">
            <div className="on-dark relative overflow-hidden rounded-3xl bg-wine p-8">
              <div className="pointer-events-none absolute -top-16 end-0 h-48 w-48 rounded-full bg-gold/15 blur-2xl" />
              <h3 className="relative text-lg font-bold text-on-wine">
                بيانات التواصل المباشر
              </h3>
              <ul className="relative mt-6 space-y-5 text-sm">
                <li className="flex items-start gap-3">
                  <LegalIcon name="phone" className="mt-0.5 h-[18px] w-[18px] shrink-0 text-gold" />
                  <a
                    href={SITE.phoneHref}
                    dir="ltr"
                    className="numeral text-on-wine transition-colors hover:text-gold"
                  >
                    {SITE.phone}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <LegalIcon name="mail" className="mt-0.5 h-[18px] w-[18px] shrink-0 text-gold" />
                  <a
                    href={`mailto:${SITE.email}`}
                    className="text-on-wine transition-colors hover:text-gold"
                  >
                    {SITE.email}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <LegalIcon name="pin" className="mt-0.5 h-[18px] w-[18px] shrink-0 text-gold" />
                  <span className="leading-7 text-on-wine/90">
                    {SITE.address}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <LegalIcon name="clock" className="mt-0.5 h-[18px] w-[18px] shrink-0 text-gold" />
                  <span className="leading-6 text-on-wine/90">
                    {SITE.hours}
                  </span>
                </li>
              </ul>
              <a
                href={SITE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="relative mt-8 block rounded-full bg-gold px-6 py-3.5 text-center text-sm font-bold text-wine-deep transition-colors hover:bg-gold-soft"
              >
                التواصل المباشر عبر واتساب
              </a>
            </div>

            {/* office card */}
            <div className="relative overflow-hidden rounded-3xl border border-ink/10 bg-beige">
              <div
                className="flex h-56 items-center justify-center px-6"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(156,116,54,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(156,116,54,0.12) 1px, transparent 1px)",
                  backgroundSize: "26px 26px",
                }}
              >
                <div className="text-center">
                  <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-wine font-display text-sm font-bold text-gold shadow-lg">
                    ع.و
                  </span>
                  <p className="mt-3 text-xs font-bold text-wine">
                    {SITE.firmNameAr}
                  </p>
                  <p className="mt-1 text-[11px] text-ink-faint">
                    {SITE.address}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-ink/8 bg-beige/50 py-20">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="mb-10 text-center text-2xl font-bold text-wine">
            أسئلة متكررة قبل التواصل
          </h2>
          <div className="space-y-4">
            {FAQ.map((f) => (
              <details
                key={f.q}
                className="group rounded-2xl border border-ink/10 bg-white/80 px-6 py-5 open:border-gold/50"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-wine">
                  {f.q}
                  <span className="text-gold-deep transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 text-[13px] leading-7 text-ink-soft">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
