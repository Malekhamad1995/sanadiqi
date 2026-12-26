import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { LegalContent } from "@/components/sq/pages";
import { TERMS } from "@/content/legal";
import { dict, isLocale } from "@/content/site";
import { breadcrumbJsonLd, jsonLdProps, pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/terms">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return pageMetadata({ lang, path: "/terms" });
}

export default async function Terms({ params }: PageProps<"/[lang]/terms">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <main id="main">
      <script {...jsonLdProps(breadcrumbJsonLd(lang, "/terms", TERMS[lang].title))} />
      <LegalContent t={dict[lang]} doc={TERMS[lang]} />
    </main>
  );
}
