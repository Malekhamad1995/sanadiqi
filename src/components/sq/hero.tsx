"use client";

import { useEffect, useRef } from "react";
import { ChevronDown, CreditCard, RefreshCcw, Truck } from "lucide-react";

import type { Dict, Locale } from "@/content/site";
import { KraftShape } from "./box";
import { ShopButton, scrollToId } from "./chrome";
import { MARK_VIEWBOX } from "./brand-art";
import { Mark, MarkParts, ORBIT, orbitPoint } from "./logo";
import { ensureGsap, prefersReducedMotion } from "./motion";

/** Seconds until the opening curtain has lifted (0 when it is not showing). */
const boot = () => (document.documentElement.classList.contains("intro") ? 2.55 : 0);

/**
 * The logo tells its own story: the box closes, a kraft parcel leaves from the front and flies
 * around it, and the orbit is drawn in its wake. The finished logo then rests untouched,
 * and every few seconds another parcel goes out for delivery.
 */
function LogoStage({ label }: { label: string }) {
  const svg = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = svg.current;
    if (!el) return;
    const { gsap } = ensureGsap();
    const q = <T extends Element>(s: string) => el.querySelector<T>(s)!;
    const [left, right, top, sweep] = [q(".mk-left"), q(".mk-right"), q(".mk-top"), q(".mk-sweep")];
    const back = q<SVGGElement>("[data-back]");
    const front = q<SVGGElement>("[data-front]");
    const cube = [left, right, top];

    // `size` lets the parcel pop in and out; `turn` is the share of the lap already flown
    const fly = { turn: 0, size: 0 };
    const place = () => {
      const p = orbitPoint(ORBIT.start + fly.turn * 360);
      const s = 0.15 * (1 + 0.22 * p.depth) * fly.size;
      const m = `translate(${p.x.toFixed(2)} ${p.y.toFixed(2)}) scale(${Math.max(s, 0.0001).toFixed(4)}) translate(-224 -233)`;
      front.setAttribute("transform", m);
      back.setAttribute("transform", m);
      front.style.visibility = p.behind || fly.size === 0 ? "hidden" : "visible";
      back.style.visibility = p.behind && fly.size > 0 ? "visible" : "hidden";
    };
    place();
    gsap.set(el, { opacity: 1, animation: "none" });
    if (prefersReducedMotion()) return;

    const lap = (tl: gsap.core.Timeline, at: string | number, dur: number) =>
      tl
        .set(fly, { turn: 0, size: 0 }, at)
        .to(fly, { size: 1, duration: 0.35, ease: "back.out(2)", onUpdate: place }, at)
        .to(fly, { turn: 1, duration: dur, ease: "power1.inOut", onUpdate: place }, "<0.15")
        .to(fly, { size: 0, duration: 0.3, ease: "back.in(2)", onUpdate: place }, ">-0.12");

    const idle = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 2.6 });
    lap(idle, 0, 3.4);

    const intro = gsap.timeline({ delay: boot(), onComplete: () => void idle.play() });
    intro
      .set(sweep, { strokeDashoffset: 1.06 })
      .from(left, { x: -210, y: 121, opacity: 0, duration: 0.85, ease: "power4.out" }, 0.1)
      .from(right, { x: 210, y: 121, opacity: 0, duration: 0.85, ease: "power4.out" }, 0.2)
      .from(top, { y: -260, opacity: 0, duration: 0.7, ease: "power3.in" }, 0.5)
      // the lid lands and the whole box takes the weight
      .to(cube, { y: 9, duration: 0.09, ease: "power2.out" }, 1.2)
      .to(cube, { y: 0, duration: 0.6, ease: "elastic.out(1.1, 0.45)" }, 1.29);
    lap(intro, 1.45, 1.9);
    intro.fromTo(sweep, { strokeDashoffset: 1.06 }, { strokeDashoffset: 0, duration: 1.9, ease: "power1.inOut" }, 1.6);

    // no need to animate what nobody sees
    const io = new IntersectionObserver(([e]) => {
      if (intro.progress() < 1) return;
      if (e.isIntersecting) idle.play();
      else idle.pause();
    });
    io.observe(el);
    return () => {
      io.disconnect();
      intro.kill();
      idle.kill();
      gsap.set([...cube, sweep], { clearProps: "all" });
    };
  }, []);

  return (
    <svg ref={svg} data-hero-mark viewBox={MARK_VIEWBOX} className="block h-auto w-full overflow-visible" role="img" aria-label={label}>
      <g data-back style={{ visibility: "hidden" }}>
        <KraftShape />
      </g>
      <MarkParts sweep />
      <g data-front style={{ visibility: "hidden" }}>
        <KraftShape />
      </g>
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
