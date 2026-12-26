import type gsap from "gsap";

import { FULL, PENS } from "./logo";

/** The pen's tip runs past the end of the lap, until its full width has covered everything. */
const REACH = 1.25;
/** Length of the pen's fine point, as a share of the lap. */
const POINT = 0.2;
/** Points along each strand's guide. Enough for a smooth edge at the hero's size. */
const STEPS = 160;
/** The parcel's own centre, in the kraft box's drawing. */
const CENTRE = "translate(-224.5 -233)";

/**
 * Moves the parcel and the pen as one: the parcel always sits exactly on the pen's tip, so the line
 * comes out from under it, goes behind the cube with it, and thickens in its wake.
 */
export function createOrbit(svg: SVGSVGElement, g: typeof gsap, scale: number) {
  const pens = Array.from(svg.querySelectorAll<SVGPathElement>("[data-pen]"), (path, i) => {
    const guide = document.createElementNS("http://www.w3.org/2000/svg", "path");
    guide.setAttribute("d", path.dataset.guide!);
    const total = guide.getTotalLength();
    const points = Array.from({ length: STEPS + 1 }, (_, k) => guide.getPointAtLength((total * k) / STEPS));
    return { path, points, half: PENS[i].width / 2, late: PENS[i].late };
  });
  const back = svg.querySelector<SVGGElement>('[data-parcel="back"]')!;
  const front = svg.querySelector<SVGGElement>('[data-parcel="front"]')!;
  /** p draws, q wipes, size is the parcel's (0 hides it) */
  const at = { p: 1, q: 0, size: 0 };

  /** A point anywhere along a strand (u from 0 to 1), with the direction across it. */
  const along = (points: DOMPoint[], u: number) => {
    const f = Math.min(Math.max(u, 0), 1) * STEPS;
    const k = Math.min(Math.floor(f), STEPS - 1);
    const [a, b, t] = [points[k], points[k + 1], f - k];
    const [dx, dy] = [b.x - a.x, b.y - a.y];
    const l = Math.hypot(dx, dy) || 1;
    return { x: a.x + dx * t, y: a.y + dy * t, nx: -dy / l, ny: dx / l };
  };

  /** The outline of the line drawn so far: full in the middle, running to a fine point at the end that moves. */
  const outline = ({ points, half, late }: (typeof pens)[number]) => {
    const head = at.p * REACH - late;
    const tail = at.q > 0 ? at.q * REACH - late - POINT : -POINT;
    if (head >= 1 + POINT && tail <= -POINT) return FULL;
    const from = Math.max(0, tail);
    const to = Math.min(1, head);
    if (to <= from) return "";
    const n = Math.max(8, Math.ceil((to - from) * STEPS));
    const one: string[] = [];
    const two: string[] = [];
    for (let i = 0; i <= n; i++) {
      const u = from + ((to - from) * i) / n;
      const c = along(points, u);
      const w = half * Math.sqrt(Math.min(1, Math.max(0, head - u) / POINT)) * Math.sqrt(Math.min(1, Math.max(0, u - tail) / POINT));
      one.push(`${(c.x + c.nx * w).toFixed(1)} ${(c.y + c.ny * w).toFixed(1)}`);
      two.push(`${(c.x - c.nx * w).toFixed(1)} ${(c.y - c.ny * w).toFixed(1)}`);
    }
    return `M${one.join("L")}L${two.reverse().join("L")}Z`;
  };

  const render = () => {
    for (const pen of pens) pen.path.setAttribute("d", outline(pen));
    const { x, y } = along(pens[0].points, at.p * REACH);
    // how far the point is above (behind) or below (in front of) the orbit's long axis, from -1 to 1
    const depth = ((x - 534.2) * 0.28 + (y - 402.4) * 0.96) / 138.6;
    const shown = at.size > 0.01;
    const behind = depth < 0;
    const s = scale * (1 + 0.2 * depth) * Math.max(at.size, 0.01);
    const m = `translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${s.toFixed(4)}) ${CENTRE}`;
    back.setAttribute("transform", m);
    front.setAttribute("transform", m);
    back.setAttribute("visibility", shown && behind ? "visible" : "hidden");
    front.setAttribute("visibility", shown && !behind ? "visible" : "hidden");
  };

  return {
    render,
    /** Empties the orbit, ready to be drawn. */
    clear() {
      Object.assign(at, { p: 0, q: 0, size: 0 });
      render();
    },
    /** The parcel appears, flies one lap drawing the orbit, and is gone when the line is complete. */
    draw(tl: gsap.core.Timeline, position: number, duration: number) {
      tl.set(at, { p: 0, q: 0, size: 0, onComplete: render }, position)
        .to(at, { size: 1, duration: 0.45, ease: "back.out(1.6)", onUpdate: render }, position)
        .to(at, { p: 1, duration, ease: "sine.inOut", onUpdate: render }, position + 0.2)
        .to(at, { size: 0, duration: 0.35, ease: "power2.in", onUpdate: render }, position + 0.2 + duration * 0.68);
      return tl;
    },
    /** The line runs out along its own path, the way it came. */
    wipe(tl: gsap.core.Timeline, position: number, duration: number) {
      tl.to(at, { q: 1, duration, ease: "sine.inOut", onUpdate: render }, position);
      return tl;
    },
    reset() {
      g.killTweensOf(at);
      Object.assign(at, { p: 1, q: 0, size: 0 });
      render();
    },
  };
}
