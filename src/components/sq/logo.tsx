"use client";

import { useId, type CSSProperties, type ReactNode } from "react";

import { KraftShape } from "./box";
import { MARK, MARK_VIEWBOX, ORBIT_STRANDS, WORD_AR, WORD_DOTS, WORD_EN } from "./brand-art";

/** Covers the whole symbol: the pen's mask at rest, so the finished orbit is the untouched artwork. */
export const FULL = "M200 150H880V670H200Z";
/** The cube's outline. The parcel is hidden behind all of it, not seen through its openings. */
const CUBE = "M540 216L697 305V512L540 602L380 512V305Z";
/** Without JavaScript the pen is this many strokes on top of each other, from a fine point to the full width. */
const NIBS = 30;
/** Full width of the pen on each strand, and how far behind the first strand it runs. */
export const PENS = [
  { width: 54, late: 0 },
  { width: 36, late: 0.05 },
];

/**
 * The orbit as two strands that a pen can draw. "js": orbit-motion.ts shapes the pen frame by frame.
 * "css": keyframes on --p, for the opening curtain, which must not wait for scripts (see .mk-nib in globals.css).
 */
function Ring({ orbit, by }: { orbit: string; by: "js" | "css" }) {
  const id = useId().replace(/[^\w-]/g, "");
  return (
    <g className="mk-ring">
      {ORBIT_STRANDS.map((s, i) => (
        <g key={i}>
          <mask id={`${id}m${i}`} maskUnits="userSpaceOnUse" x="200" y="150" width="680" height="520">
            {by === "js" ? (
              <path data-pen={i} data-guide={s.guide} d={FULL} fill="#fff" />
            ) : (
              Array.from({ length: NIBS }, (_, k) => {
                const n = k / (NIBS - 1);
                return (
                  <path
                    key={k}
                    d={s.guide}
                    pathLength={1}
                    className="mk-nib"
                    fill="none"
                    stroke="#fff"
                    strokeWidth={(PENS[i].width * Math.max(0.03, n)).toFixed(1)}
                    style={{ ["--a" as string]: (n * n).toFixed(3), ["--late" as string]: PENS[i].late } as CSSProperties}
                  />
                );
              })
            )}
          </mask>
          <g mask={`url(#${id}m${i})`}>
            <path fill={orbit} d={s.art} />
          </g>
        </g>
      ))}
    </g>
  );
}

/**
 * The symbol's parts. `sweep` makes the orbit drawable (see Ring); `parcel` adds the little kraft box
 * that carries the pen, once behind the cube and once in front of it (moved by orbit-motion.ts).
 */
export function MarkParts({ main = "var(--logo-main)", orbit = "var(--logo-orbit)", sweep, parcel = false }: { main?: string; orbit?: string; sweep?: "js" | "css"; parcel?: boolean }) {
  const id = useId().replace(/[^\w-]/g, "");
  return (
    <>
      {sweep ? <Ring orbit={orbit} by={sweep} /> : <path fill={orbit} d={MARK.orbit} />}
      {parcel ? (
        <>
          <clipPath id={`${id}c`}>
            <path clipRule="evenodd" d={`M100 50H980V770H100Z${CUBE}`} />
          </clipPath>
          <g clipPath={`url(#${id}c)`}>
            <g data-parcel="back" visibility="hidden">
              <KraftShape />
            </g>
          </g>
        </>
      ) : null}
      <path className="mk-left" fill={main} d={MARK.left} />
      <path className="mk-right" fill={main} d={MARK.right} />
      <path className="mk-top" fill={main} d={MARK.top} />
      {parcel ? (
        <g data-parcel="front" visibility="hidden">
          <KraftShape />
        </g>
      ) : null}
    </>
  );
}

const TONES = {
  /** follows the theme: full colour on light, reverse on dark */
  auto: { main: "var(--logo-main)", orbit: "var(--logo-orbit)" },
  color: { main: "#176449", orbit: "#F17B27" },
  reverse: { main: "#FFFFFF", orbit: "#F17B27" },
  onOrange: { main: "#176449", orbit: "#FFFFFF" },
} as const;
export type LogoTone = keyof typeof TONES;

/** The icon alone. Never below 24px (guidelines page 7). */
export function Mark({ tone = "auto", sweep, className, style, title }: { tone?: LogoTone; sweep?: "js" | "css"; className?: string; style?: CSSProperties; title?: string }) {
  return (
    <svg viewBox={MARK_VIEWBOX} className={className} style={{ overflow: "visible", ...style }} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <MarkParts {...TONES[tone]} sweep={sweep} />
    </svg>
  );
}

/** Kit lockups. The viewBoxes include the clear space the guidelines ask for. */
const LAYOUTS = {
  vertical: { viewBox: "189 189.5 702 700", word: undefined, mark: undefined },
  horizontal: { viewBox: "-57.8 -57.8 1560.58 500.6", word: "translate(-286.902 -817.327) scale(1.33443)", mark: "translate(646.977 -215.5)" },
} as const;

export function Logo({
  layout = "horizontal",
  tone = "auto",
  title,
  sweep,
  parcel,
  className,
  style,
}: {
  layout?: keyof typeof LAYOUTS;
  tone?: LogoTone;
  title?: string;
  sweep?: "js" | "css";
  parcel?: boolean;
  className?: string;
  style?: CSSProperties;
}): ReactNode {
  const l = LAYOUTS[layout];
  const c = TONES[tone];
  const at = (i: number) => ({ ["--i" as string]: i }) as CSSProperties;
  return (
    <svg viewBox={l.viewBox} className={className} style={{ overflow: "visible", ...style }} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <g transform={l.word} fill={c.main}>
        {WORD_AR.map((d, i) => (
          <path key={i} className="wd-ar" style={at(i)} d={d} />
        ))}
        {WORD_DOTS.map((d, i) => (
          <path key={i} className="wd-dot" style={at(i)} d={d} />
        ))}
        {WORD_EN.map((d, i) => (
          <path key={i} className="wd-en" style={at(i)} d={d} />
        ))}
      </g>
      <g transform={l.mark}>
        <MarkParts {...c} sweep={sweep} parcel={parcel} />
      </g>
    </svg>
  );
}
