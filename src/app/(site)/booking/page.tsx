import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import BookingForm from "@/components/forms/BookingForm";
import { SITE } from "@/lib/content";

export const metadata: Metadata = {
  title: "احجز موعد استشارة",
  description:
    "احجز موعد استشارتك القانونية مع مكتب الأستاذة المحامية عبير الواعر في القضايا المدنية أو العقارية أو التجارية أو الشخصية أو الجناحية والجنائية أو تحرير العقود والأنظمة الأساسية للشركات.",
  alternates: { canonical: "/booking" },
};

export default function BookingPage() {
  return (
    <>
      <PageHero
        crumb="احجز موعدًا"
        title="احجز موعد استشارة"
        description="اختر المجال والموعد المناسبين، وسيؤكد لك المكتب الحجز."
      />

      <section className="mx-auto max-w-[1180px] px-[clamp(18px,4.2vw,56px)] py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          {/* form card */}
          <div className="rounded-3xl border border-ink/10 bg-white/60 p-7 shadow-[var(--shadow-card)] sm:p-10">
            <h2 className="text-xl font-bold text-wine">نموذج الحجز</h2>
            <p className="mt-2 mb-8 text-sm text-ink-soft">
              الحقول المعلّمة بـ <span className="text-gold-deep">*</span>{" "}
              مطلوبة. جميع البيانات تُعامل بسرية تامة.
            </p>
            <BookingForm />
          </div>

          {/* side info */}
          <div className="on-dark h-fit rounded-3xl bg-wine p-8">
            <h3 className="text-base font-bold text-on-wine">
              تفضّل التواصل المباشر؟
            </h3>
            <p className="mt-2 text-xs leading-6 text-on-wine-faint">
              {SITE.hours}
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <a
                href={SITE.phoneHref}
                dir="ltr"
                className="numeral rounded-full border border-on-wine/25 px-6 py-3 text-center text-sm font-semibold text-on-wine transition-colors hover:border-gold hover:text-gold"
              >
                {SITE.phone}
              </a>
              <a
                href={SITE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-gold px-6 py-3 text-center text-sm font-bold text-wine-deep transition-colors hover:bg-gold-soft"
              >
                محادثة واتساب
              </a>
            </div>
            <p className="mt-6 border-t border-on-wine/15 pt-5 text-xs leading-6 text-on-wine-faint">
              لأمر عاجل (جلسة قريبة أو أمر مؤقت)، اذكر ذلك في وصف المسألة
              واتصل مباشرة.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}