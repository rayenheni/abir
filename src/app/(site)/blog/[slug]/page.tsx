import type { Metadata } from "next";
import BlogPostView from "@/components/views/BlogPostView";
import { CURATED_ARTICLES, getPublishedArticleBySlug } from "@/lib/articles";
import { getDictionary } from "@/lib/i18n";
import { OG_IMAGE } from "@/lib/seo";

const dict = getDictionary("ar");

export function generateStaticParams() {
  return CURATED_ARTICLES.map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedArticleBySlug(slug, "ar");
  if (!post || !post.published) {
    return {
      title: dict.blog.notFoundTitle,
      robots: { index: false, follow: false },
    };
  }
  const url = `/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: url,
      languages: {
        ar: url,
        fr: `/fr${url}`,
        en: `/en${url}`,
      },
    },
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
  return <BlogPostView slug={slug} locale="ar" />;
}
