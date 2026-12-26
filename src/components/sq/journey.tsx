"use client";

import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from "react";
import { Check, CircleCheckBig, ClipboardCheck, DoorOpen, Gift, House, MapPin, PackageOpen, Phone, Plus, RefreshCcw, ShoppingBag, ShoppingCart, Sparkles, ToyBrick, Truck, Undo2, Wallet } from "lucide-react";

import { CATEGORIES, POLICY, fill, type Dict, type Locale, type StageId } from "@/content/site";
import { KRAFT, KraftBox, KraftShape } from "./box";
import { Mark } from "./logo";
import { ensureGsap, prefersReducedMotion, useGsap } from "./motion";
import { SplitWords } from "./split-words";

const ICONS: Record<StageId, typeof ShoppingBag> = {
  browse: ShoppingBag,
  checkout: ClipboardCheck,
  pack: PackageOpen,
  road: Truck,
  door: DoorOpen,
  exchange: RefreshCcw,
};
const TILE_ICONS = [House, Sparkles, ToyBrick, Gift];

const ORDER = "#1042";
/** Kit colours only. */
const CONFETTI = ["#F17B27", "#176449", "#F7B07D", "#45836D", "#D86A1F", "#D1E0DB", "#F9CAA9", "#176449", "#F17B27", "#45836D"];

/** Something finished: green on the light theme, cream on the dark one, where cards are already green. */
const DONE = "bg-green text-white dark:bg-cream dark:text-green";
const CARD = "rounded-xl border border-line bg-surface";

/** True while the element is on screen, so each stop plays when it is seen and rests when it is not. */
function useOnScreen(ref: RefObject<HTMLElement | null>) {
  const [on, setOn] = useState(true);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.intersectionRatio >= 0.35) setOn(true);
        else if (!e.isIntersecting) setOn(false);
      },
      { threshold: [0, 0.35] },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [ref]);
  return on;
}

/** Cross-fades from one state of a control to the next, in the same place. */
function Swap({ on, delay, from, to, className }: { on: boolean; delay: number; from: ReactNode; to: ReactNode; className: string }) {
  const style = { transitionDelay: on ? `${delay}ms` : "0ms" };
  const base = "absolute inset-0 flex items-center justify-center gap-1.5 font-bold transition-[opacity,transform] duration-300";
  return (
    <span className={`relative block ${className}`}>
      <span style={style} className={`${base} rounded-[inherit] bg-orange text-white ${on ? "opacity-0" : "opacity-100"}`}>
        {from}
      </span>
      <span style={style} className={`${base} rounded-[inherit] ${DONE} ${on ? "scale-100 opacity-100" : "scale-95 opacity-0"}`}>
        {to}
      </span>
    </span>
  );
}

function Tick({ on, delay, className = "rounded-full" }: { on: boolean; delay: number; className?: string }) {
  return (
    <span className={`relative flex h-6 w-6 shrink-0 items-center justify-center border-2 border-line ${className}`}>
      <span
        style={{ transitionDelay: on ? `${delay}ms` : "0ms" }}
        className={`absolute -inset-0.5 flex items-center justify-center rounded-[inherit] transition-transform duration-300 ease-[cubic-bezier(.3,1.6,.5,1)] ${DONE} ${on ? "scale-100" : "scale-0"}`}
      >
        <Check className="h-4 w-4" strokeWidth={3} />
      </span>
    </span>
  );
}

/* ------------------------------------------------------------------ packing: flaps fold in, tape runs across */

const FLAP = 145;
/** A flap's outline while it stands at `deg` from closed. It turns on the hinge a → b; (dx, dy) points to the seam. */
function flap(a: [number, number], b: [number, number], dx: number, dy: number, deg: number) {
  const r = (deg * Math.PI) / 180;
  const x = dx * Math.cos(r);
  const y = dy * Math.cos(r) - FLAP * Math.sin(r);
  return `${a} ${b} ${b[0] + x},${b[1] + y} ${a[0] + x},${a[1] + y}`;
}
const backFlap = (deg: number) => flap([252, 0], [449, 114], -126, 72.5, deg);
const frontFlap = (deg: number) => flap([0, 145], [198, 259], 126, -72.5, deg);

function PackingBox({ on, className }: { on: boolean; className?: string }) {
  const id = useId().replace(/[^\w-]/g, "");
  const back = useRef<SVGPolygonElement>(null);
  const front = useRef<SVGPolygonElement>(null);
  const tape = useRef<SVGPathElement>(null);

  useEffect(() => {
    const { gsap } = ensureGsap();
    const p = { b: 118, f: 128, t: 1 };
    const draw = () => {
      back.current?.setAttribute("points", backFlap(p.b));
      front.current?.setAttribute("points", frontFlap(p.f));
      tape.current?.setAttribute("stroke-dashoffset", String(p.t));
    };
    if (prefersReducedMotion()) return;
    if (!on) {
      // reopen once the window has faded away
      const later = gsap.delayedCall(0.5, draw);
      return () => void later.kill();
    }
    draw();
    const tl = gsap
      .timeline({ delay: 1.3, onUpdate: draw })
      .to(p, { b: 0, duration: 0.6, ease: "power2.inOut" })
      .to(p, { f: 0, duration: 0.6, ease: "power2.inOut" }, "-=0.35")
      .to(p, { t: 0, duration: 0.6, ease: "power2.inOut" }, "+=0.05");
    return () => void tl.kill();
  }, [on]);

  return (
    <svg viewBox="-76 -164 580 646" className={className}>
      <defs>
        <mask id={id} maskUnits="userSpaceOnUse" x="80" y="40" width="300" height="250">
          <path ref={tape} d="M112 63 L323 187 V280" fill="none" stroke="#fff" strokeWidth="90" pathLength={1} strokeDasharray="1 2" strokeDashoffset={0} />
        </mask>
      </defs>
      <ellipse cx="225" cy="463" rx="240" ry="17" fill="rgb(14 59 43 / .18)" />
      <KraftShape tape={false} />
      <polygon points="252,0 449,114 198,259 0,145" fill={KRAFT.left} />
      <polygon points="252,0 449,114 449,136 252,22 0,167 0,145" fill={KRAFT.right} />
      <polygon points="252,22 414,134 198,259 19,156" fill="#2B2B2B" opacity=".28" />
      <polygon ref={back} points={backFlap(0)} fill={KRAFT.top} />
      <polygon ref={front} points={frontFlap(0)} fill={KRAFT.top} />
      <g mask={`url(#${id})`}>
        <polygon points="146,60 343,175 303,198 106,83" fill={KRAFT.tape} />
        <polygon points="303,198 343,175 343,246 303,269" fill={KRAFT.tapeSide} />
      </g>
    </svg>
  );
}

const BARS = [2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 1, 2, 3, 1];
const BARCODE = BARS.map((w, i) => ({ w, x: BARS.slice(0, i).reduce((a, b) => a + b + 1.4, 0) }));
const BARCODE_WIDTH = BARS.reduce((a, b) => a + b + 1.4, -1.4);

/** The guide's dashed shipping label. */
function ShipTo() {
  return (
    <div dir="ltr" className="w-full rounded-lg border-2 border-dashed border-title/25 bg-page p-2.5 dark:border-title/45">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-title">SHIP TO</span>
        <Mark className="h-7 w-auto" />
      </div>
      <div className="mt-1 flex flex-col gap-1.5">
        <span className="h-1.5 w-4/5 rounded-full bg-title/15" />
        <span className="h-1.5 w-3/5 rounded-full bg-title/15" />
      </div>
      <div className="mt-2.5 flex items-end justify-between gap-2 text-title">
        <svg viewBox={`0 0 ${BARCODE_WIDTH} 18`} preserveAspectRatio="none" className="h-5 min-w-0 flex-1">
          {BARCODE.map((b, i) => (
            <rect key={i} x={b.x} width={b.w} height="18" fill="currentColor" />
          ))}
        </svg>
        <span className="text-xs font-bold leading-none">{ORDER}</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ the road: the parcel drives, the route fills behind it */

const ROUTE = "M44 126 H138 Q152 126 152 112 V66 Q152 52 166 52 H286 Q300 52 300 66 V88 Q300 102 314 102 H398 Q412 102 412 88 V54";

function RoadMap({ on, rtl, className }: { on: boolean; rtl: boolean; className?: string }) {
  const route = useRef<SVGPathElement>(null);
  const parcel = useRef<SVGGElement>(null);

  useEffect(() => {
    const line = route.current;
    const box = parcel.current;
    if (!line || !box) return;
    const { gsap } = ensureGsap();
    const length = line.getTotalLength();
    const p = { at: 0.55 };
    const draw = () => {
      const { x, y } = line.getPointAtLength(p.at * length);
      box.setAttribute("transform", `translate(${rtl ? 480 - x : x} ${y})`);
      line.setAttribute("stroke-dashoffset", String(1 - p.at));
    };
    draw();
    if (!on || prefersReducedMotion()) return;
    const tl = gsap
      .timeline({ repeat: -1, repeatDelay: 0.3, onUpdate: draw })
      .set(p, { at: 0 })
      .fromTo(box, { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0)
      .to(p, { at: 1, duration: 4.6, ease: "power1.inOut" }, 0.3)
      .to(box, { opacity: 0, duration: 0.4 }, "+=1.4");
    return () => void tl.kill();
  }, [on, rtl]);

  return (
    <svg viewBox="0 0 480 160" className={className}>
      <g transform={rtl ? "matrix(-1 0 0 1 480 0)" : undefined}>
        <rect width="480" height="160" className="fill-mist/70 dark:fill-green" />
        {/* parks and blocks */}
        <g className="fill-green/20 dark:fill-forest/50">
          <rect x="168" y="68" width="116" height="42" rx="8" />
          <rect x="428" y="118" width="70" height="60" rx="8" />
          <rect x="-10" y="-10" width="70" height="46" rx="8" />
        </g>
        <g className="fill-white/55 dark:fill-forest/25">
          <rect x="76" y="-10" width="60" height="46" rx="6" />
          <rect x="-10" y="68" width="70" height="42" rx="6" />
          <rect x="76" y="68" width="60" height="42" rx="6" />
          <rect x="168" y="-10" width="52" height="46" rx="6" />
          <rect x="236" y="-10" width="48" height="46" rx="6" />
          <rect x="316" y="-10" width="80" height="96" rx="6" />
          <rect x="428" y="-10" width="70" height="96" rx="6" />
          <rect x="168" y="142" width="116" height="40" rx="6" />
          <rect x="316" y="118" width="80" height="60" rx="6" />
          <rect x="76" y="142" width="60" height="40" rx="6" />
        </g>
        <path d="M0 52 H300 M0 126 H300 M68 0 V160 M152 0 V160 M300 0 V160 M300 102 H480 M412 0 V160" fill="none" strokeWidth="13" className="stroke-white dark:stroke-cream/15" />
        {/* the way ahead, then the way travelled */}
        <path d={ROUTE} fill="none" strokeWidth="4" strokeLinecap="round" strokeDasharray="0.1 9" className="stroke-orange" />
        <path ref={route} d={ROUTE} fill="none" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 2" strokeDashoffset={0.45} className="stroke-orange" />
        <circle cx="44" cy="126" r="7" className="fill-white stroke-orange" strokeWidth="4" />
        {/* home */}
        <g transform="translate(412 46)">
          <path d="M0 8 C-5 0 -17 -7 -17 -20 A17 17 0 0 1 17 -20 C17 -7 5 0 0 8Z" className="fill-green stroke-white dark:fill-cream dark:stroke-forest" strokeWidth="2.5" />
          <path d="M-8 -19 L0 -26.500 L8 -19 M-5.500 -21 V-13 H5.500 V-21" fill="none" strokeWidth="2.500" strokeLinecap="round" strokeLinejoin="round" className="stroke-white dark:stroke-green" />
        </g>
      </g>
      <g ref={parcel} transform={`translate(${rtl ? 252 : 228} 52)`}>
        <ellipse cy="9" rx="17" ry="4.500" fill="rgb(14 59 43 / .28)" />
        <g transform="translate(-16 -25) scale(.0735)">
          <KraftShape />
        </g>
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ the window */

/** The guide's browser window: what the customer sees at one stop of the journey. An illustration, so hidden from screen readers. */
function Screen({ id, t, lang, on }: { id: StageId; t: Dict; lang: Locale; on: boolean }) {
  const s = t.journey.screens;
  const row = (i: number): CSSProperties => ({ transitionDelay: on ? `${150 + i * 110}ms` : "0ms" });
  const show = `transition-[transform,opacity] duration-500 ease-out ${on ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`;
  const order = (
    <span dir="ltr" className="rounded-lg bg-tint px-3 py-1.5 text-sm font-bold text-title">
      {ORDER}
    </span>
  );
  const cart = (count: ReactNode) => (
    <span className="inline-flex items-center gap-2 rounded-lg bg-green px-3 py-1.5 text-sm font-bold text-white dark:bg-forest">
      <ShoppingCart className="h-4 w-4" />
      {s.browse.cart}
      {count}
    </span>
  );
  const title = s[id].title;
  let aside: ReactNode = order;
  let body: ReactNode;

  if (id === "browse") {
    aside = cart(
      <span className="relative h-5 w-5 rounded-full bg-white text-xs font-bold text-green">
        {[0, 1, 2].map((n) => {
          const visible = on ? n === 2 : n === 0;
          return (
            <span
              key={n}
              className={`absolute inset-0 flex items-center justify-center transition-opacity duration-200 ${visible ? "opacity-100" : "opacity-0"}`}
              style={{ transitionDelay: on ? "1100ms" : "0ms" }}
            >
              {n}
            </span>
          );
        })}
      </span>,
    );
    body = (
      <ul className="grid min-w-0 auto-rows-fr grid-cols-2 gap-3">
        {CATEGORIES.slice(0, 4).map((c, i) => {
          const Icon = TILE_ICONS[i];
          const added = i === 0 || i === 3;
          const at = i === 0 ? 700 : 1100;
          return (
            <li key={c.id} style={row(i)} className={`${CARD} flex flex-col gap-2.5 p-2.5 sm:flex-row sm:items-center sm:gap-3.5 ${show}`}>
              <span className="relative flex h-20 shrink-0 items-center justify-center rounded-lg bg-sand dark:bg-forest/45 sm:h-full sm:min-h-24 sm:w-24">
                <KraftBox className="w-14" style={added && on ? { animation: `hop .6s ${at}ms ease-out` } : undefined} />
                <span className="absolute end-1.5 top-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-green text-white dark:bg-cream dark:text-green">
                  <Icon className="h-4 w-4" />
                </span>
              </span>
              <span className="flex min-w-0 flex-1 flex-col gap-2">
                <span className="truncate text-sm font-bold text-title sm:whitespace-normal sm:text-base sm:leading-snug">{lang === "ar" ? c.ar : c.en}</span>
                <Swap
                  on={added && on}
                  delay={at}
                  className="h-9 rounded-lg text-sm"
                  from={
                    <>
                      <Plus className="h-4 w-4" strokeWidth={3} />
                      {s.browse.add}
                    </>
                  }
                  to={
                    <>
                      <Check className="h-4 w-4" strokeWidth={3} />
                      {s.browse.added}
                    </>
                  }
                />
              </span>
            </li>
          );
        })}
      </ul>
    );
  } else if (id === "checkout") {
    aside = cart(<span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-xs text-green">2</span>);
    const icons = [MapPin, Phone, Wallet];
    const widths = ["w-24 sm:w-44", "w-16 sm:w-28", "w-20 sm:w-36"];
    body = (
      <div className="flex min-w-0 flex-col gap-3">
        {s.checkout.rows.map((r, i) => {
          const Icon = icons[i];
          return (
            <div key={r} style={row(i)} className={`${CARD} flex flex-1 items-center gap-3 p-2.5 pe-4 ${show}`}>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-tint text-title">
                <Icon className="h-5 w-5" />
              </span>
              <span className="flex min-w-0 flex-1 flex-col gap-1.5">
                <span className="text-sm font-bold leading-snug text-title sm:text-base sm:leading-snug">{r}</span>
                <span className={`h-1.5 rounded-full bg-title/15 ${widths[i]}`} />
              </span>
              <Tick on={on} delay={600 + i * 280} />
            </div>
          );
        })}
        <div style={row(3)} className={show}>
          <Swap
            on={on}
            delay={1700}
            className="h-12 rounded-xl text-base"
            from={s.checkout.cta}
            to={
              <>
                <CircleCheckBig className="h-5 w-5 text-orange-60 dark:text-orange" />
                {s.checkout.done} <span dir="ltr">{ORDER}</span>
              </>
            }
          />
        </div>
      </div>
    );
  } else if (id === "pack") {
    const at = [500, 850, 1200, 2900];
    body = (
      <div className="flex min-w-0 flex-col gap-3 sm:flex-row">
        <ul className="flex flex-1 flex-col gap-3">
          {s.pack.items.map((it, i) => (
            <li key={it} style={row(i)} className={`${CARD} flex flex-1 items-center gap-3 px-3.5 py-3 text-sm font-bold text-title sm:text-base ${show}`}>
              <Tick on={on} delay={at[i]} className="rounded-md" />
              {it}
            </li>
          ))}
        </ul>
        <div style={row(2)} className={`${CARD} flex shrink-0 items-center gap-3 p-3 sm:w-52 sm:flex-col sm:justify-between ${show}`}>
          <PackingBox on={on} className="h-32 w-auto shrink-0 sm:-mt-1 sm:h-36" />
          <ShipTo />
        </div>
      </div>
    );
  } else if (id === "road") {
    body = (
      <div className="flex min-w-0 flex-col gap-3">
        <RoadMap on={on} rtl={t.dir === "rtl"} className={`w-full rounded-xl border border-line transition-opacity duration-500 ${on ? "opacity-100" : "opacity-0"}`} />
        <div className={`${CARD} flex flex-1 flex-col justify-center px-4 py-3 ${show}`} style={row(1)}>
          <p className="flex items-start gap-2.5 text-sm font-bold leading-relaxed text-title sm:text-base sm:leading-snug">
            <Truck className="mt-0.5 h-5 w-5 shrink-0 text-orange" />
            {s.road.msg}
          </p>
          <ol className="mt-3 grid grid-cols-3 gap-2 text-xs font-bold leading-snug text-soft sm:text-sm">
            {s.road.steps.map((st, i) => (
              <li key={st} className={i === 1 ? "text-title" : undefined}>
                <span className="mb-1.5 block h-1.5 overflow-hidden rounded-full bg-title/15">
                  <span
                    className={`block h-full origin-left rounded-full transition-transform duration-700 rtl:origin-right ${i === 0 ? "bg-green dark:bg-cream" : "bg-orange"} ${on ? (i === 0 ? "scale-x-100" : i === 1 ? "scale-x-[.6]" : "scale-x-0") : "scale-x-0"}`}
                    style={{ transitionDelay: on ? `${500 + i * 500}ms` : "0ms" }}
                  />
                </span>
                {st}
              </li>
            ))}
          </ol>
        </div>
      </div>
    );
  } else if (id === "door") {
    const leaf: CSSProperties = { transformBox: "fill-box", transformOrigin: "0% 50%", transition: "transform .9s .35s cubic-bezier(.5,0,.15,1)", transform: on ? "skewY(5deg) scaleX(.5)" : "none" };
    body = (
      <div className="flex min-w-0 flex-col gap-3">
        <div className="relative h-52 overflow-hidden rounded-xl border border-line bg-surface dark:bg-page">
          <div className="absolute inset-x-0 bottom-0 h-11 bg-sand" />
          <div className="absolute inset-0 flex items-end justify-center gap-5 pb-4 sm:gap-10">
            <svg viewBox="0 0 132 178" className="h-44 w-auto shrink-0">
              <path d="M4 172 V64 A62 62 0 0 1 128 64 V172Z" className="fill-forest dark:fill-cream/25" />
              <path d="M14 172 V64 A52 52 0 0 1 118 64 V172Z" fill="#F9CAA9" />
              <path d="M14 172 V150 H118 V172Z" fill="#F7B07D" />
              <g style={leaf}>
                <path d="M14 172 V64 A52 52 0 0 1 118 64 V172Z" fill="#176449" />
                <path d="M28 76 V66 A38 38 0 0 1 104 66 V76Z" fill="#D1E0DB" />
                <path d="M66 27 V76" stroke="#176449" strokeWidth="5" />
                <path d="M28 90 H104 V156 H28Z" fill="none" stroke="#45836D" strokeWidth="3" />
                <circle cx="108" cy="110" r="5" fill="#F17B27" />
              </g>
              <rect y="170" width="132" height="8" rx="2" className="fill-forest dark:fill-cream/40" />
            </svg>
            <div className="relative w-28 shrink-0 sm:w-32">
              <svg viewBox="0 0 130 12" className={`absolute -bottom-1.5 inset-x-0 transition-[opacity,transform] duration-500 ${on ? "scale-100 opacity-100" : "scale-50 opacity-0"}`} style={{ transitionDelay: on ? "550ms" : "0ms" }}>
                <ellipse cx="60" cy="6" rx="62" ry="5" fill="rgb(14 59 43 / .22)" />
              </svg>
              <KraftBox
                print="mark"
                className={`relative w-full transition-[transform,opacity] duration-700 ease-[cubic-bezier(.3,1.5,.5,1)] ${on ? "translate-y-0 opacity-100" : "-translate-y-16 opacity-0"}`}
                style={{ transitionDelay: on ? "400ms" : "0ms" }}
              />
              {CONFETTI.map((c, i) => (
                <span
                  key={i}
                  className="absolute left-1/2 top-5 h-2.5 w-1.5 rounded-[1px]"
                  style={
                    {
                      background: c,
                      opacity: 0,
                      animation: on ? `burst 1.5s ${1 + i * 0.04}s ease-out 3` : undefined,
                      "--x": `${(i - 4.5) * 17}px`,
                      "--y": `${-46 - ((i * 7) % 4) * 17}px`,
                      "--rot": `${(i % 2 ? 1 : -1) * 240}deg`,
                    } as CSSProperties
                  }
                />
              ))}
            </div>
          </div>
        </div>
        <div style={row(5)} className={`${CARD} flex flex-1 items-center justify-between gap-2 p-3 sm:ps-4 ${show}`}>
          <span className="flex items-center gap-2 whitespace-nowrap text-sm font-bold text-title sm:gap-2.5 sm:text-base">
            <Tick on={on} delay={1000} />
            {s.door.note}
          </span>
          <span className="flex h-11 items-center gap-2 whitespace-nowrap rounded-xl bg-orange px-4 text-sm font-bold text-white sm:px-5 sm:text-base">
            <PackageOpen className="hidden h-5 w-5 sm:block" />
            {s.door.open}
          </span>
        </div>
      </div>
    );
  } else {
    aside = <span className="hidden whitespace-nowrap rounded-lg bg-tint px-3 py-1.5 text-sm font-bold text-title sm:block">{fill(s.exchange.within, { days: POLICY.returnDays })}</span>;
    const options = [
      { label: s.exchange.swap, Icon: RefreshCcw, chosen: true },
      { label: s.exchange.back, Icon: Undo2, chosen: false },
    ];
    body = (
      <div className="flex min-w-0 flex-col gap-3">
        <div className="flex flex-1 items-stretch gap-3">
          <div style={row(0)} className={`${CARD} relative flex w-32 shrink-0 flex-col items-center justify-center gap-3 p-3 sm:w-52 ${show}`}>
            <span className="relative flex aspect-square w-full max-w-36 items-center justify-center">
              <svg
                viewBox="0 0 144 144"
                className={`absolute inset-0 h-full w-full transition-transform duration-1000 ease-[cubic-bezier(.5,0,.15,1)] ${on ? "rotate-0" : "rotate-180"}`}
                style={{ transitionDelay: on ? "300ms" : "0ms" }}
              >
                <circle cx="72" cy="72" r="64" className="fill-sand dark:fill-forest/45" />
                <g fill="none" stroke="#F17B27" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M10.200 55.400 A64 64 0 0 1 117.300 26.700 M118.500 12.500 V28 H103" />
                  <path d="M133.800 88.600 A64 64 0 0 1 26.700 117.300 M25.500 131.500 V116 H41" />
                </g>
              </svg>
              <KraftBox className="relative w-[46%]" />
            </span>
            <span className="text-center text-sm font-bold text-title">
              <span dir="ltr">{ORDER}</span>
              <span className="block whitespace-nowrap text-xs text-soft sm:hidden">{fill(s.exchange.within, { days: POLICY.returnDays })}</span>
            </span>
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-3">
            {options.map(({ label, Icon, chosen }, i) => (
              <span key={label} style={row(i + 1)} className={`${CARD} relative flex flex-1 items-center gap-3 p-3 sm:px-4 ${show}`}>
                {chosen ? (
                  <span className={`absolute -inset-px rounded-xl border-2 border-green transition-opacity duration-300 dark:border-cream ${on ? "opacity-100" : "opacity-0"}`} style={{ transitionDelay: on ? "900ms" : "0ms" }} />
                ) : null}
                <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-tint text-title sm:flex">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="flex-1 text-base font-bold text-title sm:text-lg">{label}</span>
                <Tick on={on && chosen} delay={900} />
              </span>
            ))}
          </div>
        </div>
        <p style={{ transitionDelay: on ? "1300ms" : "0ms" }} className={`flex items-center gap-2.5 rounded-xl px-4 py-3.5 text-sm font-bold sm:text-base ${DONE} ${show}`}>
          <CircleCheckBig className="h-5 w-5 shrink-0 text-orange-60 dark:text-orange" />
          {s.exchange.status}
        </p>
      </div>
    );
  }

  return (
    <div aria-hidden className="flex h-full flex-col overflow-hidden rounded-2xl bg-page text-ink shadow-[0_40px_80px_-34px_rgb(0_0_0/0.55)] dark:ring-1 dark:ring-cream/15">
      {/* title bar */}
      <div dir="ltr" className="flex items-center gap-4 bg-sand px-4 py-2.5">
        <span className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-orange" />
          <span className="h-2.5 w-2.5 rounded-full bg-orange-60" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-80" />
        </span>
        <span className="w-3/5 max-w-72 rounded-full bg-white px-3.5 py-1 text-xs text-charcoal/75 dark:bg-cream/10 dark:text-mist">sanadiqi.com</span>
      </div>
      {/* store header */}
      <div className="flex min-h-14 items-center justify-between gap-3 border-b border-line bg-surface px-4 py-2">
        <span className="flex min-w-0 items-center gap-2.5 text-base font-bold text-title sm:text-lg">
          <Mark className="h-8 w-auto shrink-0" />
          <span className="truncate">{title}</span>
        </span>
        {aside}
      </div>
      <div className="pattern grid flex-1 p-3.5 sm:p-4">{body}</div>
    </div>
  );
}

/** One stop on phones and tablets: it plays when it scrolls into view. */
function MobileStop({ id, t, lang }: { id: StageId; t: Dict; lang: Locale }) {
  const ref = useRef<HTMLDivElement>(null);
  const on = useOnScreen(ref);
  return (
    <div ref={ref}>
      <Screen id={id} t={t} lang={lang} on={on} />
    </div>
  );
}

/**
 * The box's journey: pinned on desktop; as you scroll, the box hops from stop to stop
 * and the window shows what the customer sees at each stop. Stacked on phones.
 */
export function Journey({ t, lang }: { t: Dict; lang: Locale }) {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const seen = useOnScreen(stage);
  const stages = t.journey.stages;
  const desc = (d: string) => fill(d, { days: POLICY.returnDays });

  useGsap(root, ({ gsap, ScrollTrigger, reduced }) => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const st = ScrollTrigger.create({
        trigger: root.current,
        pin: "[data-pin]",
        // below the sticky header (80px)
        start: "top 80px",
        end: () => `+=${window.innerHeight * 0.75 * stages.length}`,
        scrub: true,
        onUpdate: (self) => setActive(Math.min(stages.length - 1, Math.floor(self.progress * stages.length))),
      });
      return () => st.kill();
    });
    if (!reduced) {
      gsap.from("[data-j-head] [data-word]", { yPercent: 115, duration: 1, stagger: 0.05, ease: "power4.out", scrollTrigger: { trigger: root.current, start: "top 75%" } });
    }
    return () => mm.revert();
  });

  const at = active / (stages.length - 1);
  const dir = t.dir === "rtl" ? -1 : 1;
  const glide = "transition-transform duration-700 ease-[cubic-bezier(.5,0,.15,1)]";

  return (
    <section id="journey" ref={root} className="on-green relative bg-green text-cream">
      <div data-pin className="pattern-green relative flex min-h-[100svh] flex-col justify-center overflow-hidden py-20 lg:min-h-[calc(100svh-80px)] lg:py-6 lg:[@media(max-height:760px)]:py-3">
        <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
          <div data-j-head className="max-w-5xl">
            <p className="kicker lg:[@media(max-height:680px)]:!hidden">{t.journey.kicker}</p>
            <h2 className="heading mt-3 text-[clamp(2.1rem,3.6vw,3.2rem)] text-white lg:[@media(max-height:820px)]:mt-1 lg:[@media(max-height:820px)]:text-[2.1rem]">
              <SplitWords text={t.journey.title} />
            </h2>
            <p className="mt-2 text-lg text-mist lg:[@media(max-height:820px)]:mt-0.5 lg:[@media(max-height:820px)]:text-base lg:[@media(max-height:680px)]:hidden">{t.journey.sub}</p>
          </div>

          {/* the track: six stops, the box hops along */}
          <div className="relative mt-20 hidden lg:block lg:[@media(min-height:681px)_and_(max-height:820px)]:mt-14 lg:[@media(max-height:680px)]:mt-16" aria-hidden>
            <div className="absolute inset-x-6 top-1/2 h-1 -translate-y-1/2 rounded-full bg-cream/15" />
            <div className="absolute inset-x-6 top-1/2 h-1 -translate-y-1/2">
              <div className={`h-full origin-left bg-orange rtl:origin-right ${glide}`} style={{ transform: `scaleX(${at})` }} />
            </div>
            <ol className="relative flex justify-between">
              {stages.map((s, i) => {
                const Icon = ICONS[s.id as StageId];
                return (
                  <li key={s.id} className={`relative flex h-12 w-12 items-center justify-center rounded-xl bg-forest text-mist transition-transform duration-500 ${i === active ? "scale-110" : ""}`}>
                    <span className={`absolute inset-0 rounded-[inherit] bg-orange transition-opacity duration-300 ${i <= active ? "opacity-100" : "opacity-0"}`} style={{ transitionDelay: i === active ? "450ms" : "0ms" }} />
                    <Icon className={`relative h-5 w-5 transition-colors duration-300 ${i <= active ? "text-white" : ""}`} style={{ transitionDelay: i === active ? "450ms" : "0ms" }} />
                  </li>
                );
              })}
            </ol>
            {/* as wide as the track, so moving it by a share of its own width lands on a stop */}
            <div className={`pointer-events-none absolute inset-x-6 bottom-full mb-0.5 ${glide}`} style={{ transform: `translateX(${dir * at * 100}%)` }}>
              <div className="absolute -start-7 bottom-0 w-14">
                <KraftBox key={active} className="block w-full origin-bottom animate-[hop_.7s_ease-out]" />
              </div>
            </div>
          </div>

          {/* desktop: one stop at a time */}
          <div ref={stage} className="mt-9 hidden items-center gap-12 lg:grid lg:grid-cols-[1fr_1.1fr] lg:[@media(max-height:820px)]:mt-5">
            {/* rows have fixed heights and slide by transforms, so nothing reflows */}
            <ol
              className={`relative h-[calc(var(--r)*6+var(--e))] [--r:3.5rem] lg:[@media(min-height:761px)_and_(max-height:820px)]:[--r:3rem] lg:[@media(max-height:760px)]:[--r:2.5rem] ${lang === "ar" ? "[--e:3.75rem] xl:[--e:2.25rem]" : "[--e:5.5rem] xl:[--e:4rem]"}`}
            >
              <li aria-hidden className="absolute inset-x-0 top-0 h-[calc(var(--r)+var(--e))] rounded-2xl bg-forest/55 transition-transform duration-500 ease-out" style={{ transform: `translateY(calc(var(--r) * ${active}))` }} />
              {stages.map((s, i) => (
                <li
                  key={s.id}
                  className="absolute inset-x-0 top-0 px-5 transition-transform duration-500 ease-out"
                  style={{ transform: `translateY(calc(var(--r) * ${i} + ${i > active ? "var(--e)" : "0rem"}))` }}
                >
                  <p className={`flex h-[var(--r)] items-center gap-3.5 text-xl font-bold transition-colors duration-500 ${i === active ? "text-white" : "text-mist/80"}`}>
                    <span className="w-6 text-sm tabular-nums text-orange-40">{String(i + 1).padStart(2, "0")}</span>
                    {s.t}
                  </p>
                  <p className={`-mt-1 ps-[2.375rem] text-lg leading-snug text-mist transition-opacity ${i === active ? "opacity-100 delay-150 duration-500" : "opacity-0 duration-150"}`}>{desc(s.d)}</p>
                </li>
              ))}
            </ol>
            {/* on short laptop screens the window shrinks as a whole (never so far that its logo goes under 24px) */}
            <div className="grid lg:[@media(min-height:681px)_and_(max-height:760px)]:[zoom:.85] lg:[@media(max-height:680px)]:[zoom:.76]">
              {stages.map((s, i) => (
                // the next window fades in over the last one, which leaves only once it is covered
                <div key={s.id} className={`[grid-area:1/1] ${i === active ? "z-10 opacity-100 transition-opacity duration-500" : "pointer-events-none opacity-0 transition-opacity delay-500 duration-0"}`}>
                  <Screen id={s.id as StageId} t={t} lang={lang} on={seen && i === active} />
                </div>
              ))}
            </div>
          </div>

          {/* phones and tablets: every stop in a column */}
          <ol className="mx-auto mt-12 flex max-w-2xl flex-col gap-14 lg:hidden">
            {stages.map((s, i) => {
              const Icon = ICONS[s.id as StageId];
              return (
                <li key={s.id} data-reveal>
                  <p className="flex items-center gap-3 text-xl font-bold text-white">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange text-white">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <span className="text-sm tabular-nums text-orange-40">{String(i + 1).padStart(2, "0")}</span>
                    {s.t}
                  </p>
                  <p className="mb-5 mt-3 text-lg text-mist">{desc(s.d)}</p>
                  <MobileStop id={s.id as StageId} t={t} lang={lang} />
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
