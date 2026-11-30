import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ContactContent } from "@/components/sq/pages";
import { dict, isLocale } from "@/content/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = dict[lang];
  return { title: `${t.nav.contact} | ${t.name}`, description: t.contact.lead, alternates: { languages: { ar: "/ar/contact", en: "/en/contact" } } };
}

export default async function Contact({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <main id="main">
      <ContactContent t={dict[lang]} lang={lang} />
    </main>
  );
}
