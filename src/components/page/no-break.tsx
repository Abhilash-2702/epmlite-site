import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from "react";

/**
 * Keeps hyphenated words and ranges on one line ("month-end", "driver-based", "15–30%").
 * The text itself is unchanged, so the h1 a search engine reads stays the same.
 * Only strings are treated; very long words may still break on a phone.
 *
 * What stands between two such words stays one string with its spaces: a space
 * alone between two elements is left out of the name screen readers get.
 */
export function noBreak(node: ReactNode): ReactNode {
  if (typeof node !== "string" || !/\S[-–]\S/.test(node)) return node;
  return node.split(/(\S*\S[-–]\S\S*)/).map((piece, i) =>
    i % 2 === 1 && piece.length <= 16 ? (
      <span className="pg-nb" key={i}>
        {piece}
      </span>
    ) : (
      piece
    ),
  );
}

/** The same for a whole passage: every string inside it, however deep. */
export function noBreakDeep(node: ReactNode): ReactNode {
  return Children.map(node, (child) => {
    if (typeof child === "string") return noBreak(child);
    if (!isValidElement(child)) return child;
    const el = child as ReactElement<{ children?: ReactNode }>;
    const inner = el.props.children;
    if (inner === undefined || typeof inner === "function") return el;
    return cloneElement(el, undefined, noBreakDeep(inner));
  });
}
