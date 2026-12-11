import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogView from "@/components/views/BlogView";
import { getDictionary, isWesternLocale } from "@/lib/i18n";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isWesternLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return {
    title: dict.blog.metaTitle,
    description: dict.blog.metaDescription,
    alternates: {
      canonical: `/${locale}/blog`,
      languages: { ar: "/blog", fr: "/fr/blog", en: "/en/blog" },
    },
    openGraph: {
      locale: dict.ogLocale,
      title: `${dict.blog.metaTitle} | ${dict.firm.firmName}`,
      description: dict.blog.metaDescription,
      url: `/${locale}/blog`,
    },
  };
}

export default async function LocalizedBlogPage({ params }: Props) {
  const { locale } = await params;
  if (!isWesternLocale(locale)) notFound();
  return <BlogView locale={locale} />;
}
