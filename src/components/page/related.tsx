import { Link, useLocation } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Band } from "@/components/home/band";
import { relatedPages } from "@/lib/pages";
import { noBreak } from "./no-break";

/**
 * "More like this": where a reader of this page is likely to go next, chosen in
 * lib/pages.ts. <Page> puts it above the footer; a page has nothing to do.
 * Blog posts bring their own list, with the posts' descriptions.
 */
export function Related() {
  const path = useLocation({ select: (l) => l.pathname.replace(/\/+$/, "") });
  const pages = path.startsWith("/blog/") ? [] : relatedPages(path);
  if (!pages.length) return null;
  return (
    <Band tone="navy" className="pg-rel">
      <nav aria-labelledby="more-like-this">
        <h2 id="more-like-this">More like this</h2>
        <ul role="list">
          {pages.map((p) => (
            <li key={p.to}>
              <Link to={p.to as string}>
                {/* The arrow stays with the last word, also when the title wraps. */}
                {noBreak(p.title.slice(0, p.title.lastIndexOf(" ") + 1))}
                <span>
                  {p.title.slice(p.title.lastIndexOf(" ") + 1)}
                  <ArrowRight className="hp-ic" aria-hidden="true" />
                </span>
              </Link>
              <p>{noBreak(p.blurb)}</p>
            </li>
          ))}
        </ul>
      </nav>
    </Band>
  );
}
