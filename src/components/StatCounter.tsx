"use client";

import { useEffect, useRef, useState } from "react";
import type { SiteLocale } from "@/lib/i18n";

export default function StatCounter({
  value,
  suffix = "",
  duration = 1800,
  locale = "ar",
}: {
  value: number;
  suffix?: string;
  duration?: number;
  locale?: SiteLocale;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(0);
  const started = useRef(false);
  const numLocale = locale === "fr" ? "fr-FR" : "en-US";

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          io.disconnect();
          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            setDisplay(value);
            return;
          }
          const t0 = performance.now();
          const tick = (now: number) => {
            const p = Math.min((now - t0) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setDisplay(Math.round(value * eased));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [value, duration]);

  return (
    <span ref={ref} className="numeral">
      <span className="sr-only">
        {value.toLocaleString(numLocale)}
        {suffix}
      </span>
      <span aria-hidden="true">
        {display.toLocaleString(numLocale)}
        {suffix}
      </span>
    </span>
  );
}
