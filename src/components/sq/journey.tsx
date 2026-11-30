"use client";

import { useRef, useState, type ReactNode } from "react";
import { Check, CircleCheckBig, ClipboardCheck, DoorOpen, MapPin, PackageOpen, Phone, RefreshCcw, ShoppingBag, ShoppingCart, Truck, Wallet } from "lucide-react";

import { CATEGORIES, POLICY, fill, type Dict, type Locale, type StageId } from "@/content/site";
import { IsoBox } from "./box";
import { useGsap } from "./motion";
import { SplitWords } from "./split-words";

const ICONS: Record<StageId, typeof ShoppingBag> = {
  browse: ShoppingBag,
  checkout: ClipboardCheck,
  pack: PackageOpen,
  road: Truck,
  door: DoorOpen,
  exchange: RefreshCcw,
};

const CONFETTI = ["#E36414", "#F4A261", "#0F4C5C", "#CDE5E4", "#B84E0C", "#F4A261", "#0F4C5C", "#E36414"];

/** A small phone-like window: what the customer sees at one stop of the journey. */
function Screen({ id, t, lang, on }: { id: StageId; t: Dict; lang: Locale; on: boolean }) {
  const s = t.journey.screens;
  const row = (i: number) => ({ transitionDelay: on ? `${150 + i * 120}ms` : "0ms" });
  const show = on ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0";
  let title = "";
  let body: ReactNode = null;

  if (id === "browse") {
    title = s.browse.title;
    const tiles = CATEGORIES.slice(0, 4);
    body = (
      <div>
        <div className="mb-3 flex items-center justify-end">
          <span className="relative inline-flex items-center gap-1.5 rounded-full bg-teal px-3 py-1 text-xs font-bold text-cream">
            <ShoppingCart className="h-3.5 w-3.5" aria-hidden />
            {s.browse.cart}
            <span
              className={`flex h-5 w-5 items-center justify-center rounded-full bg-orange text-[11px] font-extrabold text-ink transition-transform duration-300 ${on ? "scale-100" : "scale-0"}`}
              style={{ transitionDelay: on ? "900ms" : "0ms" }}
            >
              2
            </span>
          </span>
        </div>
        <ul className="grid grid-cols-2 gap-2.5">
          {tiles.map((c, i) => {
            const added = i === 1 || i === 2;
            return (
              <li key={c.id} style={row(i)} className={`rounded-2xl bg-white p-2.5 ring-1 ring-blue-light transition-[transform,opacity] duration-500 ${show}`}>
                <span className="flex h-16 items-center justify-center rounded-xl bg-cream">
                  <IsoBox tone={c.tone} className="w-10" />
                </span>
                <span className="mt-2 block truncate text-[0.8rem] font-bold text-teal">{lang === "ar" ? c.ar : c.en}</span>
                <span
                  className={`mt-1.5 flex h-7 items-center justify-center gap-1 rounded-lg text-[0.72rem] font-extrabold transition-colors duration-300 ${added && on ? "bg-teal text-cream" : "bg-orange text-ink"}`}
                  style={{ transitionDelay: on ? `${600 + i * 150}ms` : "0ms" }}
                >
                  {added && on ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden />
                      {s.browse.added}
                    </>
                  ) : (
                    `+ ${s.browse.add}`
                  )}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    );
  } else if (id === "checkout") {
    title = s.checkout.title;
    const icons = [MapPin, Phone, Wallet];
    body = (
      <div className="flex flex-col gap-2.5">
        {s.checkout.rows.map((r, i) => {
          const Icon = icons[i];
          return (
            <div key={r} style={row(i)} className={`flex items-center justify-between rounded-xl bg-white px-3 py-3 text-sm ring-1 ring-blue-light transition-[transform,opacity] duration-500 ${show}`}>
              <span className="flex items-center gap-2 font-bold text-teal">
                <Icon className="h-4 w-4" aria-hidden />
                {r}
              </span>
              <span
                className={`flex h-5 w-5 items-center justify-center rounded-full bg-teal text-cream transition-transform duration-300 ${on ? "scale-100" : "scale-0"}`}
                style={{ transitionDelay: on ? `${500 + i * 250}ms` : "0ms" }}
              >
                <Check className="h-3.5 w-3.5" aria-hidden />
              </span>
            </div>
          );
        })}
        <div className="relative mt-1 h-11">
          <span className={`absolute inset-0 flex items-center justify-center rounded-xl bg-orange text-sm font-extrabold text-ink transition-opacity duration-300 ${on ? "opacity-0" : "opacity-100"}`} style={{ transitionDelay: on ? "1500ms" : "0ms" }}>
            {s.checkout.cta}
          </span>
          <span
            className={`absolute inset-0 flex items-center justify-center gap-2 rounded-xl bg-teal text-sm font-extrabold text-cream transition-[opacity,transform] duration-300 ${on ? "scale-100 opacity-100" : "scale-95 opacity-0"}`}
            style={{ transitionDelay: on ? "1500ms" : "0ms" }}
          >
            <CircleCheckBig className="h-4 w-4 text-orange-light" aria-hidden />
            {s.checkout.done} <span dir="ltr">#1042</span>
          </span>
        </div>
      </div>
    );
  } else if (id === "pack") {
    title = s.pack.title;
    body = (
      <div className="flex gap-4">
        <ul className="flex flex-1 flex-col gap-2">
          {s.pack.items.map((it, i) => (
            <li key={it} style={row(i)} className={`flex items-center gap-2 rounded-xl bg-white px-3 py-2.5 text-sm font-bold text-teal ring-1 ring-blue-light transition-[transform,opacity] duration-500 ${show}`}>
              <span
                className={`flex h-5 w-5 items-center justify-center rounded-md border-2 transition-colors duration-300 ${on ? "border-teal bg-teal text-cream" : "border-ink/30 text-transparent"}`}
                style={{ transitionDelay: on ? `${500 + i * 350}ms` : "0ms" }}
              >
                <Check className="h-3.5 w-3.5" aria-hidden />
              </span>
              {it}
            </li>
          ))}
        </ul>
        <div style={row(3)} className={`hidden w-28 shrink-0 flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-ink/25 bg-white p-2.5 transition-[transform,opacity] duration-500 sm:flex ${show}`}>
          <IsoBox tone="orange" className={`w-16 transition-transform duration-700 ${on ? "rotate-0" : "-rotate-12"}`} />
          <div aria-hidden className="h-6 w-full bg-[repeating-linear-gradient(90deg,#0F4C5C_0_2px,transparent_2px_4px,#0F4C5C_4px_5px,transparent_5px_8px)]" />
          <p className="text-[10px] font-bold text-ink-soft" dir="ltr">
            #1042
          </p>
        </div>
      </div>
    );
  } else if (id === "road") {
    title = s.road.title;
    const path = "M24 90 C 70 90, 70 40, 120 40 S 180 80, 220 70 S 270 30, 282 24";
    body = (
      <div className="flex flex-col gap-3">
        <svg viewBox="0 0 300 110" className={`w-full transition-opacity duration-500 ${on ? "opacity-100" : "opacity-0"}`} aria-hidden>
          <rect width="300" height="110" rx="14" fill="#CDE5E4" opacity=".55" />
          <path d="M10 40 H120 M60 0 V110 M180 0 V110 M120 80 H300" stroke="#fff" strokeWidth="8" opacity=".9" />
          <path d={path} fill="none" stroke="#0F4C5C" strokeWidth="3" className="dash-flow" />
          <circle cx="282" cy="24" r="7" fill="#E36414" />
          <circle cx="282" cy="24" r="3" fill="#FFF7ED" />
          <g>
            <rect x="-9" y="-8" width="18" height="16" rx="3" fill="#E36414" />
            <rect x="-2" y="-8" width="4" height="16" fill="#FFF7ED" opacity=".85" />
            {on ? <animateMotion dur="4s" repeatCount="indefinite" path={path} /> : null}
          </g>
        </svg>
        <p style={row(1)} className={`rounded-2xl rounded-ss-sm bg-white px-3.5 py-2.5 text-sm font-bold text-teal ring-1 ring-blue-light transition-[transform,opacity] duration-500 ${show}`}>
          {s.road.msg}
        </p>
        <ol className="flex justify-between gap-2 text-xs font-bold text-ink-soft">
          {s.road.steps.map((st, i) => (
            <li key={st} style={row(i + 2)} className={`flex items-center gap-1.5 transition-[transform,opacity] duration-500 ${show}`}>
              <span className={`h-2.5 w-2.5 rounded-full ${i < 2 ? "bg-teal" : "bg-orange ring-4 ring-orange/20"}`} />
              {st}
            </li>
          ))}
        </ol>
      </div>
    );
  } else if (id === "door") {
    title = s.door.title;
    body = (
      <div className="relative flex items-end justify-center gap-6 pt-2">
        <svg viewBox="0 0 120 150" className={`h-40 w-auto transition-opacity duration-500 ${on ? "opacity-100" : "opacity-0"}`} aria-hidden>
          <rect x="10" y="6" width="100" height="140" rx="6" fill="#0F4C5C" />
          <rect x="20" y="16" width="80" height="130" rx="4" fill="#17657a" />
          <circle cx="88" cy="84" r="4" fill="#F4A261" />
          <rect x="34" y="30" width="52" height="34" rx="3" fill="#0F4C5C" opacity=".5" />
        </svg>
        <div className="relative mb-1">
          <IsoBox tone="orange" className={`w-24 transition-transform duration-700 ease-[cubic-bezier(.3,1.6,.5,1)] ${on ? "translate-y-0" : "-translate-y-6"}`} />
          {CONFETTI.map((c, i) => (
            <span
              key={i}
              aria-hidden
              className="absolute start-1/2 top-2 h-2 w-1.5 rounded-[1px]"
              style={
                on
                  ? ({
                      background: c,
                      animation: `burst 1.3s ${0.5 + i * 0.04}s ease-out infinite`,
                      ["--x" as string]: `${(i - 3.5) * 14}px`,
                      ["--y" as string]: `${-50 - (i % 3) * 18}px`,
                      ["--rot" as string]: `${(i % 2 ? 1 : -1) * 220}deg`,
                    } as React.CSSProperties)
                  : { background: c, opacity: 0 }
              }
            />
          ))}
        </div>
        <span
          className={`absolute end-0 top-0 inline-flex items-center gap-1.5 rounded-full bg-teal px-3 py-1.5 text-xs font-extrabold text-cream transition-[opacity,transform] duration-500 ${on ? "scale-100 opacity-100" : "scale-75 opacity-0"}`}
          style={{ transitionDelay: on ? "700ms" : "0ms" }}
        >
          <Check className="h-3.5 w-3.5 text-orange-light" aria-hidden />
          {s.door.note}
        </span>
      </div>
    );
  } else {
    title = s.exchange.title;
    body = (
      <div className="flex flex-col gap-3">
        <div style={row(0)} className={`flex items-center justify-between rounded-xl bg-white px-3 py-3 text-sm ring-1 ring-blue-light transition-[transform,opacity] duration-500 ${show}`}>
          <span className="flex items-center gap-2 font-bold text-teal">
            <IsoBox tone="sand" className="w-7" />
            <span dir="ltr">#1042</span>
          </span>
          <span className="rounded-full bg-orange/15 px-2.5 py-1 text-xs font-extrabold text-orange-dark">{fill(s.exchange.within, { days: POLICY.returnDays })}</span>
        </div>
        <div style={row(1)} className={`grid grid-cols-2 gap-2 transition-[transform,opacity] duration-500 ${show}`}>
          <span className="flex h-11 items-center justify-center rounded-xl bg-teal text-sm font-extrabold text-cream">{s.exchange.swap}</span>
          <span className="flex h-11 items-center justify-center rounded-xl bg-white text-sm font-extrabold text-teal ring-2 ring-teal/20">{s.exchange.back}</span>
        </div>
        <p
          style={{ transitionDelay: on ? "900ms" : "0ms" }}
          className={`flex items-center gap-2 rounded-xl bg-blue-light/50 px-3 py-2.5 text-sm font-bold text-teal transition-[transform,opacity] duration-500 ${show}`}
        >
          <CircleCheckBig className="h-4 w-4 text-orange-dark" aria-hidden />
          {s.exchange.status}
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-3xl bg-cream text-ink shadow-[0_40px_80px_-30px_rgb(0_0_0/0.6)] ring-1 ring-white/10">
      <div className="flex items-center gap-1.5 border-b border-teal/10 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-orange" />
        <span className="h-2.5 w-2.5 rounded-full bg-orange-light" />
        <span className="h-2.5 w-2.5 rounded-full bg-blue-light" />
        <span className="ms-3 text-sm font-extrabold text-teal">{title}</span>
      </div>
      <div className="min-h-[240px] p-4">{body}</div>
    </div>
  );
}

/**
 * The box's journey: pinned on desktop; as you scroll, the box hops from stop to stop
 * and the window shows what the customer sees at each stop. Stacked on phones.
 */
export function Journey({ t, lang }: { t: Dict; lang: Locale }) {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const stages = t.journey.stages;
  const desc = (d: string) => fill(d, { days: POLICY.returnDays });

  useGsap(root, ({ gsap, ScrollTrigger, reduced }) => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const st = ScrollTrigger.create({
        trigger: root.current,
        pin: "[data-pin]",
        // below the sticky header (72px)
        start: "top 72px",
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

  const pct = (active / (stages.length - 1)) * 100;

  return (
    <section id="journey" ref={root} className="relative bg-teal text-cream">
      <div data-pin className="iso-grid-dark relative flex min-h-[100svh] flex-col justify-center overflow-hidden py-20 lg:min-h-[calc(100svh-72px)] lg:py-6">
        <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
          <div data-j-head className="max-w-5xl">
            <p className="inline-flex items-center gap-2 text-sm font-extrabold text-orange-light">
              <span aria-hidden className="h-2.5 w-2.5 rotate-45 rounded-[2px] bg-orange" />
              {t.journey.kicker}
            </p>
            <h2 className="heading mt-3 text-[clamp(2.1rem,3.6vw,3.2rem)] text-cream">
              <SplitWords text={t.journey.title} />
            </h2>
            <p className="mt-3 text-lg text-blue-light">{t.journey.sub}</p>
          </div>

          {/* the track: six stops, the box hops along */}
          <div className="relative mt-16 hidden lg:block" aria-hidden>
            <div className="absolute inset-x-[4%] top-1/2 h-1 -translate-y-1/2 rounded-full bg-cream/10" />
            <div className="absolute start-[4%] top-1/2 h-1 -translate-y-1/2 rounded-full bg-orange transition-[width] duration-700 ease-out" style={{ width: `${pct * 0.92}%` }} />
            <ol className="relative flex justify-between px-[2%]">
              {stages.map((s, i) => {
                const Icon = ICONS[s.id as StageId];
                return (
                  <li key={s.id} className="relative flex flex-col items-center">
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-[background-color,transform,color] duration-500 ${
                        i <= active ? "bg-orange text-ink" : "bg-teal-2 text-cream/60 ring-1 ring-cream/15"
                      } ${i === active ? "scale-110" : ""}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                  </li>
                );
              })}
            </ol>
            <div
              className="pointer-events-none absolute -top-16 h-14 w-14 transition-[inset-inline-start] duration-700 ease-[cubic-bezier(.3,1.6,.5,1)]"
              style={{ insetInlineStart: `calc(2% + ${pct * 0.96}% - ${(pct / 100) * 3}rem - 0.25rem)` }}
            >
              <IsoBox key={active} tone="orange" className="h-full w-full animate-[hop_.7s_ease-out]" />
            </div>
          </div>

          {/* desktop: one stop at a time */}
          <div className="mt-10 hidden items-center gap-12 lg:grid lg:grid-cols-[1fr_1.05fr]">
            <ol className="flex flex-col gap-1.5">
              {stages.map((s, i) => (
                <li key={s.id} className={`rounded-2xl px-5 py-3 transition-[background-color,opacity] duration-500 ${i === active ? "bg-cream/[0.08] opacity-100" : "opacity-60"}`}>
                  <p className="flex items-center gap-3 text-xl font-extrabold">
                    <span className="text-sm tabular-nums text-orange-light">{String(i + 1).padStart(2, "0")}</span>
                    {s.t}
                  </p>
                  <div className={`grid transition-[grid-template-rows] duration-500 ${i === active ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <p className="overflow-hidden text-lg text-blue-light">{desc(s.d)}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="relative">
              {stages.map((s, i) => (
                <div key={s.id} className={`transition-[opacity,transform] duration-500 ${i === active ? "relative opacity-100" : "pointer-events-none absolute inset-0 translate-y-6 opacity-0"}`}>
                  <Screen id={s.id as StageId} t={t} lang={lang} on={i === active} />
                </div>
              ))}
            </div>
          </div>

          {/* phones and tablets: every stop in a column */}
          <ol className="mt-10 flex flex-col gap-12 lg:hidden">
            {stages.map((s, i) => {
              const Icon = ICONS[s.id as StageId];
              return (
                <li key={s.id} data-reveal>
                  <p className="flex items-center gap-3 text-xl font-extrabold">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange text-ink">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <span className="text-sm tabular-nums text-orange-light">{String(i + 1).padStart(2, "0")}</span>
                    {s.t}
                  </p>
                  <p className="mb-4 mt-2 text-lg text-blue-light">{desc(s.d)}</p>
                  <Screen id={s.id as StageId} t={t} lang={lang} on />
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
