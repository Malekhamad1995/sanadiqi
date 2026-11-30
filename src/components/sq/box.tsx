import type { CSSProperties, SVGProps } from "react";

/**
 * The isometric box from the Sanadiqi mark, in its three colourways.
 * Geometry is the logo's own: a box drawn in an 80 × 84 cell starting at (20, 22).
 */
export type BoxTone = "teal" | "orange" | "sand" | "ghost";

const TONES: Record<BoxTone, { top: string; left: string; right: string; tape: string; tapeSide: string }> = {
  teal: { top: "#4FA3A2", left: "#0F4C5C", right: "#2C7A7B", tape: "#FFF7ED", tapeSide: "#E8D9C5" },
  orange: { top: "#F4A261", left: "#E36414", right: "#B84E0C", tape: "#FFF7ED", tapeSide: "#FFF7ED" },
  sand: { top: "#FFF7ED", left: "#E8D9C5", right: "#C9B79E", tape: "#E36414", tapeSide: "#B84E0C" },
  ghost: { top: "rgb(255 247 237 / .14)", left: "rgb(255 247 237 / .06)", right: "rgb(255 247 237 / .1)", tape: "rgb(255 247 237 / .25)", tapeSide: "rgb(255 247 237 / .18)" },
};

/** The box polygons, for use inside another SVG. */
export function BoxShape({ tone = "teal", tape = true }: { tone?: BoxTone; tape?: boolean }) {
  const c = TONES[tone];
  return (
    <>
      <polygon points="60,22 100,42 60,62 20,42" fill={c.top} />
      <polygon points="20,42 60,62 60,106 20,86" fill={c.left} />
      <polygon points="60,62 100,42 100,86 60,106" fill={c.right} />
      {tape ? (
        <>
          <polygon points="40,32 52,26 92,46 80,52" fill={c.tape} />
          <polygon points="80,52 92,46 92,66 80,72" fill={c.tapeSide} />
        </>
      ) : null}
    </>
  );
}

/** A standalone box. */
export function IsoBox({ tone = "teal", className, style, tape = true, ...rest }: { tone?: BoxTone; tape?: boolean; className?: string; style?: CSSProperties } & SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="18 20 84 88" className={className} style={style} aria-hidden="true" {...rest}>
      <BoxShape tone={tone} tape={tape} />
    </svg>
  );
}

/** The cart from the mark, drawn in a 120 × 120 box (handle top-left, wheels at the bottom). */
export function CartShape({ color = "#0F4C5C", hub = "#E36414" }: { color?: string; hub?: string }) {
  return (
    <>
      <path d="M6 24 H17 L30 88 H111" fill="none" stroke={color} strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />
      <g data-wheel>
        <circle cx="43" cy="106" r="8.5" fill={color} />
        <circle cx="43" cy="106" r="3" fill={hub} />
        <rect x="42.2" y="98.5" width="1.6" height="4" rx=".8" fill={hub} opacity=".7" />
      </g>
      <g data-wheel>
        <circle cx="99" cy="106" r="8.5" fill={color} />
        <circle cx="99" cy="106" r="3" fill={hub} />
        <rect x="98.2" y="98.5" width="1.6" height="4" rx=".8" fill={hub} opacity=".7" />
      </g>
    </>
  );
}

/** The full mark (cart + three boxes) as an inline SVG. */
export function Mark({ className, dark = false }: { className?: string; dark?: boolean }) {
  const bottom: BoxTone = dark ? "sand" : "teal";
  return (
    <svg viewBox="0 -4 120 124" className={className} role="img" aria-label="Sanadiqi">
      <g transform="translate(26 35.1) scale(0.45)">
        <BoxShape tone={bottom} />
      </g>
      <g transform="translate(65 35.1) scale(0.45)">
        <BoxShape tone={bottom} />
      </g>
      <g transform="translate(45.5 -2.9) scale(0.45)">
        <BoxShape tone="orange" />
      </g>
      <CartShape color={dark ? "#FFF7ED" : "#0F4C5C"} />
    </svg>
  );
}
