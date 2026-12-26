"use client";

import { useRef } from "react";

import type { Dict, Locale } from "@/content/site";
import { KraftBox } from "./box";
import { ShopButton } from "./chrome";
import { useGsap } from "./motion";
import { SplitWords } from "./split-words";

/** The pyramid: x and y in box steps, bottom row first. */
const TOWER = [
  { x: 0, y: 0 },
  { x: 1, y: 0 },
  { x: 2, y: 0 },
  { x: 0.5, y: 1 },
  { x: 1.5, y: 1 },
  { x: 1, y: 2 },
];
/** One step across, in % of the tower's width, and one step up, in % of its height. */
const W = 100 / 3;

/** The closing band: orange, a cream disc, and a pyramid of kraft boxes that drops in and settles. */
export function CtaBand({ t, lang }: { t: Dict; lang: Locale }) {
  const root = useRef<HTMLElement>(null);
  const h = t.home;
  useGsap(root, ({ gsap, reduced }) => {
    if (reduced) return;
    gsap.from("[data-tower] > *", {
      y: -420,
      opacity: 0,
      ease: "bounce.out",
      duration: 1.05,
      stagger: 0.12,
      scrollTrigger: { trigger: root.current, start: "top 60%" },
    });
    gsap.from("[data-disc]", { scale: 0.6, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: root.current, start: "top 70%" } });
    gsap.from("h2 [data-word]", { yPercent: 115, duration: 1, stagger: 0.05, ease: "power4.out", scrollTrigger: { trigger: root.current, start: "top 70%" } });
  });

  return (
    <section ref={root} className="relative overflow-hidden bg-orange px-5 md:px-8">
      <div className="relative mx-auto grid max-w-7xl items-center gap-x-12 md:grid-cols-2">
        <div className="pb-4 pt-20 md:py-28">
          <h2 className="heading text-[clamp(2.6rem,5.6vw,4.4rem)] text-white">
            <SplitWords text={h.ctaTitle} />
          </h2>
          <p className="mt-5 max-w-md text-xl font-semibold leading-relaxed text-forest">{h.ctaText}</p>
          <div className="mt-9">
            <ShopButton t={t} lang={lang} size="lg" tone="green" />
          </div>
        </div>
        <div className="relative mx-auto mt-10 w-full max-w-[400px] self-end sm:max-w-[440px]" aria-hidden>
          <div data-disc className="absolute left-1/2 top-[8%] aspect-square w-[128%] -translate-x-1/2 rounded-full bg-cream" />
          <div data-tower className="relative mx-auto aspect-[1/1.02] w-full">
            {TOWER.map((b, i) => (
              <KraftBox key={i} print="mark" className="absolute" style={{ width: `${W * 0.97}%`, left: `${b.x * W + 0.5}%`, bottom: `${6 + b.y * 28.5}%`, zIndex: b.y * 10 + i }} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
