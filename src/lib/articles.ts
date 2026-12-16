import type { SiteLocale } from "./i18n";
import { localeHref } from "./i18n";
import { CURATED_ARTICLES } from "./curated-articles";

export { CURATED_ARTICLES } from "./curated-articles";

export type LocalizedBlogPost = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  readMinutes: number;
  published: boolean;
  image: string | null;
  content: string;
  publishedAt: Date | string;
  isOriginalArabicOnly?: boolean;
  /** Curated articles are part of the static export and have clean detail URLs. */
  isCurated?: boolean;
};

export function getPublishedArticles(
  locale: SiteLocale,
  limit?: number
): LocalizedBlogPost[] {
  const articles = CURATED_ARTICLES.map((item) => {
    const translation = item[locale];
    return {
      id: item.id,
      slug: item.slug,
      title: translation.title,
      excerpt: translation.excerpt,
      category: translation.category,
      author: translation.author,
      readMinutes: translation.readMinutes,
      published: true,
      image: item.image,
      content: translation.content,
      publishedAt: new Date(item.publishedAt),
      isOriginalArabicOnly: false,
      isCurated: true,
    };
  });
  return limit ? articles.slice(0, limit) : articles;
}

export function getPublishedArticleBySlug(
  slug: string,
  locale: SiteLocale
): LocalizedBlogPost | null {
  const item = CURATED_ARTICLES.find((article) => article.slug === slug);
  if (!item) return null;
  const translation = item[locale];
  return {
    id: item.id,
    slug: item.slug,
    title: translation.title,
    excerpt: translation.excerpt,
    category: translation.category,
    author: translation.author,
    readMinutes: translation.readMinutes,
    published: true,
    image: item.image,
    content: translation.content,
    publishedAt: new Date(item.publishedAt),
    isOriginalArabicOnly: false,
    isCurated: true,
  };
}

export function articleHref(post: Pick<LocalizedBlogPost, "slug" | "isCurated">, locale: SiteLocale) {
  if (post.isCurated) return localeHref(locale, `/blog/${post.slug}`);
  return `${localeHref(locale, "/blog/read")}?slug=${encodeURIComponent(post.slug)}`;
}
