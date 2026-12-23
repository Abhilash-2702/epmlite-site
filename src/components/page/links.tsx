import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export type LinkRow = {
  /** A route, with `params` for a dynamic one. */
  to?: string;
  params?: Record<string, string>;
  /** Or any other address (a file, mailto:, another site). */
  href?: string;
  title: ReactNode;
  body?: ReactNode;
  /** Dates, reading time, author: set small, in front of the title. */
  meta?: ReactNode;
  /** The small drawing that belongs to this place: beside the text, on a phone beside `meta`. */
  art?: ReactNode;
  /** The words at the end of the row, e.g. "Read post". */
  go?: ReactNode;
};

/**
 * A list of places to go. The whole row is clickable, but the link itself is
 * the title, so a screen reader announces the title and not the paragraph.
 */
export function LinkRows({
  items,
  as: Heading = "h3",
  nodes = false,
}: {
  items: LinkRow[];
  /** h2 when the list stands directly under the page's h1. */
  as?: "h2" | "h3";
  /** Each row hangs on the page's line, with a node and a tick at its `meta`. */
  nodes?: boolean;
}) {
  return (
    <ul className={`pg-links${nodes ? " pg-links-nodes" : ""}`} role="list">
      {items.map((it, i) => (
        <li
          key={i}
          className={`pg-lr${it.meta ? " pg-lr-3" : ""}${it.art ? " pg-lr-art" : ""}${it.go ? "" : " pg-lr-bare"}`}
        >
          {it.meta ? <div className="pg-lr-meta">{it.meta}</div> : null}
          <div className="pg-lr-main">
            <Heading>
              {it.href ? (
                <a href={it.href}>{it.title}</a>
              ) : (
                <Link to={it.to as string} params={it.params as never}>
                  {it.title}
                </Link>
              )}
            </Heading>
            {it.body ? <p>{it.body}</p> : null}
          </div>
          {it.art ? <div className="pg-mini">{it.art}</div> : null}
          <span className="pg-lr-go" aria-hidden="true">
            {it.go}
            <ArrowRight className="ns-ic" />
          </span>
        </li>
      ))}
    </ul>
  );
}
