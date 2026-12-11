import type { Metadata } from "next";
import BookingView from "@/components/views/BookingView";
import { getDictionary } from "@/lib/i18n";

const dict = getDictionary("ar");

export const metadata: Metadata = {
  title: dict.booking.metaTitle,
  description: dict.booking.metaDescription,
  alternates: {
    canonical: "/booking",
    languages: { ar: "/booking", fr: "/fr/booking", en: "/en/booking" },
  },
};

export default function BookingPage() {
  return <BookingView locale="ar" />;
}
