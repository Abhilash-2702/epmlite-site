import type { ReactNode } from "react";

/**
 * Keeps hyphenated words of a headline on one line ("11-day", "driver-based").
 * The text itself is unchanged, so the h1 a search engine reads stays the same.
 * Only strings are treated; very long words may still break on a phone.
 *
 * What stands between two such words stays one string with its spaces: a space
 * alone between two elements is left out of the name screen readers get.
 */
export function noBreak(node: ReactNode): ReactNode {
  if (typeof node !== "string" || !/\S-\S/.test(node)) return node;
  return node.split(/(\S*\S-\S\S*)/).map((piece, i) =>
    i % 2 === 1 && piece.length <= 16 ? (
      <span className="pg-nb" key={i}>
        {piece}
      </span>
    ) : (
      piece
    ),
  );
}
