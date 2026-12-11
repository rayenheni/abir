import type { Metadata } from "next";
import ServicesView from "@/components/views/ServicesView";
import { getDictionary } from "@/lib/i18n";

const dict = getDictionary("ar");

export const metadata: Metadata = {
  title: dict.services.metaTitle,
  description: dict.services.metaDescription,
  alternates: {
    canonical: "/services",
    languages: { ar: "/services", fr: "/fr/services", en: "/en/services" },
  },
};

export default function ServicesPage() {
  return <ServicesView locale="ar" />;
}
