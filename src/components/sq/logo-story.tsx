"use client";

import { useEffect, useRef, useState } from "react";

import type { Dict } from "@/content/site";
import { Mark } from "./logo";

/** The logo's three ideas (guidelines page 4): the box, the S, the orbit. The big symbol builds itself when it comes into view. */
export function LogoStory({ t }: { t: Dict }) {
  const a = t.about;
  const card = useRef<HTMLDivElement>(null);
  const [play, setPlay] = useState(false);
  useEffect(() => {
    const el = card.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setPlay(true);
        io.disconnect();
      },
      { threshold: 0.45 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* As in the guidelines, the part being explained keeps its colour and the rest steps back. */
  const dim = "color-mix(in srgb, var(--ink) 15%, transparent)";
  const art = {
    box: <Mark className="w-full" style={{ ["--logo-orbit" as string]: dim }} />,
    s: (
      <>
        <Mark className="w-full" style={{ ["--logo-main" as string]: dim, ["--logo-orbit" as string]: dim }} />
        <span lang="en" className="absolute inset-0 flex items-center justify-center text-[7rem] font-bold leading-none text-orange">
          S
        </span>
      </>
    ),
    orbit: <Mark className="w-full" style={{ ["--logo-main" as string]: dim }} />,
  } as const;

  return (
    <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-28">
      <p data-reveal className="kicker">
        {a.logoKicker}
      </p>
      <h2 data-reveal className="heading mt-3 text-[clamp(2rem,4.4vw,3.2rem)] text-title">
        {a.logoTitle}
      </h2>
      <div className="mt-12 grid gap-5 lg:grid-cols-[1.15fr_2fr]">
        <div ref={card} className="flex min-h-[300px] items-center justify-center rounded-3xl bg-surface p-12 shadow-card">
          <div className={`w-full max-w-[320px] ${play ? "mk-build" : "opacity-0 [html:not(.js)_&]:opacity-100"}`}>
            <Mark sweep="css" title={t.name} className="w-full" />
          </div>
        </div>
        <ul className="grid gap-5 sm:grid-cols-3">
          {a.logoIdeas.map((x, i) => (
            <li key={x.id} data-reveal style={{ ["--d" as string]: `${i * 110}ms` }} className="rounded-3xl bg-surface p-7 shadow-card">
              <div className="relative mx-auto mb-8 mt-2 w-full max-w-[170px]" aria-hidden>
                {art[x.id as keyof typeof art]}
              </div>
              <h3 className="text-2xl font-bold text-title">{x.title}</h3>
              <span aria-hidden className="mt-3 block h-[3px] w-8 bg-orange" />
              <p className="mt-4 text-lg leading-relaxed text-soft">{x.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
