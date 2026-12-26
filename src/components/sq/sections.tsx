import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Coffee,
  Cookie,
  CookingPot,
  CreditCard,
  Droplets,
  Flower2,
  Gift,
  Headphones,
  Heart,
  LampDesk,
  RefreshCcw,
  Rocket,
  ShoppingBasket,
  Smartphone,
  ToyBrick,
  Truck,
  type LucideIcon,
} from "lucide-react";

import { CATEGORIES, POLICY, fill, storeLink, type Dict, type Locale } from "@/content/site";
import { KRAFT } from "./box";
import { MARK } from "./brand-art";

const d = (i: number, step = 80) => ({ ["--d" as string]: `${i * step}ms` });

/** What peeks out of each section's box (front item, back item). Unknown sections get a basket. */
const INSIDE: Record<string, [LucideIcon, LucideIcon]> = {
  home: [LampDesk, CookingPot],
  care: [Flower2, Droplets],
  kids: [ToyBrick, Rocket],
  gifts: [Gift, Heart],
  tech: [Headphones, Smartphone],
  pantry: [Cookie, Coffee],
};

/**
 * An open kraft box with two things in it. On hover the flaps spread and the things rise out.
 * Drawn front-on in the kraft colours of the guidelines, with the symbol printed on the front.
 */
function OpenBox({ id }: { id: string }) {
  const [Front, Back] = INSIDE[id] ?? [ShoppingBasket, Gift];
  const item = "absolute flex items-center justify-center rounded-2xl transition-transform duration-500 ease-[cubic-bezier(.3,1.5,.5,1)]";
  return (
    <span className="relative block h-[172px] w-[200px]" aria-hidden>
      {/* inside of the box, behind the things */}
      <svg viewBox="0 0 200 172" className="absolute inset-0 h-full w-full overflow-visible">
        <ellipse cx="100" cy="168" rx="84" ry="5" fill="rgb(14 59 43 / .16)" />
        <polygon points="30,78 170,78 160,62 40,62" fill="#8F6B45" />
      </svg>
      <span className={`${item} left-[104px] top-[34px] h-14 w-14 rotate-[10deg] bg-orange text-white group-hover:-translate-y-6 group-hover:rotate-[16deg]`}>
        <Back className="h-7 w-7" strokeWidth={2} />
      </span>
      <span className={`${item} left-[42px] top-[22px] h-16 w-16 -rotate-6 bg-green text-white ring-1 ring-white/15 group-hover:-translate-y-7 group-hover:-rotate-12`}>
        <Front className="h-8 w-8" strokeWidth={2} />
      </span>
      {/* front, flaps and tape */}
      <svg viewBox="0 0 200 172" className="absolute inset-0 h-full w-full overflow-visible">
        <polygon points="30,78 170,78 170,168 30,168" fill={KRAFT.right} />
        <g className="origin-[30px_78px] transition-transform duration-500 ease-[cubic-bezier(.3,1.5,.5,1)] group-hover:-rotate-12">
          <polygon points="30,78 40,62 14,70 2,88" fill={KRAFT.top} />
        </g>
        <g className="origin-[170px_78px] transition-transform duration-500 ease-[cubic-bezier(.3,1.5,.5,1)] group-hover:rotate-12">
          <polygon points="170,78 160,62 186,70 198,88" fill={KRAFT.left} />
        </g>
        <polygon points="30,78 170,78 176,100 24,100" fill={KRAFT.top} />
        <rect x="90" y="78" width="20" height="22" fill={KRAFT.tape} />
        <g transform="translate(100 134) scale(.092) translate(-540 -408)">
          <path fill="#176449" d={`${MARK.left} ${MARK.top} ${MARK.right}`} />
          <path fill="#F17B27" d={MARK.orbit} />
        </g>
      </svg>
    </span>
  );
}

/* Product sections: each card opens that section in the store. */
export function Categories({ t, lang }: { t: Dict; lang: Locale }) {
  const h = t.home;
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;
  return (
    <section id="sections" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <p data-reveal className="kicker">
          {h.catsKicker}
        </p>
        <h2 data-reveal style={d(1)} className="heading mt-3 text-[clamp(2rem,4.4vw,3.2rem)] text-title">
          {h.catsTitle}
        </h2>
        <p data-reveal style={d(2)} className="mt-3 max-w-xl text-lg text-soft">
          {h.catsLead}
        </p>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((c, i) => (
            <li key={c.id} data-reveal style={d(i % 3, 90)}>
              <a
                href={storeLink(c.path)}
                className="group flex h-full flex-col overflow-hidden rounded-3xl bg-surface shadow-card transition-[transform,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-lift dark:ring-1 dark:ring-line"
              >
                <span className="relative flex h-60 items-end justify-center overflow-hidden bg-sand pb-5 dark:bg-forest">
                  <span className="pattern absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <OpenBox id={c.id} />
                </span>
                <span className="flex flex-1 items-end justify-between gap-4 p-6">
                  <span>
                    <span className="block text-xl font-bold text-title">{lang === "ar" ? c.ar : c.en}</span>
                    <span className="mt-1 block text-soft">{lang === "ar" ? c.arNote : c.enNote}</span>
                  </span>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-tint text-title transition-colors duration-300 group-hover:bg-orange group-hover:text-white">
                    <Arrow className="h-5 w-5" aria-hidden />
                    <span className="sr-only">{h.catCta}</span>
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
      <div aria-hidden className="pattern pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <p data-reveal className="kicker">
          {h.promiseKicker}
        </p>
        <h2 data-reveal style={d(1)} className="heading mt-3 text-[clamp(2rem,4.4vw,3.2rem)] text-title">
          {h.promiseTitle}
        </h2>
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {h.promise.map((p, i) => {
            const Icon = icons[p.id as keyof typeof icons];
            return (
              <li key={p.id} data-reveal style={d(i, 110)} className="group relative overflow-hidden rounded-3xl bg-surface p-8 shadow-card">
                {/* the orange edge of the business card */}
                <span aria-hidden className="absolute inset-x-0 bottom-0 h-1.5 origin-left scale-x-0 bg-orange transition-transform duration-500 group-hover:scale-x-100 rtl:origin-right" />
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green text-white dark:bg-forest">
                  <Icon className="h-7 w-7" strokeWidth={2} aria-hidden />
                </span>
                <h3 className="mt-6 text-2xl font-bold text-title">{p.title}</h3>
                <p className="mt-2 text-lg leading-relaxed text-soft">{fill(p.text, { days: POLICY.returnDays })}</p>
              </li>
            );
          })}
        </ul>
        <Link data-reveal href={`/${lang}/terms`} className="group mt-9 inline-flex items-center gap-2.5 text-lg font-bold text-title">
          <span className="underline decoration-orange decoration-2 underline-offset-8">{h.promiseMore}</span>
          <Arrow className="h-5 w-5 text-orange transition-transform ltr:group-hover:translate-x-1 rtl:group-hover:-translate-x-1" aria-hidden />
        </Link>
      </div>
    </section>
  );
}
