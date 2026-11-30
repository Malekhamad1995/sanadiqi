"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { ArrowUpLeft, ArrowUpRight, Menu, X } from "lucide-react";

import { CONTACT, SHOPIFY_APP_URL, type Dict, type Locale } from "@/content/site";
import { IsoBox } from "./box";
import { ensureGsap, prefersReducedMotion } from "./motion";

export function SmoothScroll() {
  useEffect(() => {
    const { gsap, ScrollTrigger } = ensureGsap();
    let timer = 0;
    let last = document.body.scrollHeight;
    const ro = new ResizeObserver(() => {
      const h = document.body.scrollHeight;
      if (Math.abs(h - last) < 4) return;
      last = h;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => ScrollTrigger.refresh(), 200);
    });
    ro.observe(document.body);
    if (prefersReducedMotion()) return () => ro.disconnect();
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      ro.disconnect();
      window.clearTimeout(timer);
      gsap.ticker.remove(tick);
      lenis.destroy();
      window.__lenis = undefined;
    };
  }, []);
  return null;
}

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -70, duration: 1.4 });
  else el.scrollIntoView({ behavior: "smooth" });
}

/** The install button: an orange box with a strip of packing tape. */
export function InstallButton({ t, lang, size = "md", className }: { t: Dict; lang: Locale; size?: "md" | "lg"; className?: string }) {
  const Arrow = lang === "ar" ? ArrowUpLeft : ArrowUpRight;
  return (
    <a
      href={SHOPIFY_APP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative inline-flex items-center gap-3 overflow-hidden rounded-2xl bg-orange font-semibold text-cream shadow-[0_10px_0_0_var(--color-orange-dark),0_22px_40px_-14px_rgb(227_100_20/0.7)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 active:translate-y-[6px] active:shadow-[0_4px_0_0_var(--color-orange-dark)] ${size === "lg" ? "px-8 py-5 text-lg" : "px-5 py-3 text-sm"} ${className ?? ""}`}
    >
      <span aria-hidden="true" className="absolute inset-y-0 start-6 w-5 bg-cream/90 transition-transform duration-500 group-hover:scale-x-[1.6]" />
      <span className="relative ps-8">{t.install}</span>
      <Arrow className="relative h-5 w-5 transition-transform group-hover:-translate-y-0.5" />
    </a>
  );
}

export function Header({ t, lang }: { t: Dict; lang: Locale }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const other: Locale = lang === "ar" ? "en" : "ar";
  // keep ?shop=… when switching language
  const [search, setSearch] = useState("");
  const otherHref = pathname.replace(/^\/(ar|en)(?=\/|$)/, `/${other}`) + search;
  useEffect(() => {
    const id = requestAnimationFrame(() => setSearch(window.location.search));
    return () => cancelAnimationFrame(id);
  }, []);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 30);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const links = (["journey", "features", "dashboard", "shopify", "faq"] as const).map((id) => (
    <button
      key={id}
      type="button"
      onClick={() => {
        setOpen(false);
        scrollToId(id);
      }}
      className="rounded-full px-3 py-2 text-[15px] text-ink/80 transition-colors hover:bg-ink/5 hover:text-ink"
    >
      {t.nav[id]}
    </button>
  ));
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,padding] duration-300 ${scrolled ? "bg-cream/85 py-2 shadow-[0_1px_0_rgb(15_76_92/0.08)] backdrop-blur-md" : "py-4"}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 md:px-8">
        <Link href={`/${lang}`} aria-label={t.name} className="shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logo-horizontal-color.png" alt={t.name} width={882} height={348} className="h-11 w-auto md:h-12" />
        </Link>
        <nav className="hidden items-center gap-1 lg:flex">{links}</nav>
        <div className="flex items-center gap-2">
          <Link href={otherHref} hrefLang={other} className="rounded-full px-3 py-2 text-sm text-ink/80 hover:bg-ink/5 hover:text-ink">
            {t.other}
          </Link>
          <span className="hidden sm:block">
            <InstallButton t={t} lang={lang} />
          </span>
          <button type="button" aria-label="menu" aria-expanded={open} onClick={() => setOpen((v) => !v)} className="rounded-full p-2.5 hover:bg-ink/5 lg:hidden">
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>
      {open ? (
        <div className="mx-4 mt-3 flex flex-col gap-1 rounded-3xl bg-cream p-3 shadow-[0_24px_60px_-20px_rgb(15_76_92/0.4)] lg:hidden">
          {links}
          <div className="mt-2 flex justify-center">
            <InstallButton t={t} lang={lang} />
          </div>
        </div>
      ) : null}
    </header>
  );
}

/** A thin rail on the side: a little box slides down it as you read. */
export function ScrollRail() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const on = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      el.style.transform = `translateY(${p * (window.innerHeight * 0.6 - 26)}px) rotate(${p * 720}deg)`;
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);
  return (
    <div aria-hidden="true" className="pointer-events-none fixed end-4 top-[20vh] z-40 hidden h-[60vh] w-6 xl:block">
      <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-[repeating-linear-gradient(to_bottom,rgb(15_76_92/0.25)_0_6px,transparent_6px_12px)]" />
      <div ref={box} className="relative h-[26px] w-6">
        <IsoBox tone="orange" className="h-full w-full" />
      </div>
    </div>
  );
}

export function Footer({ t, lang }: { t: Dict; lang: Locale }) {
  return (
    <footer className="bg-ink-2 px-5 pb-10 pt-16 text-cream md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logo-horizontal-white.png" alt={t.name} width={882} height={348} loading="lazy" className="h-14 w-auto" />
          <p className="mt-4 max-w-sm text-cream/60">{t.footer.made}</p>
        </div>
        <div className="flex flex-col items-start gap-3 md:items-end">
          <InstallButton t={t} lang={lang} />
          <div className="flex gap-4 text-sm text-cream/60" dir="ltr">
            {CONTACT.email ? <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> : null}
            {CONTACT.whatsapp ? <a href={`https://wa.me/${CONTACT.whatsapp}`}>WhatsApp</a> : null}
          </div>
        </div>
      </div>
      <p className="mx-auto mt-12 max-w-7xl border-t border-cream/10 pt-6 text-xs text-cream/45">
        © {new Date().getFullYear()} {t.footer.rights}
      </p>
    </footer>
  );
}
