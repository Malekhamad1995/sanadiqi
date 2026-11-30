import { notFound } from "next/navigation";

import { Hero } from "@/components/sq/hero";
import { CtaBand } from "@/components/sq/cta";
import { Journey } from "@/components/sq/journey";
import { Categories, Essentials } from "@/components/sq/sections";
import { dict, isLocale, STORE_URL } from "@/content/site";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = dict[lang];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "OnlineStore",
    name: t.name,
    url: "https://sanadiqi.com",
    email: "info@sanadiqi.com",
    logo: "https://sanadiqi.com/brand/icon-color.png",
    slogan: t.home.title,
    sameAs: [STORE_URL],
  };
  return (
    <main id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero t={t} lang={lang} />
      <Categories t={t} lang={lang} />
      <Journey t={t} lang={lang} />
      <Essentials t={t} lang={lang} />
      <CtaBand t={t} lang={lang} />
    </main>
  );
}
