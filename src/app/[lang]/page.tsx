import { notFound } from "next/navigation";

import { dict, isLocale } from "@/content/site";
import { Hero, Strip } from "@/components/sq/hero";
import { Journey } from "@/components/sq/journey";
import { Dashboard, Faq, Features, FinalCta, ShopifyFlow, Why } from "@/components/sq/sections";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = dict[lang];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Sanadiqi",
    alternateName: "صناديقي",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    description: t.hero.sub,
  };
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero t={t} lang={lang} />
      <Strip t={t} />
      <Journey t={t} />
      <Features t={t} />
      <Dashboard t={t} lang={lang} />
      <ShopifyFlow t={t} lang={lang} />
      <Why t={t} />
      <Faq t={t} />
      <FinalCta t={t} lang={lang} />
    </main>
  );
}
