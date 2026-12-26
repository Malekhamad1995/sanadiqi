import type { Metadata } from "next";

import { CONTACT, dict, type Locale } from "@/content/site";

/** Set NEXT_PUBLIC_SITE_URL when the site runs on another domain; every absolute link below follows it. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://sanadiqi.com").replace(/\/+$/, "");

export const SITE_PATHS = ["", "/about", "/contact", "/privacy", "/terms"] as const;
export type SitePath = (typeof SITE_PATHS)[number];

/** Search and share texts. Descriptions stay within roughly 120-155 characters. */
export const SEO: Record<Locale, Record<SitePath, { title: string; description: string }>> = {
  ar: {
    "": {
      title: "صناديقي | كل اللي بتحتاجه بصندوق واحد",
      description: "تسوّق بسهولة من صناديقي، واحنا بنوصّلك طلبك لباب البيت. للبيت والعناية والأطفال والهدايا والإلكترونيات والسناكات، كله بمتجر إلكتروني واحد.",
    },
    "/about": {
      title: "من نحن | صناديقي",
      description: "تعرّف على صناديقي: متجر إلكتروني يجمع احتياجاتك في مكان واحد. نختار منتجاتنا بعناية، ونجهّز كل طلب كأنه هدية، ونوصله إلى باب بيتك.",
    },
    "/contact": {
      title: "تواصل معنا | صناديقي",
      description: `عندك سؤال عن طلب أو منتج، أو اقتراح؟ راسل فريق صناديقي من نموذج التواصل أو على ${CONTACT.email}، وسنرد عليك في أقرب وقت.`,
    },
    "/privacy": {
      title: "سياسة الخصوصية | صناديقي",
      description: "سياسة الخصوصية في صناديقي: ما البيانات التي نجمعها عندما تزور الموقع أو تطلب من المتجر، وكيف نستخدمها، ومع من نشاركها، وكيف نحميها.",
    },
    "/terms": {
      title: "الشروط والإرجاع | صناديقي",
      description: "شروط الشراء من صناديقي بلغة واضحة: كيف تطلب، وكيف يتم الدفع والتوصيل إلى باب بيتك، وكيف تستبدل المنتج أو ترجعه إذا لم يناسبك.",
    },
  },
  en: {
    "": {
      title: "Sanadiqi | Everything you need, in one box",
      description: "Shop with ease at Sanadiqi, and we'll bring your order to your door. Home, care, kids, gifts, electronics and snacks, all in one online store.",
    },
    "/about": {
      title: "About us | Sanadiqi",
      description: "Meet Sanadiqi, the online store that brings what you need together in one place. We choose products carefully and pack every order like a gift.",
    },
    "/contact": {
      title: "Contact us | Sanadiqi",
      description: `A question about an order, a product or an idea? Write to Sanadiqi at ${CONTACT.email} or use the contact form, and we will reply soon.`,
    },
    "/privacy": {
      title: "Privacy policy | Sanadiqi",
      description: "How Sanadiqi handles your data: what we collect when you visit the site or order from the store, how we use it, who we share it with, and your choices.",
    },
    "/terms": {
      title: "Terms & returns | Sanadiqi",
      description: "The terms for shopping at Sanadiqi in plain words: how to order, how payment and delivery work, and how to exchange or return a product.",
    },
  },
};

const OG_LOCALE: Record<Locale, string> = { ar: "ar_JO", en: "en_US" };
const other = (lang: Locale): Locale => (lang === "ar" ? "en" : "ar");

const shareImage = (lang: Locale) => ({
  url: `${SITE_URL}/brand/og-${lang}.jpg`,
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: lang === "ar" ? "شعار صناديقي مع عبارة: كل اللي بتحتاجه بصندوق واحد" : "The Sanadiqi logo with the line: Everything you need, in one box",
});

/** Tags shared by every page. src/app/favicon.ico and src/app/manifest.ts are linked by Next itself. */
function baseMetadata(lang: Locale, path: string, title: string, description: string): Metadata {
  const image = shareImage(lang);
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    applicationName: dict[lang].name,
    formatDetection: { telephone: false, email: false, address: false },
    icons: {
      icon: [
        { url: "/brand/app-icon-48.png", type: "image/png", sizes: "48x48" },
        { url: "/brand/app-icon-192.png", type: "image/png", sizes: "192x192" },
      ],
      apple: [{ url: "/brand/app-icon-180.png", type: "image/png", sizes: "180x180" }],
    },
    appleWebApp: { title: dict[lang].name },
    openGraph: {
      type: "website",
      siteName: dict[lang].name,
      title,
      description,
      url: `${SITE_URL}/${lang}${path}`,
      locale: OG_LOCALE[lang],
      alternateLocale: [OG_LOCALE[other(lang)]],
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [{ url: image.url, alt: image.alt }] },
  };
}

/** Defaults for the [lang] layout. No canonical or robots here, so an unknown URL stays noindex. */
export function layoutMetadata(lang: Locale): Metadata {
  const { title, description } = SEO[lang][""];
  return baseMetadata(lang, "", title, description);
}

/**
 * The complete metadata of one page. Next replaces (does not merge) nested objects such as
 * openGraph between layout and page, so each page returns the whole set.
 */
export function pageMetadata({ lang, path, title, description }: { lang: Locale; path: SitePath; title?: string; description?: string }): Metadata {
  const texts = SEO[lang][path];
  return {
    ...baseMetadata(lang, path, title ?? texts.title, description ?? texts.description),
    alternates: { canonical: `${SITE_URL}/${lang}${path}`, languages: languageUrls(path) },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  };
}

/** hreflang map for a path; Arabic is the default version. */
export function languageUrls(path: SitePath) {
  return { ar: `${SITE_URL}/ar${path}`, en: `${SITE_URL}/en${path}`, "x-default": `${SITE_URL}/ar${path}` };
}

/** Organization / OnlineStore + WebSite graph for the home page. */
export function siteJsonLd(lang: Locale) {
  const sameAs = Object.values(CONTACT.social).filter(Boolean);
  const org = `${SITE_URL}/#organization`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "OnlineStore"],
        "@id": org,
        name: dict[lang].name,
        alternateName: dict[other(lang)].name,
        url: SITE_URL,
        logo: { "@type": "ImageObject", url: `${SITE_URL}/brand/app-icon-512.png`, width: 512, height: 512 },
        image: shareImage(lang).url,
        description: SEO[lang][""].description,
        email: CONTACT.email,
        ...(sameAs.length ? { sameAs } : {}),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: dict[lang].name,
        alternateName: dict[other(lang)].name,
        inLanguage: ["ar", "en"],
        publisher: { "@id": org },
      },
    ],
  };
}

/** Home > page trail for the inner pages. */
export function breadcrumbJsonLd(lang: Locale, path: SitePath, name: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: dict[lang].nav.home, item: `${SITE_URL}/${lang}` },
      { "@type": "ListItem", position: 2, name, item: `${SITE_URL}/${lang}${path}` },
    ],
  };
}

/** Props for <script {...jsonLdProps(data)} />; "<" is escaped so text can never close the tag. */
export const jsonLdProps = (data: object) => ({
  type: "application/ld+json",
  dangerouslySetInnerHTML: { __html: JSON.stringify(data).replace(/</g, "\\u003c") },
});
