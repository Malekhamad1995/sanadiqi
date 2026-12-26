import type { CSSProperties, ReactNode, SVGProps } from "react";

import { MARK, WORD_AR, WORD_DOTS, WORD_EN } from "./brand-art";

/**
 * The kraft box, hero of the brand (guidelines page 14): same geometry, colours, orange tape
 * and printing. Drawn in a 449 × 466 cell.
 */
export const KRAFT = { top: "#D9B489", left: "#B88D5F", right: "#C69C6D", tape: "#F17B27", tapeSide: "#D86A1F" };

export type BoxPrint = "none" | "mark" | "full";

/** The box's shapes, for use inside another SVG. */
export function KraftShape({ print = "none", tape = true }: { print?: BoxPrint; tape?: boolean }) {
  return (
    <>
      <polygon points="252,0 449,114 198,259 0,145" fill={KRAFT.top} />
      <polygon points="0,145 198,259 198,466 0,352" fill={KRAFT.left} />
      <polygon points="198,259 449,114 449,321 198,466" fill={KRAFT.right} />
      {tape ? (
        <>
          <polygon points="146,60 343,175 303,198 106,83" fill={KRAFT.tape} />
          <polygon points="303,198 343,175 343,246 303,269" fill={KRAFT.tapeSide} />
        </>
      ) : null}
      {print !== "none" ? (
        <g transform="translate(323.5 290) matrix(.866 -.5 0 1 0 0) scale(.2094) translate(-540 -408)">
          <path fill="#176449" d={`${MARK.left} ${MARK.top} ${MARK.right}`} />
          <path fill="#F17B27" d={MARK.orbit} />
        </g>
      ) : null}
      {print === "full" ? (
        <path
          fill="#176449"
          transform="translate(98.5 304) matrix(.866 .5 0 1 0 0) scale(.2466) translate(-540 -757)"
          d={[...WORD_AR, ...WORD_DOTS, ...WORD_EN].join(" ")}
        />
      ) : null}
    </>
  );
}

/** A standalone kraft box. */
export function KraftBox({
  className,
  style,
  print = "none",
  tape = true,
  shadow = false,
  ...rest
}: { print?: BoxPrint; tape?: boolean; shadow?: boolean; className?: string; style?: CSSProperties; children?: ReactNode } & SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox={shadow ? "-12 0 500 482" : "0 0 449 466"} className={className} style={style} aria-hidden="true" {...rest}>
      {shadow ? <ellipse cx="238" cy="463" rx="247" ry="17" fill="rgb(14 59 43 / .18)" /> : null}
      <KraftShape print={print} tape={tape} />
    </svg>
  );
}
