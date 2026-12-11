import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import type { ReactNode } from "react";
// Fonts are self-hosted (served from this site, not from Google): one fewer
// third-party connection, no render-blocking external stylesheet, no tracking.
import "@fontsource/tajawal/400.css";
import "@fontsource/tajawal/500.css";
import "@fontsource/tajawal/700.css";
import "./globals.css";
import { SITE } from "@/lib/content";
import { OG_IMAGE } from "@/lib/seo";
import { getSiteUrl } from "@/lib/site";

const TITLE = `${SITE.firmNameAr} | ${SITE.slogan}`;
const DESCRIPTION =
  "مكتب الأستاذة المحامية عبير الواعر للمحاماة والاستشارات القانونية — خبرة راسخة منذ عام 2010 في القضايا المدنية، العقارية، التجارية، الأحوال الشخصية، الجناحية، الجنائية، تحرير العقود، والنظام الأساسي للشركات.";

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  applicationName: SITE.firmNameAr,
  title: {
    default: TITLE,
    template: "%s | الأستاذة عبير الواعر للمحاماة والاستشارات القانونية",
  },
  description: DESCRIPTION,
  keywords: [
    "عبير الواعر",
    "المحامية عبير الواعر",
    "مكتب محاماة",
    "استشارات قانونية",
    "قانون مدني",
    "قانون عقاري",
    "قانون تجاري",
    "أحوال شخصية",
    "قضايا جناحية وجنائية",
    "تحرير عقود",
    "النظام الأساسي للشركات",
  ],
  authors: [{ name: SITE.lawyerTitleAr }],
  // Stops iOS from turning stray digits (years, counters) into phone links;
  // the real phone number is already an explicit tel: link.
  formatDetection: { telephone: false },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    // Facebook/WhatsApp expect language_TERRITORY; plain "ar" is not valid.
    locale: "ar_AR",
    siteName: SITE.firmNameAr,
    url: "/",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: OG_IMAGE.url, alt: OG_IMAGE.alt }],
  },
};

export const viewport: Viewport = {
  // Colours the browser toolbar on phones to match the dark header.
  themeColor: "#1a080e",
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const locale = (await headers()).get("x-site-locale");
  const language = locale === "fr" || locale === "en" ? locale : "ar";
  // data-scroll-behavior: the site scrolls smoothly (see globals.css). This tells
  // Next to pause that during page transitions, so a new page opens at the top at once.
  return (
    <html lang={language} dir={language === "ar" ? "rtl" : "ltr"} data-scroll-behavior="smooth">
      <body className="bg-cream text-ink antialiased">{children}</body>
    </html>
  );
}
