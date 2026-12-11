import type { Metadata } from "next";
import ContactView from "@/components/views/ContactView";
import { getDictionary } from "@/lib/i18n";

const dict = getDictionary("ar");

export const metadata: Metadata = {
  title: dict.contact.metaTitle,
  description: dict.contact.metaDescription,
  alternates: {
    canonical: "/contact",
    languages: { ar: "/contact", fr: "/fr/contact", en: "/en/contact" },
  },
};

export default function ContactPage() {
  return <ContactView locale="ar" />;
}
