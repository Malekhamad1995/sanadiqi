import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { LegalContent } from "@/components/sq/pages";
import { TERMS } from "@/content/legal";
import { dict, isLocale } from "@/content/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/terms">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return { title: `${TERMS[lang].title} | ${dict[lang].name}`, description: TERMS[lang].lead, alternates: { languages: { ar: "/ar/terms", en: "/en/terms" } } };
}

export default async function Terms({ params }: PageProps<"/[lang]/terms">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <main id="main">
      <LegalContent t={dict[lang]} doc={TERMS[lang]} />
    </main>
  );
}
