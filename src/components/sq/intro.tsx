import { Logo } from "./logo";

/**
 * The opening curtain, once per visit: the logo builds itself on Sanadiqi Green, then the sheet lifts
 * with an edge cut like the corner of a box, and an orange one follows it.
 * Pure CSS (see .sq-intro in globals.css). Add ?intro to the address to watch it again.
 */
export function Intro() {
  return (
    <div className="sq-intro" aria-hidden="true">
      <div className="sheet under bg-orange" />
      <div className="sheet bg-green">
        <div className="pattern-green absolute inset-0 opacity-70" />
        <div className="absolute inset-x-0 top-0 flex h-[100svh] items-center justify-center">
          <Logo layout="vertical" tone="reverse" sweep="css" className="mk-build w-[min(72vw,400px)]" style={{ ["--mk-delay" as string]: "0.15s" }} />
        </div>
      </div>
    </div>
  );
}
