"use client";

import { useRef } from "react";

import type { BoxTone, Dict, Locale } from "@/content/site";
import { IsoBox } from "./box";
import { ShopButton } from "./chrome";
import { useGsap } from "./motion";
import { SplitWords } from "./split-words";

const TOWER: { x: number; y: number; tone: BoxTone }[] = [
  { x: 0, y: 0, tone: "teal" },
  { x: 1, y: 0, tone: "sand" },
  { x: 2, y: 0, tone: "teal" },
  { x: 0.5, y: 1, tone: "orange" },
  { x: 1.5, y: 1, tone: "teal" },
  { x: 1, y: 2, tone: "sand" },
];

/** The closing band: orange, a pyramid of boxes that drops in and bounces, and one more Shop now. */
export function CtaBand({ t, lang }: { t: Dict; lang: Locale }) {
  const root = useRef<HTMLElement>(null);
  const h = t.home;
  useGsap(root, ({ gsap, reduced }) => {
    if (reduced) return;
    gsap.from("[data-tower] > *", {
      y: -320,
      opacity: 0,
      ease: "bounce.out",
      duration: 1,
      stagger: { each: 0.12, from: "end" },
      scrollTrigger: { trigger: root.current, start: "top 65%" },
    });
    gsap.from("h2 [data-word]", { yPercent: 115, duration: 1, stagger: 0.05, ease: "power4.out", scrollTrigger: { trigger: root.current, start: "top 70%" } });
  });

  return (
    <section ref={root} className="relative overflow-hidden bg-orange px-5 py-24 md:px-8 md:py-28">
      <div aria-hidden className="absolute inset-0 opacity-25 [background-image:radial-gradient(circle_at_20%_20%,#fff7ed_0_2px,transparent_3px)] [background-size:26px_26px]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
        <div>
          <h2 className="heading text-[clamp(2.6rem,6vw,4.4rem)] text-cream">
            <SplitWords text={h.ctaTitle} />
          </h2>
          {/* Large bold cream on orange meets the 3:1 contrast for large text. */}
          <p className="mt-5 max-w-md text-xl font-bold leading-relaxed text-cream">{h.ctaText}</p>
          <div className="mt-9">
            <ShopButton t={t} lang={lang} size="lg" tone="teal" />
          </div>
        </div>
        <div className="relative mx-auto h-[318px] w-[318px] scale-90 sm:scale-100" aria-hidden>
          <div data-tower className="absolute inset-0">
            {/* the logo's own spacing: 86.7 units across, 84.4 up */}
            {TOWER.map((b, i) => (
              <IsoBox key={i} tone={b.tone} className="absolute h-[109px] w-[104px]" style={{ left: `${b.x * 107}px`, bottom: `${b.y * 104.5}px`, zIndex: b.y * 10 + i }} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
