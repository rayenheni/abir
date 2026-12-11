import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BookingView from "@/components/views/BookingView";
import { getDictionary, isWesternLocale } from "@/lib/i18n";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isWesternLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return {
    title: dict.booking.metaTitle,
    description: dict.booking.metaDescription,
    alternates: {
      canonical: `/${locale}/booking`,
      languages: { ar: "/booking", fr: "/fr/booking", en: "/en/booking" },
    },
    openGraph: {
      locale: dict.ogLocale,
      title: `${dict.booking.metaTitle} | ${dict.firm.firmName}`,
      description: dict.booking.metaDescription,
      url: `/${locale}/booking`,
    },
  };
}

export default async function LocalizedBookingPage({ params }: Props) {
  const { locale } = await params;
  if (!isWesternLocale(locale)) notFound();
  return <BookingView locale={locale} />;
}
