import Link from "next/link";
import { ArrowLeft, ArrowRight, CreditCard, RefreshCcw, Truck } from "lucide-react";

import { CATEGORIES, POLICY, fill, storeLink, type Dict, type Locale } from "@/content/site";
import { IsoBox } from "./box";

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
