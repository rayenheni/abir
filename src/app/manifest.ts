import type { MetadataRoute } from "next";
import { SITE } from "@/lib/content";

export const dynamic = "force-static";

// Lets phones show the right name, icon and colours when the site is added to
// the home screen.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.firmNameAr,
    short_name: `الأستاذة ${SITE.nameAr}`,
    description: SITE.slogan,
    start_url: "/",
    display: "standalone",
    lang: "ar",
    dir: "rtl",
    background_color: "#1a080e",
    theme_color: "#1a080e",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      {
        src: "/icons/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
