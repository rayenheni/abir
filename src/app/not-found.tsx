import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "الصفحة غير موجودة",
};

export default function NotFound() {
  return (
    <>
      <Header />
      <main
        id="main"
        className="on-dark flex min-h-[80svh] flex-col items-center justify-center bg-wine-deep px-6 pb-20 pt-40 text-center"
      >
        <p
          className="font-display text-7xl italic text-gold/80"
          aria-hidden="true"
        >
          404
        </p>
        <h1 className="mt-6 text-2xl font-bold text-on-wine sm:text-3xl">
          الصفحة غير موجودة
        </h1>
        <p className="mt-4 max-w-md text-sm leading-8 text-on-wine-faint">
          ربما نُقل الرابط أو حُذف. يمكنك العودة إلى الرئيسية، أو تصفح مقالات
          المعرفة القانونية.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="rounded-full bg-gold px-7 py-3.5 text-sm font-bold text-wine-deep transition-colors hover:bg-gold-soft"
          >
            العودة للرئيسية
          </Link>
          <Link
            href="/blog"
            className="rounded-full border border-on-wine/25 px-7 py-3.5 text-sm font-semibold text-on-wine transition-colors hover:border-gold hover:text-gold"
          >
            المعرفة القانونية
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
