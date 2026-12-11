import type { Metadata } from "next";
import AboutView from "@/components/views/AboutView";
import { getDictionary } from "@/lib/i18n";

const dict = getDictionary("ar");

export const metadata: Metadata = {
  title: dict.about.metaTitle,
  description: dict.about.metaDescription,
  alternates: {
    canonical: "/about",
    languages: { ar: "/about", fr: "/fr/about", en: "/en/about" },
  },
};

export default function AboutPage() {
  return <AboutView locale="ar" />;
}
