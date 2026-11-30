"use client";

import { useEffect, useRef } from "react";
import { ChevronDown, CreditCard, RefreshCcw, Truck } from "lucide-react";

import type { Dict, Locale } from "@/content/site";
import { BoxShape, CartShape, IsoBox, type BoxTone } from "./box";
import { ShopButton, scrollToId } from "./chrome";
import { ensureGsap, prefersReducedMotion } from "./motion";

const SLOTS: { x: number; y: number; tone: BoxTone }[] = [
  { x: 26, y: 35.1, tone: "teal" },
  { x: 65, y: 35.1, tone: "teal" },
  { x: 45.5, y: -2.9, tone: "orange" },
];

const CONFETTI = ["#E36414", "#F4A261", "#0F4C5C", "#CDE5E4", "#B84E0C", "#F4A261", "#0F4C5C", "#E36414", "#CDE5E4", "#F4A261", "#E36414", "#0F4C5C"];

/**
 * The cart from the logo rolls in, three boxes drop into it, the top box pops with confetti,
 * then the cart rolls off to deliver and the loop starts again.
 */
function Stage({ label }: { label: string }) {
  const svg = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = svg.current;
    if (!el) return;
    const { gsap } = ensureGsap();
    const cart = el.querySelector<SVGGElement>("[data-cart]")!;
    const drops = Array.from(el.querySelectorAll<SVGGElement>("[data-drop]"));
    const wheels = Array.from(el.querySelectorAll<SVGGElement>("[data-wheel]"));
    const lid = el.querySelector<SVGGElement>("[data-lid]")!;
    const bits = Array.from(el.querySelectorAll<SVGRectElement>("[data-bit]"));
    const heart = el.querySelector<SVGGElement>("[data-heart]")!;
    if (prefersReducedMotion()) {
      gsap.set(drops, { y: 0, opacity: 1 });
      return;
    }
    const spin = (deg: number, dur: number) => wheels.map((w, i) => gsap.to(w, { rotation: `+=${deg}`, svgOrigin: i ? "99 106" : "43 106", duration: dur, ease: "power2.inOut" }));
    const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.3 });
    tl.set(drops, { y: -170, opacity: 0 })
      .set(cart, { x: -200 })
      .set(lid, { y: 0, rotation: 0, svgOrigin: "60 42" })
      .set(bits, { x: 0, y: 0, opacity: 0, rotation: 0 })
      .set(heart, { scale: 0, opacity: 0, svgOrigin: "66 -14" })
      .add(() => void spin(540, 1.4))
      .to(cart, { x: 0, duration: 1.4, ease: "power3.out" });
    drops.forEach((d, i) => {
      tl.to(d, { opacity: 1, duration: 0.01 }, i ? "+=0.25" : "+=0.2").to(d, { y: 0, duration: 0.8, ease: "bounce.out" }, "<");
    });
    // the top box opens: lid hops, confetti bursts, a heart floats up
    tl.to(lid, { y: -26, rotation: -14, duration: 0.35, ease: "back.out(2)" }, "+=0.25")
      .to(
        bits,
        {
          opacity: 1,
          x: () => gsap.utils.random(-70, 70),
          y: () => gsap.utils.random(-110, -40),
          rotation: () => gsap.utils.random(-260, 260),
          duration: 1.1,
          ease: "power2.out",
          stagger: 0.015,
        },
        "<",
      )
      .to(bits, { opacity: 0, duration: 0.5, ease: "power1.in" }, "-=0.45")
      .to(heart, { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(2.4)" }, "<-0.6")
      .to(heart, { y: -30, opacity: 0, duration: 0.9, ease: "power1.in" }, "+=0.5")
      .to(lid, { y: 0, rotation: 0, duration: 0.3, ease: "power2.in" }, "<")
      .to({}, { duration: 0.6 })
      .add(() => void spin(720, 1.3))
      .to(cart, { x: 240, duration: 1.3, ease: "power3.in" });
    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      <div className="relative aspect-[1/0.86] w-full">
        <div aria-hidden className="absolute inset-x-[6%] bottom-[5%] h-px bg-[repeating-linear-gradient(to_right,rgb(15_76_92/0.25)_0_10px,transparent_10px_20px)]" />
        <svg ref={svg} viewBox="-30 -70 180 192" className="absolute inset-0 h-full w-full overflow-visible rtl:-scale-x-100" role="img" aria-label={label}>
          <ellipse cx="65" cy="117" rx="52" ry="4" fill="rgb(15 76 92 / .12)" />
          <g data-cart>
            {SLOTS.map((s, i) => (
              <g key={i} data-drop>
                <g transform={`translate(${s.x} ${s.y}) scale(0.45)`}>
                  {i === 2 ? (
                    <>
                      <polygon points="20,42 60,62 60,106 20,86" fill="#E36414" />
                      <polygon points="60,62 100,42 100,86 60,106" fill="#B84E0C" />
                      <g data-lid>
                        <polygon points="60,22 100,42 60,62 20,42" fill="#F4A261" />
                        <polygon points="40,32 52,26 92,46 80,52" fill="#FFF7ED" />
                        <polygon points="80,52 92,46 92,66 80,72" fill="#FFF7ED" />
                      </g>
                    </>
                  ) : (
                    <BoxShape tone={s.tone} />
                  )}
                </g>
              </g>
            ))}
            <g transform="translate(58 6)">
              {CONFETTI.map((c, i) => (
                <rect key={i} data-bit x={-1.5} y={-1.5} width={i % 3 ? 3 : 4} height={i % 3 ? 5 : 3} rx={0.6} fill={c} opacity={0} />
              ))}
            </g>
            <g data-heart opacity={0}>
              <path d="M66 -8 C 58 -14, 58 -22, 63 -22 C 65 -22, 66 -20, 66 -19 C 66 -20, 67 -22, 69 -22 C 74 -22, 74 -14, 66 -8 Z" fill="#E36414" />
            </g>
            <CartShape color="#0F4C5C" hub="#E36414" />
          </g>
        </svg>
      </div>
    </div>
  );
}

export function Hero({ t, lang }: { t: Dict; lang: Locale }) {
  const h = t.home;
  const chipIcons = [Truck, CreditCard, RefreshCcw];
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="iso-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(70%_70%_at_70%_40%,black,transparent)]" />
      <div aria-hidden className="pointer-events-none absolute -top-40 end-[-10%] h-[520px] w-[520px] rounded-full bg-orange-light/25 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-48 start-[-12%] h-[480px] w-[480px] rounded-full bg-blue-light/70 blur-3xl" />
      <IsoBox tone="sand" className="float pointer-events-none absolute start-[4%] top-[12%] hidden w-14 opacity-80 lg:block" style={{ ["--r" as string]: "-10deg", animationDelay: "-1s" }} />
      <IsoBox tone="orange" className="float pointer-events-none absolute bottom-[16%] start-[44%] hidden w-10 opacity-80 lg:block" style={{ ["--r" as string]: "12deg", animationDelay: "-3s" }} />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 pb-14 pt-10 md:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:pb-24 lg:pt-16">
        <div>
          <p className="inline-flex animate-[rise_.6s_ease-out_both] items-center gap-2 rounded-full bg-blue-light/70 px-3.5 py-1.5 text-sm font-bold text-teal">
            <span className="relative flex h-2.5 w-2.5">
              <span className="ping-soft absolute inset-0 rounded-full bg-orange" />
              <span className="relative h-2.5 w-2.5 rounded-full bg-orange" />
            </span>
            {h.kicker}
          </p>
          <h1 className="heading mt-6 text-[clamp(2.7rem,7vw,5.2rem)] text-teal">
            <span className="sr-only">{h.title}</span>
            <span aria-hidden className="block animate-[rise_.8s_.1s_cubic-bezier(.2,.75,.1,1)_both]">
              {h.titleA}
            </span>
            <span aria-hidden className="relative inline-block animate-[rise_.8s_.25s_cubic-bezier(.2,.75,.1,1)_both] text-orange-dark">
              {h.titleB}
              <svg aria-hidden viewBox="0 0 300 16" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-3 h-3 w-full text-orange">
                <path d="M3 11 C 70 3, 150 3, 297 9" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeDasharray="320" strokeDashoffset="320" className="animate-[draw_1s_.9s_ease-out_forwards]" />
              </svg>
            </span>
          </h1>
          <p className="mt-6 max-w-xl animate-[rise_.8s_.4s_ease-out_both] text-[clamp(1.15rem,2vw,1.4rem)] font-bold leading-relaxed text-ink-soft">{h.sub}</p>
          <div className="mt-9 flex animate-[rise_.8s_.55s_ease-out_both] flex-wrap items-center gap-4">
            <ShopButton t={t} lang={lang} size="lg" />
            <button type="button" onClick={() => scrollToId("promise")} className="group inline-flex items-center gap-2 rounded-2xl px-4 py-3 font-bold text-teal hover:bg-blue-light/50">
              {h.secondary}
              <ChevronDown className="h-5 w-5 transition-transform group-hover:translate-y-0.5" aria-hidden />
            </button>
          </div>
          <ul className="mt-9 flex animate-[rise_.8s_.7s_ease-out_both] flex-wrap gap-2.5">
            {h.chips.map((c, i) => {
              const Icon = chipIcons[i];
              return (
                <li key={c} className="inline-flex items-center gap-2 rounded-full border border-blue-light bg-white/70 px-3.5 py-2 text-sm font-bold text-teal">
                  <Icon className="h-4 w-4 text-orange-dark" aria-hidden />
                  {c}
                </li>
              );
            })}
          </ul>
        </div>
        <div className="animate-[rise_1s_.3s_cubic-bezier(.2,.75,.1,1)_both]">
          <Stage label={h.title} />
        </div>
      </div>

      <div className="relative overflow-hidden border-y border-teal-2 bg-teal py-4 text-cream" aria-hidden>
        <div className="marquee-track flex w-max gap-10" style={{ ["--dur" as string]: "38s" }}>
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0 items-center gap-10">
              {[h.sub, ...h.chips, h.titleB, ...h.chips].map((c, i) => (
                <span key={`${k}-${i}`} className="flex items-center gap-10 whitespace-nowrap text-lg font-bold">
                  {c}
                  <IsoBox tone={i % 2 ? "orange" : "sand"} className="h-6 w-6" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
