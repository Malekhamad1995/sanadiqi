"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { dict } from "@/content/site";
import { KraftBox } from "./box";
import { ShopButton } from "./chrome";

export function NotFoundContent() {
  const lang = usePathname()?.startsWith("/en") ? "en" : "ar";
  const t = dict[lang];
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="pattern absolute inset-0" />
      <div className="relative mx-auto flex max-w-2xl flex-col items-center px-5 py-24 text-center">
        <KraftBox print="full" shadow className="w-48" />
        <h1 className="heading mt-10 text-[clamp(2.2rem,5vw,3.4rem)] text-title">{t.notFound.title}</h1>
        <p className="mt-4 text-xl leading-relaxed text-soft">{t.notFound.text}</p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <ShopButton t={t} lang={lang} size="lg" />
          <Link href={`/${lang}`} className="inline-flex h-16 items-center rounded-xl px-6 text-lg font-bold text-title transition-colors hover:bg-tint">
            {t.notFound.home}
          </Link>
        </div>
      </div>
    </section>
  );
}
