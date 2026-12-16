import { SITE } from "@/lib/content";
import type { SiteLocale } from "@/lib/i18n";

export default function OfficeMap({ locale = "ar" }: { locale?: SiteLocale }) {
  const labels = {
    ar: [
      "موقع مكتب الأستاذة عبير الواعر",
      "فتح الموقع في خرائط Google",
    ],
    fr: [
      "Cabinet de Maître Abir El Waer",
      "Ouvrir dans Google Maps",
    ],
    en: [
      "Abir El Waer’s law office",
      "Open in Google Maps",
    ],
  }[locale];

  return (
    <div className="overflow-hidden rounded-3xl border border-gold/25 bg-beige shadow-[var(--shadow-card)]">
      <iframe
        title={labels[0]}
        src="https://maps.google.com/maps?q=36.8034107,10.1102081&z=16&output=embed"
        width="100%"
        height="280"
        referrerPolicy="no-referrer-when-downgrade"
        className="border-0"
        allowFullScreen
      />
      <a
        href={SITE.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="block bg-wine px-5 py-4 text-center text-sm font-semibold text-gold-soft transition-colors hover:bg-wine-soft"
      >
        {labels[1]} ↗
      </a>
    </div>
  );
}
