import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AboutView from "@/components/views/AboutView";
import { getDictionary, isWesternLocale } from "@/lib/i18n";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isWesternLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return {
    title: dict.about.metaTitle,
    description: dict.about.metaDescription,
    alternates: {
      canonical: `/${locale}/about`,
      languages: { ar: "/about", fr: "/fr/about", en: "/en/about" },
    },
    openGraph: {
      locale: dict.ogLocale,
      title: `${dict.about.metaTitle} | ${dict.firm.firmName}`,
      description: dict.about.metaDescription,
      url: `/${locale}/about`,
    },
  };
}

export default async function LocalizedAboutPage({ params }: Props) {
  const { locale } = await params;
  if (!isWesternLocale(locale)) notFound();
  return <AboutView locale={locale} />;
}
