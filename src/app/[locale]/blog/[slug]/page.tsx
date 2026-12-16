import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogPostView from "@/components/views/BlogPostView";
import { CURATED_ARTICLES, getPublishedArticleBySlug } from "@/lib/articles";
import { getDictionary, isWesternLocale } from "@/lib/i18n";
import { OG_IMAGE } from "@/lib/seo";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return CURATED_ARTICLES.map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isWesternLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const post = await getPublishedArticleBySlug(slug, locale);

  if (!post || !post.published) {
    return {
      title: dict.blog.notFoundTitle,
      robots: { index: false, follow: false },
    };
  }

  const url = `/${locale}/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: url,
      languages: {
        ar: `/blog/${post.slug}`,
        fr: `/fr/blog/${post.slug}`,
        en: `/en/blog/${post.slug}`,
      },
    },
    openGraph: {
      locale: dict.ogLocale,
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

export default async function LocalizedBlogPostPage({ params }: Props) {
  const { locale, slug } = await params;
  if (!isWesternLocale(locale)) notFound();
  return <BlogPostView slug={slug} locale={locale} />;
}
