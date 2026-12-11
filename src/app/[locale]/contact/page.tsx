import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ContactView from "@/components/views/ContactView";
import { getDictionary, isWesternLocale } from "@/lib/i18n";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isWesternLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return {
    title: dict.contact.metaTitle,
    description: dict.contact.metaDescription,
    alternates: {
      canonical: `/${locale}/contact`,
      languages: { ar: "/contact", fr: "/fr/contact", en: "/en/contact" },
    },
    openGraph: {
      locale: dict.ogLocale,
      title: `${dict.contact.metaTitle} | ${dict.firm.firmName}`,
      description: dict.contact.metaDescription,
      url: `/${locale}/contact`,
    },
  };
}

export default async function LocalizedContactPage({ params }: Props) {
  const { locale } = await params;
  if (!isWesternLocale(locale)) notFound();
  return <ContactView locale={locale} />;
}
