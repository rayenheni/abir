import type { MetadataRoute } from "next";
import { getPublishedArticles } from "@/lib/articles";
import { getSiteUrl } from "@/lib/site";

export const dynamic = "force-static";

// The static export includes curated articles. Runtime admin posts are served by the API.
const PAGES: {
  path: string;
  priority: number;
  changeFrequency: "weekly" | "monthly" | "yearly";
}[] = [
  { path: "", priority: 1, changeFrequency: "weekly" },
  { path: "/services", priority: 0.9, changeFrequency: "monthly" },
  { path: "/blog", priority: 0.8, changeFrequency: "weekly" },
  { path: "/booking", priority: 0.8, changeFrequency: "yearly" },
  { path: "/about", priority: 0.7, changeFrequency: "yearly" },
  { path: "/contact", priority: 0.7, changeFrequency: "yearly" },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = getSiteUrl();

  const pages: MetadataRoute.Sitemap = PAGES.map((page) => ({
    url: `${base}${page.path}`,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));

  const posts = await getPublishedArticles("ar");

  return [
    ...pages,
    ...["fr", "en"].flatMap((locale) =>
      PAGES.map((page) => ({
        url: `${base}/${locale}${page.path}`,
        changeFrequency: page.changeFrequency,
        priority: page.priority,
      }))
    ),
    ...posts.flatMap((post) => [
      {
        url: `${base}/blog/${post.slug}`,
        lastModified: post.publishedAt,
        changeFrequency: "yearly" as const,
        priority: 0.6,
      },
      {
        url: `${base}/fr/blog/${post.slug}`,
        lastModified: post.publishedAt,
        changeFrequency: "yearly" as const,
        priority: 0.6,
      },
      {
        url: `${base}/en/blog/${post.slug}`,
        lastModified: post.publishedAt,
        changeFrequency: "yearly" as const,
        priority: 0.6,
      },
    ]),
  ];
}
