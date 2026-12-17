import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import LocaleDocumentSettings from "@/components/LocaleDocumentSettings";
import SiteAnalyticsTracker from "@/components/SiteAnalyticsTracker";
import { getDictionary, isWesternLocale } from "@/lib/i18n";

export function generateStaticParams() {
  return [{ locale: "fr" }, { locale: "en" }];
}

export const dynamicParams = false;

type Props = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isWesternLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return {
    applicationName: dict.firm.firmName,
    title: {
      default: dict.home.metaTitle,
      template: `%s | ${dict.firm.firmName}`,
    },
    description: dict.home.metaDescription,
    openGraph: {
      title: dict.home.metaTitle,
      description: dict.home.metaDescription,
      locale: dict.ogLocale,
      siteName: dict.firm.firmName,
    },
    twitter: {
      card: "summary_large_image",
      title: dict.home.metaTitle,
      description: dict.home.metaDescription,
    },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!isWesternLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <>
      <LocaleDocumentSettings locale={locale} />
      <SiteAnalyticsTracker locale={locale} />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-[100] focus:rounded-full focus:bg-gold focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-wine-deep"
      >
        {dict.nav.skip}
      </a>
      <Header locale={locale} />
      <ScrollReveal />
      <main id="main" tabIndex={-1} className="min-h-screen outline-none">
        {children}
      </main>
      <Footer locale={locale} />
    </>
  );
}
