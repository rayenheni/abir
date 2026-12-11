"use client";

import { useState } from "react";
import { SITE } from "@/lib/content";
import type { SiteLocale } from "@/lib/i18n";

export default function OfficeMap({ locale = "ar" }: { locale?: SiteLocale }) {
  const [loaded, setLoaded] = useState(false);
  const labels = {
    ar: [
      "موقع مكتب الأستاذة عبير الواعر",
      "عرض الخريطة",
      "فتح الموقع في خرائط Google",
      "عرض الخريطة ينشئ اتصالًا بخدمة خرائط Google.",
    ],
    fr: [
      "Cabinet de Maître Abir El Waer",
      "Afficher la carte interactive",
      "Ouvrir dans Google Maps",
      "L’affichage de la carte établit une connexion à Google Maps.",
    ],
    en: [
      "Abir El Waer’s law office",
      "Load interactive map",
      "Open in Google Maps",
      "Loading the map connects to Google Maps.",
    ],
  }[locale];

  return (
    <div className="overflow-hidden rounded-3xl border border-gold/25 bg-beige shadow-[var(--shadow-card)]">
      {loaded ? (
        <iframe
          title={labels[0]}
          src="https://maps.google.com/maps?q=36.8034107,10.1102081&z=16&output=embed"
          width="100%"
          height="280"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="border-0"
          allowFullScreen
        />
      ) : (
        <div className="flex min-h-56 flex-col items-center justify-center gap-4 p-6 text-center">
          <p className="font-semibold text-wine">{labels[0]}</p>
          <button
            type="button"
            onClick={() => setLoaded(true)}
            className="rounded-full bg-wine px-6 py-3 text-xs font-semibold text-gold-soft transition-colors hover:bg-wine-soft"
          >
            {labels[1]}
          </button>
          <p className="text-xs text-ink-soft">{labels[3]}</p>
        </div>
      )}
      <a
        href={SITE.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="block bg-wine px-5 py-4 text-center text-sm font-semibold text-gold-soft transition-colors hover:bg-wine-soft"
      >
        {labels[2]} ↗
      </a>
    </div>
  );
}
