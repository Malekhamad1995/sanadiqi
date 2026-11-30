"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, CircleCheck, PackageCheck, Truck } from "lucide-react";

import { APP_URL, type Dict, type Locale } from "@/content/site";
import { BoxShape, CartShape, type BoxTone } from "./box";
import { InstallButton, scrollToId } from "./chrome";
import { ensureGsap, prefersReducedMotion, useGsap } from "./motion";
import { SplitWords } from "./split-words";

/** If the merchant arrives from Shopify (…?shop=store.myshopify.com), greet the store by name. */
function useShop() {
  const [shop, setShop] = useState<string | null>(null);
  useEffect(() => {
    const raw = new URLSearchParams(window.location.search).get("shop");
    if (!raw) return;
    // only a plain store domain is ever shown
    const clean = raw.trim().toLowerCase();
    if (!/^[a-z0-9][a-z0-9-]{0,60}\.myshopify\.com$/.test(clean)) return;
    const id = requestAnimationFrame(() => setShop(clean.replace(/\.myshopify\.com$/, "")));
    return () => cancelAnimationFrame(id);
  }, []);
  return shop;
}

export function Welcome({ t }: { t: Dict }) {
  const shop = useShop();
  if (!shop) return null;
  const [before, after] = t.welcome.line.split("{shop}");
  return (
    <div className="relative z-10 mx-auto mb-6 flex max-w-7xl px-5 md:px-8">
      <div className="flex w-full flex-col gap-3 rounded-3xl bg-ink p-4 text-cream shadow-[0_20px_50px_-20px_rgb(15_76_92/0.7)] sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <p className="flex items-center gap-3">
          <span className="relative flex h-3 w-3">
            <span className="ping-soft absolute inset-0 rounded-full bg-orange-light" />
            <span className="relative h-3 w-3 rounded-full bg-orange" />
          </span>
          <span>
            <b className="font-semibold">{t.welcome.hi} 👋</b> <span className="text-cream/80">{before}</span>
            <b className="font-semibold text-orange-light" dir="ltr">
              {shop}
            </b>
            <span className="text-cream/80">{after}</span>
          </span>
        </p>
        <a href={APP_URL} className="shrink-0 rounded-xl bg-cream px-5 py-2.5 text-center text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5">
          {t.welcome.cta}
        </a>
      </div>
    </div>
  );
}

const SLOTS: { x: number; y: number; tone: BoxTone }[] = [
  { x: 26, y: 35.1, tone: "teal" },
  { x: 65, y: 35.1, tone: "teal" },
  { x: 45.5, y: -2.9, tone: "orange" },
  { x: 45.5, y: -40.9, tone: "sand" },
  { x: 45.5, y: -78.9, tone: "teal" },
];

/**
 * The cart rolls in, boxes drop into it one by one, it rolls out to deliver, and again.
 * "Drop a box" adds one more to the pile (up to two on top).
 */
function Stage({ t, lang }: { t: Dict; lang: Locale }) {
  const svg = useRef<SVGSVGElement>(null);
  const [count, setCount] = useState(128);
  const [order, setOrder] = useState(1042);
  const extra = useRef(0);
  const busy = useRef(false);
  const reduced = useRef(false);

  useEffect(() => {
    const el = svg.current;
    if (!el) return;
    reduced.current = prefersReducedMotion();
    const { gsap } = ensureGsap();
    const cart = el.querySelector<SVGGElement>("[data-cart]")!;
    const drops = Array.from(el.querySelectorAll<SVGGElement>("[data-drop]"));
    const wheels = Array.from(el.querySelectorAll<SVGGElement>("[data-wheel]"));
    if (reduced.current) {
      drops.slice(0, 3).forEach((d) => gsap.set(d, { y: 0, opacity: 1 }));
      return;
    }
    const spin = (deg: number, dur: number) => wheels.map((w, i) => gsap.to(w, { rotation: `+=${deg}`, svgOrigin: i ? "99 106" : "43 106", duration: dur, ease: "power2.inOut" }));
    const land = () => {
      setCount((c) => c + 1);
      setOrder((o) => o + 1);
    };
    const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.4, onRepeat: () => (extra.current = 0) });
    tl.set(drops, { y: -170, opacity: 0 })
      .set(cart, { x: -190 })
      .add(() => {
        busy.current = true;
        spin(540, 1.4);
      })
      .to(cart, { x: 0, duration: 1.4, ease: "power3.out" })
      .add(() => void (busy.current = false));
    [0, 1, 2].forEach((i) => {
      tl.to(drops[i], { opacity: 1, duration: 0.01 }, "+=0.35").to(drops[i], { y: 0, duration: 0.8, ease: "bounce.out", onComplete: land }, "<");
    });
    tl.to({}, { duration: 2.6 })
      .add(() => {
        busy.current = true;
        spin(720, 1.3);
      })
      .to(cart, { x: 230, duration: 1.3, ease: "power3.in" })
      .add(() => void (busy.current = false));
    // the extras dropped by hand leave with the cart, then reset
    return () => {
      tl.kill();
    };
  }, []);

  const drop = () => {
    const el = svg.current;
    if (!el || busy.current || extra.current >= 2) return;
    const { gsap } = ensureGsap();
    const d = el.querySelectorAll<SVGGElement>("[data-drop]")[3 + extra.current];
    extra.current += 1;
    if (reduced.current) {
      gsap.set(d, { y: 0, opacity: 1 });
    } else {
      gsap.fromTo(d, { y: -170, opacity: 1 }, { y: 0, duration: 0.85, ease: "bounce.out" });
    }
    setCount((c) => c + 1);
    setOrder((o) => o + 1);
  };

  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      <div className="relative aspect-[1/0.9] w-full">
      {/* ground */}
      <div aria-hidden="true" className="absolute inset-x-[6%] bottom-[4%] h-px bg-[repeating-linear-gradient(to_right,rgb(15_76_92/0.25)_0_10px,transparent_10px_20px)]" />
      <svg ref={svg} viewBox="-30 -95 180 216" className="absolute inset-0 h-full w-full overflow-visible" role="img" aria-label={t.name}>
        <ellipse cx="65" cy="117" rx="52" ry="4" fill="rgb(15 76 92 / .12)" />
        <g data-cart>
          {SLOTS.map((s, i) => (
            <g key={i} transform={`translate(${s.x} ${s.y}) scale(0.45)`}>
              <g data-drop style={{ opacity: 0 }}>
                <BoxShape tone={s.tone} />
              </g>
            </g>
          ))}
          <CartShape />
        </g>
      </svg>

      {/* floating cards */}
      <div className="float absolute start-[-2%] top-[2%] w-[210px] rounded-2xl bg-white/90 p-3.5 shadow-[0_20px_40px_-18px_rgb(15_76_92/0.45)] backdrop-blur" style={{ ["--r" as string]: "-3deg" }}>
        <p className="flex items-center gap-2 text-sm font-semibold">
          <PackageCheck className="h-4 w-4 text-orange" />
          {t.hero.cards.order.replace("1042", String(order))}
        </p>
        <p className="mt-1 text-xs text-ink/80">{t.hero.cards.orderSub}</p>
      </div>
      <div className="float absolute end-[-5%] top-[38%] w-[190px] rounded-2xl bg-ink p-3.5 text-cream shadow-[0_20px_40px_-18px_rgb(15_76_92/0.7)]" style={{ ["--r" as string]: "3deg", animationDelay: "-1.6s" }}>
        <p className="flex items-center gap-2 text-sm font-semibold">
          <Truck className="h-4 w-4 text-orange-light" />
          {t.hero.cards.courier}
        </p>
        <p className="mt-1 text-xs text-cream/70">{t.hero.cards.courierSub}</p>
      </div>
      <div className="float absolute end-[4%] top-[8%] rounded-2xl border border-teal-light/40 bg-cream/95 px-3.5 py-2.5 shadow-[0_16px_30px_-16px_rgb(15_76_92/0.5)]" style={{ ["--r" as string]: "-2deg", animationDelay: "-3s" }}>
        <p className="flex items-center gap-2 text-xs font-semibold text-teal">
          <CircleCheck className="h-4 w-4" />
          {t.hero.cards.cash}
        </p>
        <p className="mt-0.5 text-sm font-bold" dir="ltr">
          {t.hero.cards.cashSub}
        </p>
      </div>

      </div>
      {/* drop a box */}
      <div className="mt-2 flex items-center justify-center gap-3">
        <button type="button" onClick={drop} className="rounded-full border-2 border-ink bg-cream px-4 py-2 text-sm font-semibold transition-transform hover:-translate-y-0.5 active:translate-y-0.5">
          + {t.hero.drop}
        </button>
        <span className="rounded-full bg-ink/5 px-3 py-2 text-sm tabular-nums" aria-live="polite">
          <b className="font-bold text-orange">{count.toLocaleString(lang === "ar" ? "ar-EG" : "en-US")}</b> {t.hero.orders}
        </span>
      </div>
    </div>
  );
}

export function Hero({ t, lang }: { t: Dict; lang: Locale }) {
  const root = useRef<HTMLElement>(null);
  useGsap(root, ({ gsap, reduced }) => {
    if (reduced) return;
    gsap.from("[data-word]", { yPercent: 115, duration: 1, ease: "power4.out", stagger: 0.06, delay: 0.1 });
    gsap.from("[data-fade]", { y: 24, opacity: 0, duration: 0.8, stagger: 0.08, delay: 0.4, ease: "power3.out", clearProps: "transform,opacity" });
    gsap.from("[data-stage]", { scale: 0.9, opacity: 0, duration: 1.1, delay: 0.2, ease: "power3.out", clearProps: "transform,opacity" });
  });
  return (
    <section ref={root} className="iso-grid relative overflow-hidden pb-10 pt-28 md:pb-16 md:pt-32">
      <Welcome t={t} />
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 md:grid-cols-[1.05fr_1fr] md:px-8">
        <div>
          <p data-fade className="inline-flex items-center gap-2 rounded-full bg-ink/5 px-3 py-1.5 text-sm text-ink/75">
            <span className="relative flex h-2.5 w-2.5">
              <span className="ping-soft absolute inset-0 rounded-full bg-orange" />
              <span className="relative h-2.5 w-2.5 rounded-full bg-orange" />
            </span>
            {t.hero.kicker}
          </p>
          <h1 className="mt-6 text-[12vw] font-extrabold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
            {t.hero.title.map((line, i) => (
              <span key={i} className={`block ${i === 1 ? "relative w-fit text-orange" : ""}`}>
                <SplitWords text={line} />
                {i === 1 ? <span aria-hidden="true" className="tape-strip absolute -bottom-1 start-0 h-2.5 w-full -rotate-1 rounded-sm opacity-90" /> : null}
              </span>
            ))}
          </h1>
          <p data-fade className="mt-7 max-w-xl text-lg leading-relaxed text-ink/80">
            {t.hero.sub}
          </p>
          <div data-fade className="mt-9 flex flex-wrap items-center gap-4">
            <InstallButton t={t} lang={lang} size="lg" />
            <button type="button" onClick={() => scrollToId("journey")} className="inline-flex items-center gap-2 rounded-2xl px-5 py-4 font-semibold text-ink transition-colors hover:bg-ink/5">
              {t.how}
              <ArrowDown className="h-5 w-5" />
            </button>
          </div>
        </div>
        <div data-stage>
          <Stage t={t} lang={lang} />
        </div>
      </div>
    </section>
  );
}

export function Strip({ t }: { t: Dict }) {
  const run = [...t.strip, ...t.strip];
  return (
    <div className="relative z-10 overflow-hidden bg-ink py-4 text-cream" aria-hidden="true">
      <div className="marquee-track flex w-max items-center gap-10 whitespace-nowrap text-xl font-semibold md:text-2xl">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center gap-10">
            {run.map((s, i) => (
              <span key={i} className="flex items-center gap-10">
                {s}
                <svg viewBox="18 20 84 88" className="h-6 w-6">
                  <BoxShape tone={i % 3 === 0 ? "orange" : "sand"} />
                </svg>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
