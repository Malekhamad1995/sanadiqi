"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import {
  ArrowLeftRight,
  BarChart3,
  Banknote,
  Boxes,
  ClipboardList,
  LayoutDashboard,
  MapPinned,
  PackageCheck,
  RefreshCcw,
  ShieldCheck,
  ShoppingBag,
  Store,
  Truck,
  Users,
} from "lucide-react";

import type { Dict, Locale } from "@/content/site";
import { BoxShape, IsoBox, Mark, type BoxTone } from "./box";
import { InstallButton } from "./chrome";
import { useGsap } from "./motion";
import { SplitWords } from "./split-words";

function Head({ kicker, title, sub, dark = false, center = false }: { kicker: string; title: string; sub?: string; dark?: boolean; center?: boolean }) {
  return (
    <div className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      <p className={`text-sm font-semibold ${dark ? "text-orange-light" : "text-orange"}`}>{kicker}</p>
      <h2 className="mt-3 text-4xl font-extrabold leading-tight md:text-5xl">
        <SplitWords text={title} />
      </h2>
      {sub ? <p className={`mt-4 text-lg ${dark ? "text-cream/70" : "text-ink/75"}`}>{sub}</p> : null}
    </div>
  );
}

function useHeadReveal(root: RefObject<HTMLElement | null>) {
  useGsap(root, ({ gsap, reduced }) => {
    if (reduced) return;
    gsap.from("h2 [data-word]", { yPercent: 115, duration: 1, stagger: 0.05, ease: "power4.out", scrollTrigger: { trigger: root.current, start: "top 75%" } });
    gsap.from("[data-rise]", {
      y: 50,
      opacity: 0,
      duration: 0.9,
      stagger: 0.07,
      ease: "power3.out",
      clearProps: "transform,opacity",
      scrollTrigger: { trigger: root.current, start: "top 70%" },
    });
  });
}

/* ----------------------------------------------------------------- features */

const FEATURE_ICONS = {
  sync: ArrowLeftRight,
  stock: Boxes,
  pack: PackageCheck,
  courier: Truck,
  track: MapPinned,
  cash: Banknote,
  returns: RefreshCcw,
  reports: BarChart3,
  team: Users,
} as const;

/** The big tile: orders fly from the store into Sanadiqi. */
function SyncTile({ t }: { t: Dict }) {
  return (
    <div className="relative mt-6 flex items-center justify-between gap-4 rounded-2xl bg-ink p-5 text-cream" aria-hidden="true">
      <div className="flex flex-col items-center gap-2">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cream/10">
          <ShoppingBag className="h-7 w-7 text-teal-light" />
        </span>
        <span className="text-xs text-cream/60">{t.shopify.store}</span>
      </div>
      <div className="relative h-10 flex-1">
        <svg viewBox="0 0 200 40" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          <path d="M0 20 H200" stroke="rgb(255 247 237 / .35)" strokeWidth="2" className="dash-flow" fill="none" />
        </svg>
        {[0, 1, 2].map((i) => (
          <span key={i} className="sync-chip absolute top-1/2 h-6 w-6 -translate-y-1/2" style={{ animationDelay: `${i * 0.9}s` }}>
            <IsoBox tone={i === 1 ? "orange" : "sand"} className="h-full w-full" />
          </span>
        ))}
      </div>
      <div className="flex flex-col items-center gap-2">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cream">
          <Mark className="h-11 w-11" />
        </span>
        <span className="text-xs text-cream/60">{t.name}</span>
      </div>
    </div>
  );
}

export function Features({ t }: { t: Dict }) {
  const root = useRef<HTMLElement>(null);
  useHeadReveal(root);
  const items = t.features.items;
  return (
    <section id="features" ref={root} className="relative px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <Head kicker={t.features.kicker} title={t.features.title} />
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {items.map((f, i) => {
            const Icon = FEATURE_ICONS[f.k as keyof typeof FEATURE_ICONS] ?? ShieldCheck;
            const big = i === 0;
            return (
              <article
                key={f.k}
                data-rise
                className={`group relative overflow-hidden rounded-3xl bg-white p-6 shadow-[0_1px_0_rgb(15_76_92/0.06),0_20px_40px_-30px_rgb(15_76_92/0.5)] ring-1 ring-ink/5 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_30px_50px_-28px_rgb(15_76_92/0.6)] ${big ? "md:col-span-2 md:row-span-1" : ""}`}
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange/10 text-orange transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-xl font-bold">{f.t}</h3>
                <p className="mt-2 text-ink/75">{f.d}</p>
                {big ? <SyncTile t={t} /> : null}
                <IsoBox tone={(["teal", "orange", "sand"] as BoxTone[])[i % 3]} className="pointer-events-none absolute -bottom-6 -end-6 h-24 w-24 opacity-[0.08] transition-[opacity,transform] duration-500 group-hover:-translate-y-2 group-hover:opacity-20" />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- dashboard */

export function Dashboard({ t, lang }: { t: Dict; lang: Locale }) {
  const root = useRef<HTMLElement>(null);
  const d = t.dashboard;
  const bars = [42, 58, 51, 77, 64, 92, 70];
  const [feed, setFeed] = useState(0);
  useGsap(root, ({ gsap, reduced }) => {
    if (reduced) return;
    gsap.fromTo(
      "[data-screen]",
      { rotateX: 22, scale: 0.88, y: 60 },
      { rotateX: 0, scale: 1, y: 0, ease: "none", scrollTrigger: { trigger: "[data-screen]", start: "top 95%", end: "top 25%", scrub: 0.6 } },
    );
    gsap.from("[data-bar]", { scaleY: 0, transformOrigin: "50% 100%", duration: 1, stagger: 0.06, ease: "power3.out", scrollTrigger: { trigger: "[data-screen]", start: "top 60%" } });
    gsap.utils.toArray<HTMLElement>("[data-kpi]").forEach((el) => {
      const end = Number(el.dataset.kpi);
      const o = { v: 0 };
      gsap.to(o, {
        v: end,
        duration: 1.6,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 85%" },
        onUpdate: () => (el.textContent = Math.round(o.v).toLocaleString("en-US")),
      });
    });
  });
  // a new order slides into the live feed every few seconds
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setFeed((f) => f + 1), 2600);
    return () => window.clearInterval(id);
  }, []);
  const names = lang === "ar" ? ["ليلى م.", "أحمد ع.", "سارة ك.", "يوسف ب.", "نور ح.", "عمر ص."] : ["Layla M.", "Ahmad A.", "Sara K.", "Yousef B.", "Nour H.", "Omar S."];
  const cities = lang === "ar" ? ["عمّان", "إربد", "الزرقاء", "العقبة", "السلط", "مادبا"] : ["Amman", "Irbid", "Zarqa", "Aqaba", "Salt", "Madaba"];
  const feedRows = [0, 1, 2, 3].map((k) => {
    const n = feed + 3 - k;
    return { id: 1100 + n, who: names[n % names.length], city: cities[(n * 2) % cities.length], fresh: k === 0 };
  });
  const nav = [LayoutDashboard, ShoppingBag, Boxes, Truck, Banknote, BarChart3];
  return (
    <section id="dashboard" ref={root} className="relative overflow-hidden bg-sand/40 px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <Head kicker={d.kicker} title={d.title} sub={d.sub} center />
        <div className="mt-14 [perspective:1600px]">
          <div data-screen className="mx-auto max-w-6xl overflow-hidden rounded-[28px] bg-cream shadow-[0_60px_120px_-50px_rgb(15_76_92/0.8)] ring-1 ring-ink/10 [transform-style:preserve-3d]">
            <div className="flex">
              <aside className="hidden w-20 shrink-0 flex-col items-center gap-3 bg-ink py-5 md:flex" aria-hidden="true">
                <Mark dark className="h-10 w-10" />
                {nav.map((Icon, i) => (
                  <span key={i} className={`flex h-11 w-11 items-center justify-center rounded-xl ${i === 0 ? "bg-cream/15 text-cream" : "text-cream/50"}`}>
                    <Icon className="h-5 w-5" />
                  </span>
                ))}
              </aside>
              <div className="min-w-0 flex-1 p-4 md:p-7">
                <div className="flex items-center justify-between">
                  <p className="text-lg font-bold">{d.kicker}</p>
                  <span className="flex items-center gap-2 rounded-full bg-teal/10 px-3 py-1 text-xs font-semibold text-teal">
                    <span className="relative flex h-2 w-2">
                      <span className="ping-soft absolute inset-0 rounded-full bg-teal" />
                      <span className="relative h-2 w-2 rounded-full bg-teal" />
                    </span>
                    {d.live}
                  </span>
                </div>
                <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
                  {d.kpis.map(([label, val], i) => (
                    <div key={label} className={`rounded-2xl p-4 ${i === 0 ? "bg-orange text-cream" : "bg-white ring-1 ring-ink/5"}`}>
                      <p className={`text-xs ${i === 0 ? "text-cream/80" : "text-ink/80"}`}>{label}</p>
                      <p className="mt-1 text-3xl font-extrabold tabular-nums" dir="ltr" data-kpi={val.replace(/,/g, "")}>
                        {val}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="mt-4 grid gap-3 lg:grid-cols-[1.4fr_1fr]">
                  <div className="rounded-2xl bg-white p-4 ring-1 ring-ink/5">
                    <p className="text-sm font-semibold">{d.chart}</p>
                    <div className="mt-4 flex h-40 items-end gap-2 sm:gap-3" aria-hidden="true">
                      {bars.map((h, i) => (
                        <div key={i} className="flex h-full flex-1 flex-col items-center gap-2">
                          <div className="flex w-full flex-1 items-end">
                            <div data-bar className={`w-full rounded-t-lg ${i === 5 ? "bg-orange" : "bg-teal-light/70"}`} style={{ height: `${h}%` }} />
                          </div>
                          <span className="text-[10px] text-ink/65">{d.days[i]}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="rounded-2xl bg-white p-4 ring-1 ring-ink/5">
                    <ul className="flex flex-col gap-2">
                      {feedRows.map((r) => (
                        <li key={r.id} className={`flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-sm ${r.fresh ? "animate-[slide-in_.6s_ease-out] bg-orange/10 ring-1 ring-orange/30" : "bg-ink/[0.03]"}`}>
                          <span className="font-semibold tabular-nums" dir="ltr">
                            #{r.id}
                          </span>
                          <span className="truncate text-ink/80">{r.who}</span>
                          <span className="text-xs text-ink/65">{r.city}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <p className="mt-3 text-end text-[11px] text-ink/60">{d.note}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ shopify */

export function ShopifyFlow({ t, lang }: { t: Dict; lang: Locale }) {
  const root = useRef<HTMLElement>(null);
  useHeadReveal(root);
  const s = t.shopify;
  return (
    <section id="shopify" ref={root} className="relative px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
        <div>
          <Head kicker={s.kicker} title={s.title} />
          <ol className="mt-10 flex flex-col gap-4">
            {s.steps.map((st, i) => (
              <li key={st.t} data-rise className="relative flex gap-4 rounded-3xl bg-white p-5 ring-1 ring-ink/5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-ink text-lg font-extrabold text-cream">{i + 1}</span>
                <div>
                  <h3 className="text-lg font-bold">{st.t}</h3>
                  <p className="mt-1 text-ink/75">{st.d}</p>
                </div>
              </li>
            ))}
          </ol>
          <div data-rise className="mt-8">
            <InstallButton t={t} lang={lang} size="lg" />
          </div>
        </div>
        {/* store → Sanadiqi, with boxes travelling along the wire */}
        <div data-rise className="relative mx-auto aspect-square w-full max-w-[520px]" aria-hidden="true">
          <div className="iso-grid absolute inset-0 rounded-[40px] bg-sand/30" />
          <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full">
            <path id="wire" d="M110 120 C 200 120, 200 280, 290 280" fill="none" stroke="#0F4C5C" strokeWidth="3" className="dash-flow" />
            {[0, 1, 2].map((i) => (
              <g key={i}>
                <g transform="translate(-14 -15) scale(.34)">
                  <BoxShape tone={i === 1 ? "orange" : "teal"} />
                </g>
                <animateMotion dur="3.6s" begin={`${i * 1.2}s`} repeatCount="indefinite" path="M110 120 C 200 120, 200 280, 290 280" />
              </g>
            ))}
          </svg>
          <div className="absolute start-[8%] top-[14%] flex w-[42%] flex-col items-center gap-2 rounded-3xl bg-white p-5 shadow-[0_24px_40px_-24px_rgb(15_76_92/0.6)] ring-1 ring-ink/5 ltr:start-[8%] rtl:end-[8%] rtl:start-auto">
            <Store className="h-10 w-10 text-teal" />
            <p className="text-center text-sm font-semibold">{s.store}</p>
            <div className="flex w-full gap-1.5">
              {[0, 1, 2].map((i) => (
                <span key={i} className="h-6 flex-1 rounded-md bg-ink/[0.06]" />
              ))}
            </div>
          </div>
          <div className="absolute bottom-[12%] end-[8%] flex w-[42%] flex-col items-center gap-2 rounded-3xl bg-ink p-5 text-cream shadow-[0_24px_40px_-24px_rgb(15_76_92/0.8)] rtl:end-auto rtl:start-[8%]">
            <Mark dark className="h-16 w-16" />
            <p className="text-sm font-semibold">{t.name}</p>
            <ClipboardList className="h-4 w-4 text-orange-light" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------------- why */

export function Why({ t }: { t: Dict }) {
  const root = useRef<HTMLElement>(null);
  useHeadReveal(root);
  return (
    <section ref={root} className="iso-grid-dark relative bg-ink px-5 py-24 text-cream md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold text-orange-light">{t.why.kicker}</p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {t.why.items.map((w, i) => (
            <article key={w.t} data-rise className="relative overflow-hidden rounded-3xl bg-cream/[0.06] p-7 ring-1 ring-cream/10">
              <IsoBox tone={(["orange", "sand", "teal"] as BoxTone[])[i]} className="h-16 w-16" />
              <h3 className="mt-6 text-2xl font-bold">{w.t}</h3>
              <p className="mt-2 text-cream/70">{w.d}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------------- faq */

export function Faq({ t }: { t: Dict }) {
  const [open, setOpen] = useState<number | null>(0);
  const root = useRef<HTMLElement>(null);
  useHeadReveal(root);
  return (
    <section id="faq" ref={root} className="px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <p className="text-sm font-semibold text-orange">{t.faq.kicker}</p>
          <IsoBox tone="sand" className="mt-8 hidden h-40 w-40 lg:block" />
        </div>
        <ul className="flex flex-col gap-3">
          {t.faq.items.map((f, i) => (
            <li key={f.q} data-rise className="overflow-hidden rounded-3xl bg-white ring-1 ring-ink/5">
              <button type="button" onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className="flex w-full items-center justify-between gap-6 px-6 py-5 text-start">
                <span className="text-lg font-bold">{f.q}</span>
                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xl transition-[transform,background-color,color] duration-300 ${open === i ? "rotate-45 bg-orange text-cream" : "bg-ink/5"}`}>+</span>
              </button>
              <div className={`grid transition-[grid-template-rows] duration-500 ${open === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                <p className="overflow-hidden px-6 text-ink/80 [&:not(:empty)]:pb-6">{f.a}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------------- cta */

/** The last screen: a tower of boxes stacks itself as you arrive. */
export function FinalCta({ t, lang }: { t: Dict; lang: Locale }) {
  const root = useRef<HTMLElement>(null);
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
  const tower: { x: number; y: number; tone: BoxTone }[] = [
    { x: 0, y: 0, tone: "teal" },
    { x: 1, y: 0, tone: "sand" },
    { x: 2, y: 0, tone: "teal" },
    { x: 0.5, y: 1, tone: "orange" },
    { x: 1.5, y: 1, tone: "teal" },
    { x: 1, y: 2, tone: "sand" },
  ];
  return (
    <section ref={root} className="relative overflow-hidden bg-orange px-5 py-24 text-cream md:px-8 md:py-28">
      <div aria-hidden="true" className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_20%_20%,#fff7ed_0_2px,transparent_3px)] [background-size:26px_26px]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
        <div>
          <h2 className="text-4xl font-extrabold leading-tight md:text-6xl">
            <SplitWords text={t.cta.title} />
          </h2>
          <p className="mt-5 max-w-md text-lg text-cream/85">{t.cta.sub}</p>
          <div className="mt-9">
            <InstallButton t={t} lang={lang} size="lg" className="!bg-ink !shadow-[0_10px_0_0_#0b3a47,0_22px_40px_-14px_rgb(15_76_92/0.7)]" />
          </div>
        </div>
        <div className="relative mx-auto h-[318px] w-[318px] scale-90 sm:scale-100" aria-hidden="true">
          <div data-tower className="absolute inset-0">
            {/* the logo's own spacing: 86.7 units across, 84.4 up, at 1.238 px per unit */}
            {tower.map((b, i) => (
              <IsoBox key={i} tone={b.tone} className="absolute h-[109px] w-[104px]" style={{ left: `${b.x * 107}px`, bottom: `${b.y * 104.5}px`, zIndex: b.y * 10 + i }} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
