import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { preload } from "react-dom";
// Fonts are self-hosted (served from this site, not from Google): one fewer
// third-party connection, no render-blocking external stylesheet, no tracking.
import "@fontsource/ibm-plex-sans-arabic/400.css";
import "@fontsource/ibm-plex-sans-arabic/500.css";
import "@fontsource/ibm-plex-sans-arabic/600.css";
import "@fontsource/ibm-plex-sans-arabic/700.css";
import "@fontsource/amiri/400.css";
import "@fontsource/amiri/400-italic.css";
import "@fontsource/amiri/700.css";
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

// The font files used by nearly every page: body text (400), labels and buttons
// (600) and headings (700), each in its Arabic and Latin part (the Latin part
// also covers spaces and digits).
// They are fetched at the very start of the page load, in parallel with the CSS,
// so the real font is usually in place before the first paint and text does not
// jump when it arrives. `new URL(…, import.meta.url)` resolves to the same
// content-hashed file the @font-face rules use, so nothing is downloaded twice.
const CRITICAL_FONTS = [
  new URL(
    "../../node_modules/@fontsource/ibm-plex-sans-arabic/files/ibm-plex-sans-arabic-arabic-400-normal.woff2",
    import.meta.url,
  ).href,
  new URL(
    "../../node_modules/@fontsource/ibm-plex-sans-arabic/files/ibm-plex-sans-arabic-arabic-600-normal.woff2",
    import.meta.url,
  ).href,
  new URL(
    "../../node_modules/@fontsource/ibm-plex-sans-arabic/files/ibm-plex-sans-arabic-latin-600-normal.woff2",
    import.meta.url,
  ).href,
  new URL(
    "../../node_modules/@fontsource/ibm-plex-sans-arabic/files/ibm-plex-sans-arabic-arabic-700-normal.woff2",
    import.meta.url,
  ).href,
  new URL(
    "../../node_modules/@fontsource/ibm-plex-sans-arabic/files/ibm-plex-sans-arabic-latin-400-normal.woff2",
    import.meta.url,
  ).href,
  new URL(
    "../../node_modules/@fontsource/ibm-plex-sans-arabic/files/ibm-plex-sans-arabic-latin-700-normal.woff2",
    import.meta.url,
  ).href,
];

export default function RootLayout({ children }: { children: ReactNode }) {
  for (const href of CRITICAL_FONTS) {
    // Only site-relative URLs are safe to hint; skip anything else.
    if (href.startsWith("/")) {
      preload(href, {
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      });
    }
  }
  // data-scroll-behavior: the site scrolls smoothly (see globals.css). This tells
  // Next to pause that during page transitions, so a new page opens at the top at once.
  return (
    <html lang="ar" dir="rtl" data-scroll-behavior="smooth">
      <body className="bg-cream text-ink antialiased">{children}</body>
    </html>
  );
}
