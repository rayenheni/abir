import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Arrow from "@/components/Arrow";
import { SITE } from "@/lib/content";
import { BTN_GOLD, WRAP } from "@/lib/ui";
import portrait from "@/assets/lawyer-portrait.jpg";

export const metadata: Metadata = {
  title: "عن المكتب والأستاذة عبير الواعر",
  description:
    "تعرّف على مكتب الأستاذة المحامية عبير الواعر للمحاماة والاستشارات القانونية — خبرة مهنية راسخة منذ عام 2010 في القضايا المدنية والعقارية والتجارية والشخصية والجناحية والجنائية وتحرير العقود والأنظمة الأساسية للشركات.",
  alternates: { canonical: "/about" },
};

const COMMITMENTS = [
  "رأي صريح يضعك أمام حقيقة مركزك القانوني وفرص النجاح.",
  `إشراف شخصي من الأستاذة ${SITE.nameAr} على كل ملف.`,
  "سرّية مهنية مطلقة تحيط بكل وثيقة ومعلومة.",
  "متابعة مستمرة للملف إلى حين استيفاء الحقوق.",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumb="عن المكتب"
        title={SITE.lawyerTitleAr}
        description="محامية ومستشارة قانونية ومؤسِّسة المكتب، تمارس منذ عام 2010."
      />

      <section className={`${WRAP} py-16 sm:py-24`}>
        <div className="grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Image
            src={portrait}
            alt={SITE.lawyerTitleAr}
            placeholder="blur"
            preload
            fetchPriority="high"
            sizes="(min-width: 1024px) 440px, calc(100vw - 36px)"
            className="order-last aspect-[4/5] w-full max-w-[440px] rounded-sm object-cover object-top ring-1 ring-ink/10 lg:order-none"
          />

          <div>
            <div className="space-y-6 text-[17px] leading-9 text-ink-soft">
              <p>
                باشرت الأستاذة {SITE.nameAr} مهنة المحاماة منذ عام 2010. تترافع
                في القضايا المدنية والعقارية والتجارية، وفي قضايا الأحوال
                الشخصية، وتؤازر موكليها في القضايا الجناحية والجنائية.
              </p>
              <p>
                وإلى جانب العمل القضائي، تعنى بالقانون الوقائي: تحرير العقود
                والنظام الأساسي للشركات، لأن العقد المحكم يحسم الخلاف قبل أن
                يصل إلى المحكمة.
              </p>
            </div>

            <h2 className="mt-12 text-sm font-bold text-gold-deep">كيف نعمل</h2>
            <ul className="mt-4 divide-y divide-ink/15 border-y border-ink/15">
              {COMMITMENTS.map((item) => (
                <li
                  key={item}
                  className="py-4 text-[15px] leading-8 text-ink-soft"
                >
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link href="/booking" className={BTN_GOLD}>
                احجز موعد استشارة
              </Link>
              <Link
                href="/contact"
                className="link-underline text-sm font-semibold text-gold-deep"
              >
                أو راسلنا <Arrow />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
