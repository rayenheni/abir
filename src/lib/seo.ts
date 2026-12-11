import { PRACTICE_AREAS, SITE } from "@/lib/content";
import { getDictionary, localeHref, type SiteLocale } from "@/lib/i18n";
import { getSiteUrl } from "@/lib/site";

/** Path of the default social-share image (1200x630) inside /public. */
export const OG_IMAGE = {
  url: "/images/og-cover.jpg",
  width: 1200,
  height: 630,
  alt: `${SITE.lawyerTitleAr} — ${SITE.slogan}`,
};

/**
 * schema.org "LegalService" description of the firm. Everything here mirrors
 * what the site already shows visitors, because search engines expect
 * structured data to match the visible page.
 */
export function legalServiceJsonLd(locale: SiteLocale = "ar") {
  const base = getSiteUrl();
  const dict = getDictionary(locale);
  const url = `${base}${locale === "ar" ? "" : `/${locale}`}`;

  return {
    "@context": "https://schema.org",
    "@type": "LegalService",
    "@id": `${base}/#firm`,
    name: dict.firm.firmName,
    alternateName: locale === "ar" ? SITE.firmNameEn : SITE.firmNameAr,
    url,
    image: `${base}${OG_IMAGE.url}`,
    description: `${dict.firm.slogan}. ${dict.firm.subSlogan}.`,
    telephone: SITE.phone,
    email: SITE.email,
    foundingDate: String(SITE.foundedYear),
    inLanguage: locale,
    address: {
      "@type": "PostalAddress",
      streetAddress: dict.firm.address,
      addressCountry: "TN",
    },
    areaServed: {
      "@type": "Country",
      name: locale === "fr" ? "Tunisie" : locale === "en" ? "Tunisia" : "تونس",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "18:00",
      },
    ],
    founder: {
      "@type": "Person",
      name: dict.firm.name,
      jobTitle: dict.firm.founderBadge,
    },
    knowsAbout: (locale === "ar" ? PRACTICE_AREAS : dict.services.areas).map(
      (area) => area.title
    ),
  };
}

/** schema.org "Article" for a published blog post. */
export function articleJsonLd(
  post: {
    slug: string;
    title: string;
    excerpt: string;
    image: string | null;
    author: string;
    publishedAt: Date | string;
  },
  locale: SiteLocale = "ar"
) {
  const base = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: post.image ?? `${base}${OG_IMAGE.url}`,
    datePublished: new Date(post.publishedAt).toISOString(),
    inLanguage: locale,
    mainEntityOfPage: `${base}${localeHref(locale, `/blog/${post.slug}`)}`,
    author: { "@type": "Person", name: post.author },
    publisher: { "@id": `${base}/#firm` },
  };
}
