import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogPostReader from "@/components/views/BlogPostReader";
import { getDictionary, isWesternLocale } from "@/lib/i18n";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isWesternLocale(locale)) notFound();
  const dict = getDictionary(locale);
  return {
    title: dict.blog.metaTitle,
    robots: { index: false, follow: false },
  };
}

export default async function LocalizedBlogPostReaderPage({ params }: Props) {
  const { locale } = await params;
  if (!isWesternLocale(locale)) notFound();
  return <BlogPostReader locale={locale} />;
}
