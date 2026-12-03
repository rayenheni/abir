import type { Metadata } from "next";
import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { blogPosts } from "@/db/schema";
import PageHero from "@/components/PageHero";
import BlogList from "@/components/BlogList";
import Link from "next/link";
import { SITE } from "@/lib/content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "المعرفة القانونية",
  description:
    "قراءات وتحليلات قانونية بقلم الأستاذة المحامية عبير الواعر في القانون المدني، العقاري، التجاري، الأحوال الشخصية، القضايا الجناحية والجنائية، تحرير العقود، والنظام الأساسي للشركات.",
  alternates: { canonical: "/blog" },
};

export default async function BlogPage() {
  const posts = await db
    .select()
    .from(blogPosts)
    .where(eq(blogPosts.published, true))
    .orderBy(desc(blogPosts.publishedAt));

  return (
    <>
      <PageHero
        crumb="المعرفة القانونية"
        eyebrow="المعرفة القانونية · بقلم الأستاذة عبير الواعر"
        title="قراءات استباقية في القانون، لدرء النزاع قبل وقوعه."
        description="تحليلات رصينة، مستجدات تشريعية، وأدلة تطبيقية مستخلصة من خبرة المكتب منذ عام 2010؛ صيغت بلغة واضحة تخدم أصحاب الحقوق والمؤسسات والباحثين."
      />

      <section className="mx-auto max-w-[1360px] px-[clamp(18px,4.2vw,56px)] py-20">
        <BlogList posts={posts} />
      </section>

      {/* CTA */}
      <section className="border-t border-ink/8 bg-beige/55 py-16">
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-6 px-[clamp(18px,4.2vw,56px)]">
          <div>
            <h2 className="text-xl font-bold text-wine">
              هل لديك مسألة قانونية أو عقد ترغب في مراجعته؟
            </h2>
            <p className="mt-2 text-sm text-ink-soft">
              تواصل مباشرة مع {SITE.firmNameAr} للحصول على تقييم قانوني دقيق
              لموقفك.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/booking"
              className="rounded-full bg-gold px-7 py-3.5 text-sm font-bold text-wine-deep transition-all hover:bg-gold-soft"
            >
              احجز موعدًا
            </Link>
            <Link
              href="/contact"
              className="rounded-full bg-wine px-7 py-3.5 text-sm font-bold text-on-wine transition-all hover:bg-wine-soft"
            >
              أرسل استفسارك
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
