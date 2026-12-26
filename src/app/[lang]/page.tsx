import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Hero } from "@/components/sq/hero";
import { CtaBand } from "@/components/sq/cta";
import { Journey } from "@/components/sq/journey";
import { Categories, Essentials } from "@/components/sq/sections";
import { dict, isLocale } from "@/content/site";
import { jsonLdProps, pageMetadata, siteJsonLd } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return pageMetadata({ lang, path: "" });
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = dict[lang];
  return (
    <main id="main">
      <script {...jsonLdProps(siteJsonLd(lang))} />
      <Hero t={t} lang={lang} />
      <Categories t={t} lang={lang} />
      <Journey t={t} lang={lang} />
      <Essentials t={t} lang={lang} />
      <CtaBand t={t} lang={lang} />
    </main>
  );
}
