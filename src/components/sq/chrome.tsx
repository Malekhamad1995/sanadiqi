"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { ArrowLeft, ArrowRight, Mail, Menu, MessageCircle, Phone, X } from "lucide-react";

import { CONTACT, NAV_ITEMS, socialLinks, storeLink, type Dict, type Locale } from "@/content/site";
import { IsoBox } from "./box";
import { ensureGsap, prefersReducedMotion } from "./motion";

/** Smooth wheel scrolling (Lenis) driven by GSAP's ticker, plus reveal-on-scroll for [data-reveal]. */
export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const { gsap, ScrollTrigger } = ensureGsap();
    if (prefersReducedMotion()) return;
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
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

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -90, duration: 1.4 });
  else el.scrollIntoView({ behavior: "smooth" });
}

/** "Shop now": an orange parcel with a strip of packing tape and dark text, as the identity asks. */
export function ShopButton({ t, lang, size = "md", href = storeLink(), className = "" }: { t: Dict; lang: Locale; size?: "sm" | "md" | "lg"; href?: string; className?: string }) {
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;
  const sizes = { sm: "h-10 px-4 text-[0.95rem] gap-2", md: "h-12 px-6 text-base gap-2.5", lg: "h-16 px-8 text-lg gap-3" };
  return (
    <a
      href={href}
      className={`group relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-orange font-bold text-ink shadow-button transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_30px_-12px_rgb(184_78_12/0.9),inset_0_-3px_0_rgb(20_37_43/0.16)] active:translate-y-0.5 ${sizes[size]} ${className}`}
    >
      <span aria-hidden className="tape-strip absolute inset-y-0 w-2 opacity-60 [inset-inline-end:22%] transition-[inset] duration-500 group-hover:[inset-inline-end:78%]" />
      <span className="relative">{t.shop}</span>
      <Arrow aria-hidden className="relative h-[1.1em] w-[1.1em] transition-transform duration-300 ltr:group-hover:translate-x-1 rtl:group-hover:-translate-x-1" strokeWidth={2.4} />
    </a>
  );
}

function Logo({ lang, light = false, className = "" }: { lang: Locale; light?: boolean; className?: string }) {
  return (
    <Image
      src={light ? "/brand/logo-horizontal-white.png" : "/brand/logo-horizontal-color.png"}
      alt={lang === "ar" ? "صناديقي" : "Sanadiqi"}
      width={882}
      height={348}
      priority
      className={`h-auto w-[132px] sm:w-[150px] ${className}`}
    />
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
    <header className={`sticky top-0 z-50 transition-[background-color,box-shadow] duration-300 ${open ? "bg-cream shadow-[0_1px_0_rgb(15_76_92/0.1)]" : scrolled ? "bg-cream/90 shadow-[0_1px_0_rgb(15_76_92/0.1)] backdrop-blur-md" : "bg-cream"}`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-3 focus:z-50 focus:rounded-xl focus:bg-teal focus:px-4 focus:py-2 focus:text-cream">
        {t.skip}
      </a>
      <div className="mx-auto flex h-[72px] max-w-7xl items-center gap-4 px-5 md:px-8">
        <Link href={`/${lang}`} className="shrink-0 rounded-lg" aria-label={t.nav.home}>
          <Logo lang={lang} />
        </Link>

        <nav aria-label={t.menu} className="ms-6 hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((n) => (
            <Link
              key={n.key}
              href={pathFor(lang, n.href)}
              aria-current={isActive(n.href) ? "page" : undefined}
              className={`relative rounded-xl px-3.5 py-2 text-[0.98rem] font-bold transition-colors ${isActive(n.href) ? "text-teal" : "text-ink-soft hover:text-teal"}`}
            >
              {t.nav[n.key]}
              <span className={`absolute inset-x-3.5 -bottom-0.5 h-[3px] origin-center rounded-full bg-orange transition-transform duration-300 ${isActive(n.href) ? "scale-x-100" : "scale-x-0"}`} />
            </Link>
          ))}
        </nav>

        <div className="ms-auto flex items-center gap-2 sm:gap-3">
          <Link href={switchHref} hrefLang={other} lang={other} className="hidden rounded-xl px-3 py-2 text-sm font-bold text-teal hover:bg-blue-light/50 sm:inline-flex">
            {t.langSwitch}
          </Link>
          <ShopButton t={t} lang={lang} size="sm" />
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-teal hover:bg-blue-light/50 md:hidden"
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
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-[72px] z-40 overflow-y-auto bg-cream md:hidden" data-lenis-prevent>
          <nav aria-label={t.menu} className="flex flex-col gap-1 px-5 pb-10 pt-4">
            {NAV_ITEMS.map((n, i) => (
              <Link
                key={n.key}
                href={pathFor(lang, n.href)}
                aria-current={isActive(n.href) ? "page" : undefined}
                className="animate-[rise_.4s_ease-out_both] border-b border-blue-light py-4 text-2xl font-extrabold text-teal"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                {t.nav[n.key]}
              </Link>
            ))}
            <Link href={pathFor(lang, "/privacy")} className="py-3 text-base font-bold text-ink-soft">
              {t.nav.privacy}
            </Link>
            <Link href={pathFor(lang, "/terms")} className="py-3 text-base font-bold text-ink-soft">
              {t.nav.terms}
            </Link>
            <Link href={switchHref} hrefLang={other} lang={other} className="py-3 text-base font-bold text-teal">
              {t.langSwitch}
            </Link>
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
    <footer className="relative overflow-hidden bg-teal text-cream">
      <div aria-hidden className="tape-strip h-2 w-full" />
      <div aria-hidden className="iso-grid-dark pointer-events-none absolute inset-0 opacity-70" />
      <IsoBox tone="orange" className="float pointer-events-none absolute -bottom-6 end-[6%] hidden w-28 opacity-90 md:block" style={{ ["--r" as string]: "-8deg" }} />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-[1.4fr_1fr_1fr] md:px-8">
        <div>
          <Logo lang={lang} light className="!w-[170px]" />
          <p className="mt-5 max-w-xs text-[1.02rem] leading-relaxed text-blue-light">{t.footer.about}</p>
          <ShopButton t={t} lang={lang} className="mt-7" />
        </div>
        <nav aria-label={t.footer.pages}>
          <p className="mb-4 text-sm font-bold text-orange-light">{t.footer.pages}</p>
          <ul className="space-y-3">
            {[...NAV_ITEMS.map((n) => ({ href: n.href, label: t.nav[n.key] })), { href: "/privacy", label: t.nav.privacy }, { href: "/terms", label: t.nav.terms }].map((l) => (
              <li key={l.href}>
                <Link href={pathFor(lang, l.href)} className="font-bold text-cream/90 transition-colors hover:text-orange-light">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="mb-4 text-sm font-bold text-orange-light">{t.footer.reach}</p>
          <ul className="space-y-3">
            <li>
              <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-2 font-bold text-cream/90 hover:text-orange-light" dir="ltr">
                <Mail className="h-4 w-4" aria-hidden /> {CONTACT.email}
              </a>
            </li>
            {CONTACT.phone && (
              <li>
                <a href={`tel:+${CONTACT.phone}`} className="inline-flex items-center gap-2 font-bold text-cream/90 hover:text-orange-light" dir="ltr">
                  <Phone className="h-4 w-4" aria-hidden /> +{CONTACT.phone}
                </a>
              </li>
            )}
            {CONTACT.whatsapp && (
              <li>
                <a href={`https://wa.me/${CONTACT.whatsapp}`} rel="noopener" className="inline-flex items-center gap-2 font-bold text-cream/90 hover:text-orange-light">
                  <MessageCircle className="h-4 w-4" aria-hidden /> {t.contact.whatsapp}
                </a>
              </li>
            )}
          </ul>
          {socials.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-2" aria-label={t.contact.social}>
              {socials.map((s) => (
                <li key={s.key}>
                  <a href={s.url} rel="noopener" className="inline-flex rounded-full border border-blue-light/30 px-3.5 py-1.5 text-sm font-bold text-cream/90 hover:border-orange-light hover:text-orange-light">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <div className="relative border-t border-blue-light/15">
        <p className="mx-auto max-w-7xl px-5 py-6 text-sm text-blue-light md:px-8">
          © 2026 {t.name}. {t.footer.rights}.
        </p>
      </div>
    </footer>
  );
}
