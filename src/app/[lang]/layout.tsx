import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";

import "../globals.css";

import { dict, isLocale, locales } from "@/content/site";
import { Footer, Header, ScrollRail, SmoothScroll } from "@/components/sq/chrome";

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#FFF7ED" };

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

const seo = {
  ar: {
    title: "صناديقي.. فرحتك بصندوق",
    description: "كل ما تحتاجه في مكان واحد، يصلك إلى بابك. تسوّق من صناديقي واستلم طلبك في صندوق يفرحك.",
  },
  en: {
    title: "Sanadiqi. Joy in a box.",
    description: "Everything you need in one place, delivered to your door. Shop at Sanadiqi and receive your order in a box that makes you smile.",
  },
} as const;

// Runs before first paint: marks that JS is available so reveal animations can start hidden.
const BOOT = `document.documentElement.classList.add("js")`;

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return {
    // Set NEXT_PUBLIC_SITE_URL to the real domain so links in previews and hreflang are absolute.
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://sanadiqi.com"),
    title: seo[lang].title,
    description: seo[lang].description,
    alternates: { languages: { ar: "/ar", en: "/en" } },
    icons: { icon: "/brand/sanadiqi-icon-color.svg", apple: "/brand/icon-color.png" },
    openGraph: { title: seo[lang].title, description: seo[lang].description, images: ["/brand/profile-1080.png"], locale: lang === "ar" ? "ar_JO" : "en_US", type: "website" },
  };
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
          <link rel="preload" href="/fonts/geom-600.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        )}
      </head>
      <body>
        <SmoothScroll />
        <Header t={t} lang={lang} />
        {children}
        <Footer t={t} lang={lang} />
        <ScrollRail />
      </body>
    </html>
  );
}
