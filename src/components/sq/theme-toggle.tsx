"use client";

import { flushSync } from "react-dom";
import { Moon, Sun } from "lucide-react";

import type { Dict } from "@/content/site";
import { prefersReducedMotion } from "./motion";

const THEME_KEY = "sq-theme";
/** Browser bar colour: the header's own colour in each theme. */
const BAR = { light: "#FFFFFF", dark: "#0E3B2B" } as const;

function apply(theme: "light" | "dark") {
  document.documentElement.dataset.theme = theme;
  document.querySelectorAll('meta[name="theme-color"]').forEach((m) => {
    m.removeAttribute("media");
    m.setAttribute("content", BAR[theme]);
  });
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // private browsing: the choice lasts for this page only
  }
}

/** Does what the layout's boot script does, for an <html> that React created on the client. */
export function restoreTheme() {
  const d = document.documentElement;
  if (d.dataset.theme) return;
  let saved: string | null = null;
  try {
    saved = localStorage.getItem(THEME_KEY);
  } catch {
    // no storage: follow the device
  }
  d.classList.add("js");
  d.dataset.theme = saved === "dark" || saved === "light" ? saved : window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

/** Light / dark switch. The icon and label follow <html data-theme>, so server and client always agree. */
export function ThemeToggle({ t, className = "" }: { t: Dict; className?: string }) {
  const onClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    if (!document.startViewTransition || prefersReducedMotion()) return apply(next);
    const b = e.currentTarget.getBoundingClientRect();
    const x = b.left + b.width / 2;
    const y = b.top + b.height / 2;
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document
      .startViewTransition(() => flushSync(() => apply(next)))
      .ready.then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
          { duration: 650, easing: "cubic-bezier(.6,0,.2,1)", pseudoElement: "::view-transition-new(root)" },
        );
      })
      .catch(() => {});
  };
  return (
    <button type="button" onClick={onClick} className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-title transition-colors hover:bg-tint ${className}`}>
      <Moon className="h-5 w-5 dark:hidden" aria-hidden />
      <Sun className="hidden h-5 w-5 dark:block" aria-hidden />
      <span className="sr-only dark:hidden">{t.theme.toDark}</span>
      <span className="sr-only hidden dark:inline">{t.theme.toLight}</span>
    </button>
  );
}
