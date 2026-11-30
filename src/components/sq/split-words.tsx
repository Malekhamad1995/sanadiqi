import { Fragment } from "react";

/**
 * Splits text into words, each in its own mask, so it can slide up word by word.
 * Words (not letters) keep Arabic letters joined. Screen readers get the sentence once.
 */
export function SplitWords({ text, className }: { text: string; className?: string }) {
  const words = text.split(/\s+/).filter(Boolean);
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <Fragment key={i}>
            <span className="split-word">
              <span data-word>{w}</span>
            </span>
            {i < words.length - 1 ? " " : null}
          </Fragment>
        ))}
      </span>
    </span>
  );
}
