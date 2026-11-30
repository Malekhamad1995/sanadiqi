import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { LegalContent } from "@/components/sq/pages";
import { PRIVACY } from "@/content/legal";
import { dict, isLocale } from "@/content/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/privacy">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return { title: `${PRIVACY[lang].title} | ${dict[lang].name}`, description: PRIVACY[lang].lead, alternates: { languages: { ar: "/ar/privacy", en: "/en/privacy" } } };
}

export default async function Privacy({ params }: PageProps<"/[lang]/privacy">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <main id="main">
      <LegalContent t={dict[lang]} doc={PRIVACY[lang]} />
    </main>
  );
}
