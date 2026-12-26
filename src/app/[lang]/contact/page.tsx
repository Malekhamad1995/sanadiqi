import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ContactContent } from "@/components/sq/pages";
import { dict, isLocale } from "@/content/site";
import { breadcrumbJsonLd, jsonLdProps, pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return pageMetadata({ lang, path: "/contact" });
}

export default async function Contact({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <main id="main">
      <script {...jsonLdProps(breadcrumbJsonLd(lang, "/contact", dict[lang].nav.contact))} />
      <ContactContent t={dict[lang]} lang={lang} />
    </main>
  );
}
