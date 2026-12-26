import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { LegalContent } from "@/components/sq/pages";
import { PRIVACY } from "@/content/legal";
import { dict, isLocale } from "@/content/site";
import { breadcrumbJsonLd, jsonLdProps, pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/privacy">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return pageMetadata({ lang, path: "/privacy" });
}

export default async function Privacy({ params }: PageProps<"/[lang]/privacy">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <main id="main">
      <script {...jsonLdProps(breadcrumbJsonLd(lang, "/privacy", PRIVACY[lang].title))} />
      <LegalContent t={dict[lang]} doc={PRIVACY[lang]} />
    </main>
  );
}
