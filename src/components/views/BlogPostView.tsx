import { notFound } from "next/navigation";
import { getPublishedArticleBySlug, getPublishedArticles } from "@/lib/articles";
import type { SiteLocale } from "@/lib/i18n";
import LiveBlogPostClient from "@/components/views/LiveBlogPostClient";

export default async function BlogPostView({
  slug,
  locale = "ar",
}: {
  slug: string;
  locale?: SiteLocale;
}) {
  const post = await getPublishedArticleBySlug(slug, locale);
  if (!post || !post.published) notFound();

  const allPublished = await getPublishedArticles(locale, 4);
  const relatedPosts = allPublished.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <LiveBlogPostClient
      initialPost={{
        ...post,
        publishedAt: new Date(post.publishedAt).toISOString(),
      }}
      relatedPosts={relatedPosts.map((item) => ({
        ...item,
        publishedAt: new Date(item.publishedAt).toISOString(),
      }))}
      locale={locale}
    />
  );
}
