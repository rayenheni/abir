import type { Metadata } from "next";
import { notFound } from "next/navigation";
import HomeView from "@/components/views/HomeView";
import { getDictionary, isWesternLocale } from "@/lib/i18n";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isWesternLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return {
    title: { absolute: dict.home.metaTitle },
    description: dict.home.metaDescription,
    alternates: {
      canonical: `/${locale}`,
      languages: { ar: "/", fr: "/fr", en: "/en" },
    },
    openGraph: {
      locale: dict.ogLocale,
      title: dict.home.metaTitle,
      description: dict.home.metaDescription,
      url: `/${locale}`,
    },
  };
}

export default async function LocalizedHomePage({ params }: Props) {
  const { locale } = await params;
  if (!isWesternLocale(locale)) notFound();
  return <HomeView locale={locale} />;
}
