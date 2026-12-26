"use client";

import { useEffect, useRef } from "react";
import { ChevronDown, CreditCard, RefreshCcw, Truck } from "lucide-react";

import type { Dict, Locale } from "@/content/site";
import { ShopButton, scrollToId } from "./chrome";
import { MARK_VIEWBOX } from "./brand-art";
import { Mark, MarkParts } from "./logo";
import { ensureGsap, prefersReducedMotion } from "./motion";
import { createOrbit } from "./orbit-motion";

/** Seconds until the opening curtain has lifted (0 when it is not showing). */
const boot = () => (document.documentElement.classList.contains("intro") ? 2.55 : 0);

/**
 * The logo tells its own story: the box closes, then a kraft parcel leaves from the front and
 * flies around it, and the orbit is drawn in its wake. It rests as the untouched logo,
 * and every ten seconds the line runs out and the next parcel draws it again.
 */
function LogoStage({ label }: { label: string }) {
  const svg = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = svg.current;
    if (!el) return;
    const { gsap } = ensureGsap();
    gsap.set(el, { opacity: 1, animation: "none" });
    if (prefersReducedMotion()) return;
    const [left, right, top] = [".mk-left", ".mk-right", ".mk-top"].map((s) => el.querySelector<SVGPathElement>(s)!);
    const cube = [left, right, top];
    const orbit = createOrbit(el, gsap, 0.15);

    const loop = gsap.timeline({ paused: true, repeat: -1 });
    orbit.wipe(loop, 5.3, 1.3);
    orbit.draw(loop, 6.7, 3.1); // ends at 10

    const intro = gsap.timeline({ delay: boot(), onComplete: () => void loop.play(0) });
    orbit.clear();
    intro
      .from(left, { x: -120, y: 69, opacity: 0, duration: 1, ease: "power3.out" }, 0.1)
      .from(right, { x: 120, y: 69, opacity: 0, duration: 1, ease: "power3.out" }, 0.2)
      .from(top, { y: -150, opacity: 0, duration: 0.9, ease: "power3.out" }, 0.45);
    orbit.draw(intro, 1.15, 3.1);

    // no need to animate what nobody sees
    const io = new IntersectionObserver(([e]) => {
      if (intro.progress() < 1) return;
      if (e.isIntersecting) loop.play();
      else loop.pause();
    });
    io.observe(el);
    return () => {
      io.disconnect();
      intro.kill();
      loop.kill();
      orbit.reset();
      gsap.set(cube, { clearProps: "all" });
    };
  }, []);

  return (
    <svg ref={svg} data-hero-mark viewBox={MARK_VIEWBOX} className="block h-auto w-full overflow-visible" role="img" aria-label={label}>
      <MarkParts sweep="js" parcel />
    </svg>
  );
}

const rise = (delay: number, dur = 0.8) => ({ animation: `rise ${dur}s calc(var(--boot, 0s) + ${delay}s) cubic-bezier(.2,.75,.1,1) both` });

/** Orange packing tape printed with the "On Orange" logo (guidelines page 14), running across the page. */
export function PackingTape({ words }: { words: string[] }) {
  return (
    <div className="relative overflow-hidden bg-orange py-3.5" aria-hidden>
      <div className="marquee-track flex w-max" style={{ ["--dur" as string]: "46s" }}>
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {[...words, ...words].map((w, i) => (
              <span key={i} className="flex items-center whitespace-nowrap text-lg font-bold text-forest">
                <Mark tone="onOrange" className="mx-9 h-9 w-auto" />
                {w}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Hero({ t, lang }: { t: Dict; lang: Locale }) {
  const h = t.home;
  const chipIcons = [Truck, CreditCard, RefreshCcw];
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="pattern pointer-events-none absolute inset-0" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-x-10 gap-y-12 px-5 pb-16 pt-12 md:px-8 lg:min-h-[min(calc(100svh-80px-64px),760px)] lg:grid-cols-[1.02fr_0.98fr] lg:py-16">
        <div>
          <p className="kicker" style={rise(0, 0.6)}>
            {h.kicker}
          </p>
          <h1 className="heading mt-5 text-title rtl:text-[clamp(2.6rem,6.1vw,5rem)] ltr:text-[min(7.9vw,3.25rem)] ltr:lg:text-[min(3.6vw,3.25rem)]">
            <span className="sr-only">{h.title}</span>
            <span aria-hidden className="block" style={rise(0.1)}>
              {h.titleA}
            </span>
            <span aria-hidden className="block" style={rise(0.22)}>
              {h.titleB}
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-[clamp(1.15rem,1.9vw,1.4rem)] leading-relaxed text-soft" style={rise(0.36)}>
            {h.sub}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3" style={rise(0.5)}>
            <ShopButton t={t} lang={lang} size="lg" />
            <button type="button" onClick={() => scrollToId("journey")} className="group inline-flex h-16 items-center gap-2 rounded-xl px-5 text-lg font-bold text-title transition-colors hover:bg-tint">
              {h.secondary}
              <ChevronDown className="h-5 w-5 text-orange transition-transform duration-300 group-hover:translate-y-1" aria-hidden />
            </button>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-7 gap-y-3" style={rise(0.64)}>
            {h.chips.map((c, i) => {
              const Icon = chipIcons[i];
              return (
                <li key={c} className="inline-flex items-center gap-2.5 font-semibold text-ink">
                  <Icon className="h-5 w-5 text-orange" aria-hidden />
                  {c}
                </li>
              );
            })}
          </ul>
        </div>
        <div className="mx-auto w-full max-w-[380px] px-2 sm:max-w-[460px] lg:max-w-[580px]">
          <LogoStage label={t.name} />
        </div>
      </div>
      <PackingTape words={[...h.chips, h.title]} />
    </section>
  );
}
