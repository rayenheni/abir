import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import type { ReactNode } from "react";
// Fonts are self-hosted (served from this site, not from Google): one fewer
// third-party connection, no render-blocking external stylesheet, no tracking.
import "@fontsource/tajawal/400.css";
import "@fontsource/tajawal/500.css";
import "@fontsource/tajawal/700.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/600-italic.css";
import "@fontsource/cormorant-garamond/700.css";
import "./globals.css";
import { SITE } from "@/lib/content";
import { getDictionary, normalizeLocale } from "@/lib/i18n";
import { OG_IMAGE } from "@/lib/seo";
import { getSiteUrl } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const rawLocale = (await headers()).get("x-site-locale");
  const language = normalizeLocale(rawLocale);
  const dict = getDictionary(language);

  return {
    metadataBase: new URL(getSiteUrl()),
    applicationName: dict.firm.firmName,
    title: {
      default: dict.home.metaTitle,
      template: `%s | ${dict.firm.firmName}`,
    },
    description: dict.home.metaDescription,
    keywords: [
      "عبير الواعر",
      "المحامية عبير الواعر",
      "مكتب محاماة",
      "استشارات قانونية",
      "Maître Abir El Waer",
      "Avocate Tunisie",
      "Abir El Waer Law Firm",
      "Legal Consultations",
      "Corporate Bylaws",
      "Contract Drafting",
    ],
    authors: [{ name: dict.firm.lawyerTitle }],
    // Stops iOS from turning stray digits (years, counters) into phone links;
    // the real phone number is already an explicit tel: link.
    formatDetection: { telephone: false },
    openGraph: {
      title: dict.home.metaTitle,
      description: dict.home.metaDescription,
      type: "website",
      locale: dict.ogLocale,
      siteName: dict.firm.firmName,
      url: language === "ar" ? "/" : `/${language}`,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.home.metaTitle,
      description: dict.home.metaDescription,
      images: [{ url: OG_IMAGE.url, alt: OG_IMAGE.alt }],
    },
  };
}

export const viewport: Viewport = {
  // Colours the browser toolbar on phones to match the dark header.
  themeColor: "#1a080e",
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const locale = (await headers()).get("x-site-locale");
  const language = normalizeLocale(locale);
  // data-scroll-behavior: the site scrolls smoothly (see globals.css). This tells
  // Next to pause that during page transitions, so a new page opens at the top at once.
  return (
    <html
      lang={language}
      dir={language === "ar" ? "rtl" : "ltr"}
      data-scroll-behavior="smooth"
    >
      <body className="bg-cream text-ink antialiased">{children}</body>
    </html>
  );
}
