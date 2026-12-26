"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { ArrowLeft, ArrowRight, Mail, Menu, MessageCircle, Phone, X } from "lucide-react";

import { CONTACT, NAV_ITEMS, socialLinks, storeLink, type Dict, type Locale } from "@/content/site";
import { KraftBox } from "./box";
import { Logo, Mark } from "./logo";
import { ensureGsap, prefersReducedMotion } from "./motion";
import { createOrbit } from "./orbit-motion";
import { ThemeToggle, restoreTheme } from "./theme-toggle";

/** Smooth wheel scrolling (Lenis) driven by GSAP's ticker, plus reveal-on-scroll for [data-reveal]. */
export function SmoothScroll() {
  const pathname = usePathname();

  // Switching language replaces <html>, and with it what the boot script set. Put it back before paint.
  useLayoutEffect(restoreTheme, [pathname]);

  useEffect(() => {
    const { gsap, ScrollTrigger } = ensureGsap();
    // Pinned sections must be re-measured when fonts or images change the page height.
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

  // Each new page starts at the top and looks for things to reveal.
  useEffect(() => {
    if (!window.location.hash) window.__lenis?.scrollTo(0, { duration: 0 });
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    document.querySelectorAll("[data-reveal]:not(.is-in)").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}

/** A dashed rail at the page edge; a box rolls down it as you scroll. */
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
    <div aria-hidden className="pointer-events-none fixed end-4 top-[20vh] z-40 hidden h-[60vh] w-6 xl:block">
      <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-[repeating-linear-gradient(to_bottom,rgb(69_131_109/0.45)_0_6px,transparent_6px_12px)]" />
      <div ref={box} className="relative h-[26px] w-6">
        <KraftBox className="h-full w-full" />
      </div>
    </div>
  );
}

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -90, duration: 1.4 });
  else el.scrollIntoView({ behavior: "smooth" });
}

/** "Shop now": flat orange with white bold text, as on the guidelines' website (page 13). */
export function ShopButton({
  t,
  lang,
  size = "md",
  href = storeLink(),
  tone = "orange",
  className = "",
}: {
  t: Dict;
  lang: Locale;
  size?: "sm" | "md" | "lg";
  href?: string;
  /** "green" is for the header and for orange backgrounds. */
  tone?: "orange" | "green";
  className?: string;
}) {
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;
  const sizes = { sm: "h-11 px-4 text-base gap-2 sm:px-5", md: "h-13 px-6 text-lg gap-2.5", lg: "h-16 px-8 text-xl gap-3" };
  const tones = { orange: "bg-orange", green: "bg-green" };
  const fills = { orange: "bg-orange-deep", green: "bg-forest" };
  return (
    <a
      href={href}
      className={`group/shop relative inline-flex shrink-0 items-center justify-center overflow-hidden whitespace-nowrap rounded-xl font-bold text-white transition-transform duration-200 active:scale-[0.98] ${tones[tone]} ${sizes[size]} ${className}`}
    >
      <span aria-hidden className={`absolute inset-0 origin-left scale-x-0 transition-transform duration-400 ease-[cubic-bezier(.6,0,.2,1)] group-hover/shop:scale-x-100 rtl:origin-right ${fills[tone]}`} />
      <span className="relative">{t.shop}</span>
      <Arrow aria-hidden className={`relative h-[1.1em] w-[1.1em] transition-transform duration-300 ltr:group-hover/shop:translate-x-1 rtl:group-hover/shop:-translate-x-1 ${size === "sm" ? "hidden sm:block" : ""}`} strokeWidth={2.4} />
    </a>
  );
}

/** The header's logo: every ten seconds a parcel flies around it and draws its orbit again. */
function HeaderLogo() {
  const box = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const svg = box.current?.querySelector("svg");
    if (!svg || prefersReducedMotion()) return;
    const { gsap } = ensureGsap();
    const orbit = createOrbit(svg, gsap, 0.24);
    // runs while the hero's logo is resting, so the two never move at the same moment
    const loop = gsap.timeline({ repeat: -1, delay: (document.documentElement.classList.contains("intro") ? 2.55 : 0) + 4.7 });
    orbit.wipe(loop, 0, 1.2);
    orbit.draw(loop, 1.3, 2.7);
    loop.to({}, { duration: 5.8 }); // ten seconds in all
    return () => {
      loop.kill();
      orbit.reset();
    };
  }, []);
  return (
    <span ref={box} className="block">
      {/* 180px is the horizontal logo's minimum on screen */}
      <Logo sweep="js" parcel className="block h-auto w-[180px] md:w-[212px]" />
    </span>
  );
}

const pathFor = (lang: Locale, href: string) => `/${lang}${href}`;

export function Header({ t, lang }: { t: Dict; lang: Locale }) {
  const pathname = usePathname() ?? `/${lang}`;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 10);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const other: Locale = lang === "ar" ? "en" : "ar";
  const switchHref = pathname.replace(/^\/(ar|en)(?=\/|$)/, `/${other}`);
  const rest = pathname.replace(/^\/(ar|en)/, "") || "";
  const isActive = (href: string) => rest === href;

  return (
    <header className={`sticky top-0 z-50 transition-shadow duration-300 bg-header ${scrolled && !open ? "shadow-[0_1px_0_var(--line),0_16px_32px_-26px_rgb(14_59_43/0.5)]" : "shadow-[0_1px_0_var(--line)]"}`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-3 focus:z-50 focus:rounded-xl focus:bg-green focus:px-4 focus:py-2 focus:text-cream">
        {t.skip}
      </a>
      <div className="mx-auto flex h-20 max-w-7xl items-center gap-2 px-3 sm:px-5 md:gap-4 md:px-8">
        <Link href={`/${lang}`} className="shrink-0 rounded-lg" aria-label={`${t.name}: ${t.nav.home}`}>
          <HeaderLogo />
        </Link>

        <nav aria-label={t.menu} className="ms-6 hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((n) => (
            <Link
              key={n.key}
              href={pathFor(lang, n.href)}
              aria-current={isActive(n.href) ? "page" : undefined}
              className={`relative rounded-xl px-3.5 py-2 font-semibold transition-colors ${isActive(n.href) ? "text-title" : "text-ink hover:text-title"}`}
            >
              {t.nav[n.key]}
              <span className={`absolute inset-x-3.5 -bottom-0.5 h-[3px] origin-center rounded-full bg-orange transition-transform duration-300 ${isActive(n.href) ? "scale-x-100" : "scale-x-0"}`} />
            </Link>
          ))}
        </nav>

        <div className="ms-auto flex items-center gap-1 sm:gap-2">
          <Link href={switchHref} hrefLang={other} lang={other} className="hidden rounded-xl px-3 py-2 text-sm font-bold text-title transition-colors hover:bg-tint sm:inline-flex">
            {t.langSwitch}
          </Link>
          <span className="hidden sm:block">
            <ThemeToggle t={t} />
          </span>
          <ShopButton t={t} lang={lang} size="sm" tone="green" className="max-[389px]:!px-3 max-[389px]:!text-[0.9375rem] max-[359px]:hidden" />
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-title transition-colors hover:bg-tint lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.close : t.menu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-20 z-40 overflow-y-auto bg-page lg:hidden" data-lenis-prevent>
          <nav aria-label={t.menu} className="flex flex-col gap-1 px-5 pb-10 pt-4">
            {NAV_ITEMS.map((n, i) => (
              <Link
                key={n.key}
                href={pathFor(lang, n.href)}
                aria-current={isActive(n.href) ? "page" : undefined}
                className="animate-[rise_.4s_ease-out_both] border-b border-line py-4 text-2xl font-bold text-title"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                {t.nav[n.key]}
              </Link>
            ))}
            <Link href={pathFor(lang, "/privacy")} className="py-3 text-base font-semibold text-soft">
              {t.nav.privacy}
            </Link>
            <Link href={pathFor(lang, "/terms")} className="py-3 text-base font-semibold text-soft">
              {t.nav.terms}
            </Link>
            <Link href={switchHref} hrefLang={other} lang={other} className="py-3 text-base font-bold text-title">
              {t.langSwitch}
            </Link>
            <ThemeToggle t={t} className="-ms-3" />
            <ShopButton t={t} lang={lang} size="lg" className="mt-6 w-full" />
          </nav>
        </div>
      )}
    </header>
  );
}

export function Footer({ t, lang }: { t: Dict; lang: Locale }) {
  const socials = socialLinks(lang);
  return (
    <footer className="on-green relative overflow-hidden border-t-[6px] border-orange bg-green text-cream">
      {/* the oversized symbol of the guidelines' cover */}
      <Mark className="pointer-events-none absolute -bottom-[38%] end-[-14%] w-[min(760px,120vw)] opacity-[0.075] [--logo-main:#fff] [--logo-orbit:#fff]" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-[1.4fr_1fr_1fr] md:px-8 lg:py-20">
        <div>
          <Logo layout="vertical" tone="reverse" title={t.name} className="-ms-3 -mt-4 block w-[210px]" />
          <p className="mt-3 max-w-xs text-lg leading-relaxed text-mist">{t.footer.about}</p>
          <ShopButton t={t} lang={lang} className="mt-7" />
        </div>
        <nav aria-label={t.footer.pages}>
          <p className="mb-4 font-bold text-orange-60">{t.footer.pages}</p>
          <ul className="space-y-3">
            {[...NAV_ITEMS.map((n) => ({ href: n.href, label: t.nav[n.key] })), { href: "/privacy", label: t.nav.privacy }, { href: "/terms", label: t.nav.terms }].map((l) => (
              <li key={l.href}>
                <Link href={pathFor(lang, l.href)} className="font-semibold text-cream transition-colors hover:text-orange-60">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="mb-4 font-bold text-orange-60">{t.footer.reach}</p>
          <ul className="space-y-3">
            <li>
              <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-2 font-semibold text-cream hover:text-orange-60" dir="ltr">
                <Mail className="h-4 w-4" aria-hidden /> {CONTACT.email}
              </a>
            </li>
            {CONTACT.phone && (
              <li>
                <a href={`tel:+${CONTACT.phone}`} className="inline-flex items-center gap-2 font-semibold text-cream hover:text-orange-60" dir="ltr">
                  <Phone className="h-4 w-4" aria-hidden /> +{CONTACT.phone}
                </a>
              </li>
            )}
            {CONTACT.whatsapp && (
              <li>
                <a href={`https://wa.me/${CONTACT.whatsapp}`} rel="noopener" className="inline-flex items-center gap-2 font-semibold text-cream hover:text-orange-60">
                  <MessageCircle className="h-4 w-4" aria-hidden /> {t.contact.whatsapp}
                </a>
              </li>
            )}
          </ul>
          {socials.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-2" aria-label={t.contact.social}>
              {socials.map((s) => (
                <li key={s.key}>
                  <a href={s.url} rel="noopener" className="inline-flex rounded-full border border-cream/25 px-3.5 py-1.5 text-sm font-semibold text-cream hover:border-orange-60 hover:text-orange-60">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <div className="relative border-t border-cream/15">
        <p className="mx-auto max-w-7xl px-5 py-6 text-sm text-mist md:px-8">
          © 2026 {t.name}. {t.footer.rights}.
        </p>
      </div>
    </footer>
  );
}
