import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { AboutContent } from "@/components/sq/pages";
import { dict, isLocale } from "@/content/site";
import { breadcrumbJsonLd, jsonLdProps, pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return pageMetadata({ lang, path: "/about" });
}

export default async function About({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <main id="main">
      <script {...jsonLdProps(breadcrumbJsonLd(lang, "/about", dict[lang].nav.about))} />
      <AboutContent t={dict[lang]} lang={lang} />
    </main>
  );
}
