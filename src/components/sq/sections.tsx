import Link from "next/link";
import { ArrowLeft, ArrowRight, CreditCard, MousePointerClick, PackageOpen, RefreshCcw, ShoppingBasket, Truck } from "lucide-react";

import { CATEGORIES, POLICY, fill, storeLink, type Dict, type Locale } from "@/content/site";
import { IsoBox } from "./box";
import { ShopButton } from "./chrome";

const d = (i: number, step = 80) => ({ ["--d" as string]: `${i * step}ms` });

function Kicker({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p data-reveal className={`inline-flex items-center gap-2 text-sm font-extrabold ${light ? "text-orange-light" : "text-orange-dark"}`}>
      <span aria-hidden className="h-2.5 w-2.5 rotate-45 rounded-[2px] bg-orange" />
      {children}
    </p>
  );
}

/* Product sections: each card opens that section in the store. */
export function Categories({ t, lang }: { t: Dict; lang: Locale }) {
  const h = t.home;
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;
  return (
    <section id="sections" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <Kicker>{h.catsKicker}</Kicker>
            <h2 data-reveal style={d(1)} className="heading mt-3 text-[clamp(2rem,4.4vw,3.2rem)] text-teal">
              {h.catsTitle}
            </h2>
            <p data-reveal style={d(2)} className="mt-3 max-w-xl text-lg text-ink-soft">
              {h.catsLead}
            </p>
          </div>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((c, i) => (
            <li key={c.id} data-reveal style={d(i, 70)}>
              <a
                href={storeLink(c.path)}
                className="group relative flex h-full items-center gap-5 overflow-hidden rounded-3xl border border-blue-light bg-white p-5 shadow-card transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-orange-light hover:shadow-lift"
              >
                <span className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-cream">
                  <IsoBox tone={c.tone} className="w-16 transition-transform duration-500 ease-[cubic-bezier(.3,1.6,.5,1)] group-hover:-translate-y-2 group-hover:rotate-[-6deg]" />
                  <span aria-hidden className="absolute bottom-3 h-1.5 w-12 rounded-full bg-teal/10 transition-transform duration-500 group-hover:scale-x-75" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xl font-extrabold text-teal">{lang === "ar" ? c.ar : c.en}</span>
                  <span className="mt-1 block text-[0.98rem] text-ink-soft">{lang === "ar" ? c.arNote : c.enNote}</span>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-extrabold text-orange-dark">
                    {h.catCta}
                    <Arrow className="h-4 w-4 transition-transform duration-300 ltr:group-hover:translate-x-1 rtl:group-hover:-translate-x-1" aria-hidden />
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* From the screen to the door, in three steps. */
export function Steps({ t }: { t: Dict }) {
  const h = t.home;
  const icons = [ShoppingBasket, MousePointerClick, PackageOpen];
  return (
    <section className="relative overflow-hidden bg-teal py-20 text-cream lg:py-28">
      <div aria-hidden className="iso-grid-dark pointer-events-none absolute inset-0" />
      <IsoBox tone="orange" className="float pointer-events-none absolute -top-6 end-[8%] w-24 opacity-90" style={{ ["--r" as string]: "10deg" }} />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <Kicker light>{h.stepsKicker}</Kicker>
        <h2 data-reveal style={d(1)} className="heading mt-3 max-w-2xl text-[clamp(2rem,4.4vw,3.2rem)] text-cream">
          {h.stepsTitle}
        </h2>
        <ol className="relative mt-14 grid gap-6 md:grid-cols-3">
          <svg aria-hidden className="absolute inset-x-[16%] top-10 hidden h-4 md:block" preserveAspectRatio="none" viewBox="0 0 100 4">
            <line x1="0" y1="2" x2="100" y2="2" stroke="#F4A261" strokeWidth="0.6" className="dash-flow" vectorEffect="non-scaling-stroke" />
          </svg>
          {h.steps.map((s, i) => {
            const Icon = icons[i];
            return (
              <li key={s.title} data-reveal style={d(i, 140)} className="relative text-center">
                <span className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-cream text-teal shadow-[0_14px_30px_-14px_rgb(0_0_0/0.5)]">
                  <Icon className="h-9 w-9" strokeWidth={2} aria-hidden />
                  <span className="absolute -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-orange text-sm font-extrabold text-ink [inset-inline-end:-0.5rem]">{i + 1}</span>
                </span>
                <h3 className="mt-6 text-2xl font-extrabold text-cream">{s.title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-lg text-blue-light">{s.text}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/* Delivery, payment and returns at a glance. */
export function Essentials({ t, lang }: { t: Dict; lang: Locale }) {
  const h = t.home;
  const icons = { delivery: Truck, payment: CreditCard, returns: RefreshCcw } as const;
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;
  return (
    <section id="promise" className="relative scroll-mt-24 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Kicker>{h.promiseKicker}</Kicker>
        <h2 data-reveal style={d(1)} className="heading mt-3 text-[clamp(2rem,4.4vw,3.2rem)] text-teal">
          {h.promiseTitle}
        </h2>
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {h.promise.map((p, i) => {
            const Icon = icons[p.id as keyof typeof icons];
            return (
              <li key={p.id} data-reveal style={d(i, 110)} className="group relative overflow-hidden rounded-3xl border border-blue-light bg-white p-7 shadow-card">
                <span aria-hidden className="absolute inset-x-0 top-0 h-1.5 origin-[inline-start] scale-x-0 bg-orange transition-transform duration-500 group-hover:scale-x-100" />
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-light/60 text-teal">
                  <Icon className="h-7 w-7" strokeWidth={2} aria-hidden />
                </span>
                <h3 className="mt-5 text-2xl font-extrabold text-teal">{p.title}</h3>
                <p className="mt-2 text-lg leading-relaxed text-ink-soft">{fill(p.text, { days: POLICY.returnDays })}</p>
              </li>
            );
          })}
        </ul>
        <Link data-reveal href={`/${lang}/terms`} className="group mt-8 inline-flex items-center gap-2 font-extrabold text-orange-dark">
          <span className="underline decoration-2 underline-offset-[6px]">{h.promiseMore}</span>
          <Arrow className="h-4 w-4 transition-transform ltr:group-hover:translate-x-1 rtl:group-hover:-translate-x-1" aria-hidden />
        </Link>
      </div>
    </section>
  );
}

/* Closing band: a pile of boxes and one more Shop now. */
export function CtaBand({ t, lang }: { t: Dict; lang: Locale }) {
  const h = t.home;
  return (
    <section className="px-5 pb-20 md:px-8 lg:pb-28">
      <div data-reveal className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-teal px-7 py-14 text-cream sm:px-12 lg:py-16">
        <div aria-hidden className="iso-grid-dark pointer-events-none absolute inset-0" />
        <div aria-hidden className="pointer-events-none absolute -bottom-24 end-[10%] h-64 w-64 rounded-full bg-orange/40 blur-3xl" />
        <div className="relative grid items-center gap-10 md:grid-cols-[1.3fr_0.7fr]">
          <div>
            <h2 className="heading text-[clamp(2.1rem,4.6vw,3.4rem)] text-cream">{h.ctaTitle}</h2>
            <p className="mt-3 text-xl text-blue-light">{h.ctaText}</p>
            <ShopButton t={t} lang={lang} size="lg" className="mt-8" />
          </div>
          <div aria-hidden className="relative mx-auto h-48 w-56">
            <IsoBox tone="sand" className="float absolute bottom-0 start-0 w-28" style={{ ["--r" as string]: "0deg", animationDelay: "-0.5s" }} />
            <IsoBox tone="teal" className="float absolute bottom-0 end-0 w-28" style={{ ["--r" as string]: "0deg", animationDelay: "-2s" }} />
            <span className="absolute inset-x-0 top-0 flex justify-center">
              <IsoBox tone="orange" className="float w-28" style={{ ["--r" as string]: "-6deg", animationDelay: "-1.2s" }} />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
