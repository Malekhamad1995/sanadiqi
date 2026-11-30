import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { AboutContent } from "@/components/sq/pages";
import { dict, isLocale } from "@/content/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = dict[lang];
  return { title: `${t.nav.about} | ${t.name}`, description: t.about.lead, alternates: { languages: { ar: "/ar/about", en: "/en/about" } } };
}

export default async function About({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <main id="main">
      <AboutContent t={dict[lang]} lang={lang} />
    </main>
  );
}
