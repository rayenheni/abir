import { notFound } from "next/navigation";
import { desc, eq } from "drizzle-orm";
import type { Metadata } from "next";
import Link from "next/link";
import { db } from "@/db";
import { blogPosts } from "@/db/schema";
import { renderBlogContent } from "@/lib/markdown";
import { SITE } from "@/lib/content";
import { OG_IMAGE, articleJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";

export const dynamic = "force-dynamic";

const dateFmt = new Intl.DateTimeFormat("ar-u-nu-latn", {
  year: "numeric",
  month: "long",
  day: "numeric",
});

async function getPost(slug: string) {
  const rows = await db
    .select()
    .from(blogPosts)
    .where(eq(blogPosts.slug, slug))
    .limit(1);
  return rows[0] ?? null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  // Unpublished drafts must not leak their title through the metadata.
  if (!post || !post.published) {
    return { title: "المقال غير موجود", robots: { index: false, follow: false } };
  }
  const url = `/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      url,
      publishedTime: new Date(post.publishedAt).toISOString(),
      authors: [post.author],
      section: post.category,
      images: post.image ? [{ url: post.image, alt: post.title }] : [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [post.image ?? OG_IMAGE.url],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post || !post.published) notFound();

  const related = await db
    .select()
    .from(blogPosts)
    .where(eq(blogPosts.published, true))
    .orderBy(desc(blogPosts.publishedAt))
    .limit(4);
  const relatedPosts = related.filter((p) => p.id !== post.id).slice(0, 3);

  return (
    <>
      <JsonLd data={articleJsonLd(post)} />

      {/* article hero */}
      <section className="on-dark relative overflow-hidden bg-wine-deep pb-16 pt-36 sm:pt-44">
        <div className="pointer-events-none absolute -top-24 end-[-8%] h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
        <div className="relative mx-auto max-w-3xl px-6">
          <nav className="rise mb-8 flex items-center gap-2 text-xs text-on-wine-faint">
            <Link href="/" className="hover:text-gold">
              الرئيسية
            </Link>
            <span className="text-gold/60">‹</span>
            <Link href="/blog" className="hover:text-gold">
              المعرفة القانونية
            </Link>
            <span className="text-gold/60">‹</span>
            <span className="text-gold-soft">{post.category}</span>
          </nav>
          <span className="rise inline-block rounded-full border border-gold/40 px-4 py-1.5 text-[11px] font-semibold text-gold-soft">
            {post.category}
          </span>
          <h1 className="rise rise-1 mt-6 text-balance text-3xl font-bold leading-[1.5] text-on-wine sm:text-4xl sm:leading-[1.45]">
            {post.title}
          </h1>
          <div className="rise rise-2 numeral mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-on-wine-faint">
            <span className="font-semibold text-gold-soft">{post.author}</span>
            <span className="h-1 w-1 rounded-full bg-gold/70" />
            <time dateTime={new Date(post.publishedAt).toISOString()}>
              {dateFmt.format(new Date(post.publishedAt))}
            </time>
            <span className="h-1 w-1 rounded-full bg-gold/70" />
            <span>{post.readMinutes} دقائق قراءة</span>
          </div>
        </div>
      </section>

      {/* cover image */}
      {post.image && (
        <div className="mx-auto mt-8 max-w-4xl px-6">
          <div className="overflow-hidden rounded-3xl border border-ink/10 shadow-[var(--shadow-lg)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.image}
              alt={post.title}
              decoding="async"
              className="h-[280px] w-full object-cover sm:h-[400px]"
            />
          </div>
        </div>
      )}

      {/* body */}
      <article className="mx-auto max-w-3xl px-6 py-16">
        <div className="prose-law text-[15px]">
          {renderBlogContent(post.content)}
        </div>

        {/* disclaimer */}
        <div className="mt-12 rounded-2xl border border-gold/30 bg-gold/8 p-6 text-[13px] leading-7 text-ink-soft">
          <strong className="text-wine">تنويه مهني:</strong> هذه القراءة القانونية
          مخصصة لأغراض التثقيف القانوني العام ولا تغني عن الاستشارة القانونية
          المباشرة؛ فلكل ملف وقائعه ومؤيداته الخاصة التي تستوجب فحصًا مستقلًا.
        </div>

        {/* author card */}
        <div className="mt-12 flex flex-wrap items-center gap-5 rounded-3xl border border-ink/10 bg-white/80 p-7 shadow-[var(--shadow-card)]">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-wine font-display text-2xl font-bold text-gold">
            ع.و
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-bold text-wine">{SITE.lawyerTitleAr}</p>
            <p className="mt-1 text-xs leading-6 text-ink-soft">
              محامية ومستشارة قانونية منذ عام 2010، مؤسِّسة {SITE.firmNameAr}.
              متخصصة في القضايا المدنية والعقارية والتجارية والشخصية والجناحية
              والجنائية، وتحرير العقود والأنظمة الأساسية للشركات.
            </p>
          </div>
          <Link
            href="/booking"
            className="rounded-full bg-wine px-6 py-3 text-xs font-bold text-on-wine transition-colors hover:bg-wine-soft"
          >
            استشيري / استشر المكتب
          </Link>
        </div>
      </article>

      {/* related */}
      {relatedPosts.length > 0 && (
        <section className="border-t border-ink/8 bg-beige/50 py-16">
          <div className="mx-auto max-w-[1360px] px-[clamp(18px,4.2vw,56px)]">
            <h2 className="mb-8 text-xl font-bold text-wine">
              قراءات قانونية ذات صلة
            </h2>
            <div className="grid gap-5 md:grid-cols-3">
              {relatedPosts.map((p) => (
                <Link
                  key={p.id}
                  href={`/blog/${p.slug}`}
                  className="card-lift group rounded-2xl border border-ink/10 bg-white/80 p-6"
                >
                  <span className="text-[11px] font-semibold text-gold-deep">
                    {p.category}
                  </span>
                  <h3 className="mt-2 font-bold leading-7 text-wine transition-colors group-hover:text-gold-deep">
                    {p.title}
                  </h3>
                  <p className="numeral mt-3 text-[11px] text-ink-faint">
                    {dateFmt.format(new Date(p.publishedAt))} · {p.readMinutes}{" "}
                    دقائق قراءة
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
