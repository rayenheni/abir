"use client";

import { useLayoutEffect } from "react";
import type { SiteLocale } from "@/lib/i18n";

export default function LocaleDocumentSettings({
  locale,
}: {
  locale: SiteLocale;
}) {
  useLayoutEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
  }, [locale]);

  return null;
}
