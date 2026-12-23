import { Fragment, type ReactNode } from "react";

/**
 * Keeps every hyphenated compound ("multi-entity", "self-serve") on one line.
 * The characters stay the same, so search engines, copied text and the FAQ
 * schema see exactly the words in the source. The mark that follows a compound
 * goes into the span with it, so that no line can start with a comma.
 */
export function nb(text: string): ReactNode {
  return text.split(/(\w+(?:-\w+)+[.,:;?!)]*)/).map((t, i) =>
    i % 2 ? (
      <span key={i} className="ns-nb">
        {t}
      </span>
    ) : (
      <Fragment key={i}>{t}</Fragment>
    ),
  );
}
