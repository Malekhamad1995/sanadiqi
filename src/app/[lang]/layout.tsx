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
    title: "صناديقي | نظام توصيل وعمليات للتجارة الإلكترونية، مربوط مع شوبيفاي",
    description: "الطلبات، المخزون، التغليف، المناديب والتحصيل عند الاستلام بنظام واحد مربوط مع متجرك على شوبيفاي. ثبّت صناديقي وخلّي طلباتك تمشي لحالها.",
  },
  en: {
    title: "Sanadiqi | Delivery & operations for e-commerce, connected to Shopify",
    description: "Orders, stock, packing, couriers and cash on delivery in one system connected to your Shopify store. Install Sanadiqi and let your orders run themselves.",
  },
} as const;

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return {
    // Set NEXT_PUBLIC_SITE_URL to the real domain so links in previews and hreflang are absolute.
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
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
    <html lang={lang} dir={t.dir}>
      <head>
        <link rel="preload" href={`/fonts/alexandria-${lang === "ar" ? "arabic" : "latin"}-wght-normal.woff2`} as="font" type="font/woff2" crossOrigin="anonymous" />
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
