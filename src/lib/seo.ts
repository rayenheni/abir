import { PRACTICE_AREAS, SITE } from "@/lib/content";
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
 * what the site already shows visitors (see SITE in content.ts), because
 * search engines expect structured data to match the visible page.
 */
export function legalServiceJsonLd() {
  const base = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "LegalService",
    "@id": `${base}/#firm`,
    name: SITE.firmNameAr,
    alternateName: SITE.firmNameEn,
    url: base,
    image: `${base}${OG_IMAGE.url}`,
    description: `${SITE.slogan}. ${SITE.subSlogan}.`,
    telephone: SITE.phone,
    email: SITE.email,
    foundingDate: String(SITE.foundedYear),
    inLanguage: "ar",
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address,
      addressCountry: "TN",
    },
    areaServed: { "@type": "Country", name: "تونس" },
    // Mirrors SITE.hours: Monday to Friday, 09:00 to 18:00 (Saturday by appointment).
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
      name: SITE.nameAr,
      jobTitle: "محامية ومستشارة قانونية",
    },
    knowsAbout: PRACTICE_AREAS.map((area) => area.title),
  };
}

/** schema.org "Article" for a published blog post. */
export function articleJsonLd(post: {
  slug: string;
  title: string;
  excerpt: string;
  image: string | null;
  author: string;
  publishedAt: Date | string;
}) {
  const base = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: post.image ?? `${base}${OG_IMAGE.url}`,
    datePublished: new Date(post.publishedAt).toISOString(),
    inLanguage: "ar",
    mainEntityOfPage: `${base}/blog/${post.slug}`,
    author: { "@type": "Person", name: post.author },
    publisher: { "@id": `${base}/#firm` },
  };
}
