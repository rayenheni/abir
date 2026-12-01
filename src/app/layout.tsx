import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default:
      "مكتب الأستاذة عبير واعر للمحاماة والاستشارات القانونية | نصيغ الرصانة لنحمي الحقوق",
    template: "%s | الأستاذة عبير واعر للمحاماة والاستشارات القانونية",
  },
  description:
    "مكتب الأستاذة المحامية عبير واعر للمحاماة والاستشارات القانونية — خبرة راسخة منذ عام 2010 في القضايا المدنية، العقارية، التجارية، الأحوال الشخصية، الجناحية، الجنائية، تحرير العقود، والنظام الأساسي للشركات.",
  keywords: [
    "عبير واعر",
    "المحامية عبير واعر",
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
  openGraph: {
    title: "مكتب الأستاذة عبير واعر للمحاماة والاستشارات القانونية",
    description:
      "خبرة قانونية راسخة منذ عام 2010 في المادة المدنية والعقارية والتجارية والشخصية والجناحية والجنائية وتحرير العقود والأنظمة الأساسية للشركات.",
    type: "website",
    locale: "ar",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700&family=Amiri:ital,wght@0,400;0,700;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-cream text-ink antialiased">{children}</body>
    </html>
  );
}
