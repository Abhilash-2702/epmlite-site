import type { ReactNode } from "react";

/**
 * Keeps hyphenated words of a headline on one line ("11-day", "driver-based").
 * The text itself is unchanged, so the h1 a search engine reads stays the same.
 * Only strings are treated; very long words may still break on a phone.
 */
export function noBreak(node: ReactNode): ReactNode {
  if (typeof node !== "string" || !/\S-\S/.test(node)) return node;
  return node.split(/(\s+)/).map((word, i) =>
    /\S-\S/.test(word) && word.length <= 16 ? (
      <span className="pg-nb" key={i}>
        {word}
      </span>
    ) : (
      word
    ),
  );
}
