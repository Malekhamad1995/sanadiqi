import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";

import "../globals.css";

import { dict, isLocale, locales } from "@/content/site";
import { layoutMetadata } from "@/lib/seo";
import { Intro } from "@/components/sq/intro";
import { Footer, Header, ScrollRail, SmoothScroll } from "@/components/sq/chrome";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#0E3B2B" },
  ],
};

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

// Runs before first paint: marks that JS is available (reveals can start hidden), picks the theme
// (saved choice, else the device's), and shows the opening curtain once per visit (?intro replays it).
const BOOT = `(function(){var d=document.documentElement,t,m=function(q){return matchMedia(q).matches};d.classList.add("js");
try{t=localStorage.getItem("sq-theme")}catch(e){}
d.dataset.theme=t==="dark"||t==="light"?t:m("(prefers-color-scheme: dark)")?"dark":"light";
if(t==="dark"||t==="light")document.querySelectorAll('meta[name="theme-color"]').forEach(function(x){x.removeAttribute("media");x.content=t==="dark"?"#0E3B2B":"#FFFFFF"});
try{if(!m("(prefers-reduced-motion: reduce)")&&(/[?&]intro\\b/.test(location.search)||!sessionStorage.getItem("sq-intro"))){d.classList.add("intro");sessionStorage.setItem("sq-intro","1")}}catch(e){}})()`;

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return layoutMetadata(lang);
}

export default async function Layout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = dict[lang];
  return (
    <html lang={lang} dir={t.dir} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
        {lang === "ar" ? (
          <link rel="preload" href="/fonts/cairo-arabic.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        ) : (
          <link rel="preload" href="/fonts/montserrat-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        )}
      </head>
      <body>
        <Intro />
        <SmoothScroll />
        <Header t={t} lang={lang} />
        {children}
        <Footer t={t} lang={lang} />
        <ScrollRail />
      </body>
    </html>
  );
}
