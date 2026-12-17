import type { ReactNode } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import SiteAnalyticsTracker from "@/components/SiteAnalyticsTracker";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {/* Keyboard / screen-reader shortcut past the navigation; only visible when focused. */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-[100] focus:rounded-full focus:bg-gold focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-wine-deep"
      >
        تخطّي إلى المحتوى الرئيسي
      </a>
      <SiteAnalyticsTracker locale="ar" />
      <Header />
      <ScrollReveal />
      <main id="main" tabIndex={-1} className="min-h-screen outline-none">
        {children}
      </main>
      <Footer />
    </>
  );
}
