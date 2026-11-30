"use client";

import { useRef, useState, type ReactNode } from "react";
import { AlertTriangle, Banknote, Boxes, Check, ClipboardList, MapPin, PackageOpen, ShoppingBag, Truck } from "lucide-react";

import type { Dict, StageId } from "@/content/site";
import { IsoBox } from "./box";
import { useGsap } from "./motion";
import { SplitWords } from "./split-words";

const ICONS: Record<StageId, typeof ShoppingBag> = {
  order: ShoppingBag,
  stock: Boxes,
  pack: PackageOpen,
  courier: ClipboardList,
  road: Truck,
  cash: Banknote,
};

/** A small app window: the mock screen for one stop of the journey. */
function Screen({ id, t, on }: { id: StageId; t: Dict; on: boolean }) {
  const s = t.journey.screens;
  const row = (i: number) => ({ transitionDelay: on ? `${150 + i * 120}ms` : "0ms" });
  const show = on ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0";
  let title = "";
  let body: ReactNode = null;
  if (id === "order") {
    title = s.order.title;
    body = (
      <ul className="flex flex-col gap-2">
        {s.order.rows.map(([n, who, st], i) => (
          <li key={n} style={row(i)} className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-sm transition-[transform,opacity] duration-500 ${show} ${i === 0 ? "bg-orange/10 ring-1 ring-orange/40" : "bg-ink/[0.04]"}`}>
            <span className="font-semibold tabular-nums" dir="ltr">
              {n}
            </span>
            <span className="text-ink/80">{who}</span>
            <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${i === 0 ? "bg-orange text-cream" : i === 1 ? "bg-teal-light/25 text-teal" : "bg-ink/10 text-ink"}`}>{st}</span>
          </li>
        ))}
      </ul>
    );
  } else if (id === "stock") {
    title = s.stock.title;
    body = (
      <ul className="flex flex-col gap-3">
        {s.stock.items.map(([name, q], i) => {
          const n = Number(q);
          const low = n < 10;
          return (
            <li key={String(name)} style={row(i)} className={`transition-[transform,opacity] duration-500 ${show}`}>
              <div className="mb-1 flex justify-between text-sm">
                <span className="flex items-center gap-1.5">
                  {low ? <AlertTriangle className="h-3.5 w-3.5 text-orange" /> : null}
                  {name}
                </span>
                <b className={`tabular-nums ${low ? "text-orange" : ""}`}>{n}</b>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-ink/10">
                <div className={`h-full rounded-full transition-[width] duration-1000 ease-out ${low ? "bg-orange" : "bg-teal"}`} style={{ width: on ? `${Math.min(100, n * 1.4)}%` : "0%", transitionDelay: `${200 + i * 120}ms` }} />
              </div>
            </li>
          );
        })}
      </ul>
    );
  } else if (id === "pack") {
    title = s.pack.title;
    body = (
      <div className="flex gap-4">
        <ul className="flex flex-1 flex-col gap-2">
          {s.pack.items.map((it, i) => (
            <li key={it} style={row(i)} className={`flex items-center gap-2 rounded-xl bg-ink/[0.04] px-3 py-2.5 text-sm transition-[transform,opacity] duration-500 ${show}`}>
              <span className={`flex h-5 w-5 items-center justify-center rounded-md border-2 transition-colors duration-300 ${on ? "border-teal bg-teal text-cream" : "border-ink/30"}`} style={{ transitionDelay: on ? `${500 + i * 350}ms` : "0ms" }}>
                <Check className="h-3.5 w-3.5" />
              </span>
              {it}
            </li>
          ))}
        </ul>
        <div style={row(3)} className={`hidden w-28 shrink-0 flex-col justify-between rounded-xl border border-dashed border-ink/30 bg-white p-2.5 transition-[transform,opacity] duration-500 sm:flex ${show}`}>
          <p className="text-[10px] font-semibold text-ink/80" dir="ltr">
            #1042 · AMM
          </p>
          <div aria-hidden="true" className="h-10 bg-[repeating-linear-gradient(90deg,#0F4C5C_0_2px,transparent_2px_4px,#0F4C5C_4px_5px,transparent_5px_8px)]" />
        </div>
      </div>
    );
  } else if (id === "courier") {
    title = s.courier.title;
    body = (
      <ul className="flex flex-col gap-2">
        {s.courier.zones.map(([zone, who], i) => (
          <li key={zone} style={row(i)} className={`flex items-center justify-between gap-3 rounded-xl bg-ink/[0.04] px-3 py-2.5 text-sm transition-[transform,opacity] duration-500 ${show}`}>
            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-teal" />
              {zone}
            </span>
            <span className="flex items-center gap-2 rounded-full bg-cream px-2.5 py-1 text-xs font-semibold ring-1 ring-ink/10">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-orange text-[10px] text-cream">{who.slice(0, 1)}</span>
              {who}
            </span>
          </li>
        ))}
      </ul>
    );
  } else if (id === "road") {
    title = s.road.title;
    body = (
      <div className="flex flex-col gap-3">
        <svg viewBox="0 0 300 110" className={`w-full transition-opacity duration-500 ${on ? "opacity-100" : "opacity-0"}`} aria-hidden="true">
          <rect width="300" height="110" rx="14" fill="#E8D9C5" opacity=".45" />
          <path d="M10 40 H120 M60 0 V110 M180 0 V110 M120 80 H300" stroke="#fff" strokeWidth="8" opacity=".8" />
          <path id="route" d="M24 90 C 70 90, 70 40, 120 40 S 180 80, 220 70 S 270 30, 282 24" fill="none" stroke="#0F4C5C" strokeWidth="3" className="dash-flow" />
          <circle cx="282" cy="24" r="7" fill="#E36414" />
          <circle cx="282" cy="24" r="3" fill="#FFF7ED" />
          <circle r="6" fill="#0F4C5C">
            {on ? <animateMotion dur="4s" repeatCount="indefinite" path="M24 90 C 70 90, 70 40, 120 40 S 180 80, 220 70 S 270 30, 282 24" /> : null}
          </circle>
        </svg>
        <ol className="flex justify-between gap-2 text-xs">
          {s.road.steps.map((st, i) => (
            <li key={st} style={row(i)} className={`flex items-center gap-1.5 transition-[transform,opacity] duration-500 ${show}`}>
              <span className={`h-2.5 w-2.5 rounded-full ${i < 2 ? "bg-teal" : "bg-orange ring-4 ring-orange/20"}`} />
              {st}
            </li>
          ))}
        </ol>
      </div>
    );
  } else {
    title = s.cash.title;
    body = (
      <ul className="flex flex-col gap-2">
        {s.cash.rows.map(([who, amt], i) => (
          <li key={who} style={row(i)} className={`flex items-center justify-between rounded-xl bg-ink/[0.04] px-3 py-2.5 text-sm transition-[transform,opacity] duration-500 ${show}`}>
            <span>{who}</span>
            <b className="tabular-nums" dir="ltr">
              {amt} <span className="text-xs font-normal text-ink/65">JOD</span>
            </b>
          </li>
        ))}
      </ul>
    );
  }
  return (
    <div className="overflow-hidden rounded-3xl bg-cream text-ink shadow-[0_40px_80px_-30px_rgb(0_0_0/0.6)] ring-1 ring-white/10">
      <div className="flex items-center gap-1.5 border-b border-ink/10 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-orange/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-orange-light/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-teal-light/80" />
        <span className="ms-3 text-sm font-semibold">{title}</span>
      </div>
      <div className="min-h-[220px] p-4">{body}</div>
    </div>
  );
}

/**
 * The order journey: pinned on desktop, the box hops from stop to stop as you scroll,
 * and the app window shows what Sanadiqi does at each stop.
 */
export function Journey({ t }: { t: Dict }) {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const stages = t.journey.stages;
  useGsap(root, ({ gsap, ScrollTrigger, reduced }) => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const st = ScrollTrigger.create({
        trigger: root.current,
        pin: "[data-pin]",
        start: "top top",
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

  return (
    <section id="journey" ref={root} className="relative bg-ink text-cream">
      <div data-pin className="iso-grid-dark relative flex min-h-[100svh] flex-col justify-center overflow-hidden py-20 lg:py-0">
        <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
          <div data-j-head className="max-w-4xl">
            <p className="text-sm font-semibold text-orange-light">{t.journey.kicker}</p>
            <h2 className="mt-3 text-4xl font-extrabold leading-tight md:text-5xl">
              <SplitWords text={t.journey.title} />
            </h2>
            <p className="mt-3 text-cream/65">{t.journey.sub}</p>
          </div>

          {/* the track: six stops, the box hops along */}
          <div className="relative mt-10 hidden lg:block" aria-hidden="true">
            <div className="absolute inset-x-[4%] top-1/2 h-1 -translate-y-1/2 rounded-full bg-cream/10" />
            <div className="absolute start-[4%] top-1/2 h-1 -translate-y-1/2 rounded-full bg-orange transition-[width] duration-700 ease-out" style={{ width: `${(active / (stages.length - 1)) * 92}%` }} />
            <ol className="relative flex justify-between px-[2%]">
              {stages.map((s, i) => {
                const Icon = ICONS[s.id];
                return (
                  <li key={s.id} className="relative flex flex-col items-center">
                    <span className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-[background-color,transform,color] duration-500 ${i <= active ? "bg-orange text-cream" : "bg-ink-2 text-cream/50 ring-1 ring-cream/15"} ${i === active ? "scale-110" : ""}`}>
                      <Icon className="h-5 w-5" />
                    </span>
                  </li>
                );
              })}
            </ol>
            <div
              className="pointer-events-none absolute -top-16 h-14 w-14 transition-[inset-inline-start] duration-700 ease-[cubic-bezier(.3,1.6,.5,1)]"
              style={{ insetInlineStart: `calc(2% + ${(active / (stages.length - 1)) * 96}% - ${(active / (stages.length - 1)) * 3}rem - 0.25rem)` }}
            >
              <IsoBox key={active} tone="orange" className="h-full w-full animate-[hop_.7s_ease-out]" />
            </div>
          </div>

          {/* desktop: one stop at a time */}
          <div className="mt-12 hidden items-center gap-12 lg:grid lg:grid-cols-[1fr_1.1fr]">
            <ol className="flex flex-col gap-2">
              {stages.map((s, i) => (
                <li key={s.id} className={`rounded-2xl px-5 py-3 transition-[background-color,opacity] duration-500 ${i === active ? "bg-cream/[0.07] opacity-100" : "opacity-40"}`}>
                  <p className="flex items-center gap-3 text-xl font-bold">
                    <span className="text-sm tabular-nums text-orange-light">{String(i + 1).padStart(2, "0")}</span>
                    {s.t}
                  </p>
                  <div className={`grid transition-[grid-template-rows] duration-500 ${i === active ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <p className="overflow-hidden text-cream/70">{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="relative">
              {stages.map((s, i) => (
                <div key={s.id} className={`transition-[opacity,transform] duration-500 ${i === active ? "relative opacity-100" : "pointer-events-none absolute inset-0 translate-y-6 opacity-0"}`}>
                  <Screen id={s.id} t={t} on={i === active} />
                </div>
              ))}
            </div>
          </div>

          {/* phones and tablets: every stop in a column */}
          <ol className="mt-10 flex flex-col gap-10 lg:hidden">
            {stages.map((s, i) => {
              const Icon = ICONS[s.id];
              return (
                <li key={s.id}>
                  <p className="flex items-center gap-3 text-xl font-bold">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange text-cream">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-sm tabular-nums text-orange-light">{String(i + 1).padStart(2, "0")}</span>
                    {s.t}
                  </p>
                  <p className="mb-4 mt-2 text-cream/70">{s.d}</p>
                  <Screen id={s.id} t={t} on />
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
