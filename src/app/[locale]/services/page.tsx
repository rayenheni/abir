import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServicesView from "@/components/views/ServicesView";
import { getDictionary, isWesternLocale } from "@/lib/i18n";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isWesternLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return {
    title: dict.services.metaTitle,
    description: dict.services.metaDescription,
    alternates: {
      canonical: `/${locale}/services`,
      languages: { ar: "/services", fr: "/fr/services", en: "/en/services" },
    },
    openGraph: {
      locale: dict.ogLocale,
      title: `${dict.services.metaTitle} | ${dict.firm.firmName}`,
      description: dict.services.metaDescription,
      url: `/${locale}/services`,
    },
  };
}

export default async function LocalizedServicesPage({ params }: Props) {
  const { locale } = await params;
  if (!isWesternLocale(locale)) notFound();
  return <ServicesView locale={locale} />;
}
