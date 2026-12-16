import type { Metadata } from "next";
import BlogView from "@/components/views/BlogView";
import { getDictionary } from "@/lib/i18n";

const dict = getDictionary("ar");

export const metadata: Metadata = {
  title: dict.blog.metaTitle,
  description: dict.blog.metaDescription,
  alternates: {
    canonical: "/blog",
    languages: { ar: "/blog", fr: "/fr/blog", en: "/en/blog" },
  },
};

export default function BlogPage() {
  return <BlogView locale="ar" />;
}
