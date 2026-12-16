import type { Metadata } from "next";
import HomeView from "@/components/views/HomeView";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    languages: { ar: "/", fr: "/fr", en: "/en" },
  },
};

export default function HomePage() {
  return <HomeView locale="ar" />;
}
