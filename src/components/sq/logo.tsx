"use client";

import { useId, type CSSProperties, type ReactNode } from "react";

import { MARK, MARK_VIEWBOX, WORD_AR, WORD_DOTS, WORD_EN } from "./brand-art";

/**
 * The ellipse the orbit follows, in the mark's own coordinates (fitted to the artwork).
 * An angle of 0 points right; angles grow the way the parcel flies: front, right, behind, left.
 */
export const ORBIT = { cx: 534.2, cy: 402.4, rx: 252, ry: 138.6, tilt: -16.26, start: -100 };

/** A point on the orbit. `behind` is true while it passes at the back of the box. */
export function orbitPoint(deg: number) {
  const t = (deg * Math.PI) / 180;
  const r = (ORBIT.tilt * Math.PI) / 180;
  const x = ORBIT.rx * Math.cos(t);
  const y = -ORBIT.ry * Math.sin(t);
  return { x: ORBIT.cx + x * Math.cos(r) - y * Math.sin(r), y: ORBIT.cy + x * Math.sin(r) + y * Math.cos(r), behind: Math.sin(t) > 0, depth: -Math.sin(t) };
}

/** The symbol's parts. With `sweep`, the orbit sits under a mask (.mk-sweep) that can draw it around the box. */
export function MarkParts({ main = "var(--logo-main)", orbit = "var(--logo-orbit)", sweep = false }: { main?: string; orbit?: string; sweep?: boolean }) {
  const id = useId().replace(/[^\w-]/g, "");
  return (
    <>
      {sweep ? (
        <mask id={id} maskUnits="userSpaceOnUse" x="200" y="150" width="680" height="520">
          <g transform={`translate(${ORBIT.cx} ${ORBIT.cy}) rotate(${ORBIT.tilt}) scale(1 -${ORBIT.ry / ORBIT.rx}) rotate(${ORBIT.start})`}>
            <circle className="mk-sweep" r={ORBIT.rx} fill="none" stroke="#fff" strokeWidth={ORBIT.rx * 2} pathLength={1} />
          </g>
        </mask>
      ) : null}
      <path className="mk-left" fill={main} d={MARK.left} />
      <path className="mk-right" fill={main} d={MARK.right} />
      <path className="mk-top" fill={main} d={MARK.top} />
      <g mask={sweep ? `url(#${id})` : undefined}>
        <path fill={orbit} d={MARK.orbit} />
      </g>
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
export function Mark({ tone = "auto", sweep, className, style, title }: { tone?: LogoTone; sweep?: boolean; className?: string; style?: CSSProperties; title?: string }) {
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
  className,
  style,
}: {
  layout?: keyof typeof LAYOUTS;
  tone?: LogoTone;
  title?: string;
  sweep?: boolean;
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
        <MarkParts {...c} sweep={sweep} />
      </g>
    </svg>
  );
}
