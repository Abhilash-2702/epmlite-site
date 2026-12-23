import { useEffect, useState, type ReactNode } from "react";
import { noBreakDeep } from "./no-break";

export type DocEntry = { id: string; label: string };

/** Which section is being read: the last one whose top has passed the header. */
function useCurrentSection(ids: string[]) {
  const [current, setCurrent] = useState(ids[0]);
  const key = ids.join(" ");
  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const line = window.innerHeight * 0.3;
      const list = key.split(" ");
      let now = list[0];
      for (const id of list) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) now = id;
      }
      setCurrent(now);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [key]);
  return current;
}

/**
 * A page made to be read: contents on the left, sections on the right. The
 * contents list marks the section on screen. On a phone it folds into one line.
 * Children are <DocSection>s, plus anything that belongs in front of them.
 */
export function Doc({
  title = "On this page",
  entries,
  more,
  children,
}: {
  title?: string;
  entries: DocEntry[];
  /** Extra <li>s at the end of the contents, e.g. a link to a related page. */
  more?: ReactNode;
  children: ReactNode;
}) {
  const current = useCurrentSection(entries.map((e) => e.id));
  const list = (
    <ul role="list">
      {entries.map((e) => (
        <li key={e.id}>
          <a href={`#${e.id}`} aria-current={current === e.id ? "true" : undefined}>
            {e.label}
          </a>
        </li>
      ))}
      {more}
    </ul>
  );
  return (
    <div className="pg-doc">
      <nav className="pg-toc" aria-label={title}>
        <p>{title}</p>
        {list}
      </nav>
      <div className="pg-doc-main">
        <details className="pg-toc-fold">
          <summary>
            {title}
            <span aria-hidden="true">▾</span>
          </summary>
          <nav aria-label={title}>{list}</nav>
        </details>
        {children}
      </div>
    </div>
  );
}

export function DocSection({
  id,
  heading,
  children,
}: {
  id: string;
  heading: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className="pg-doc-sec">
      <h2>{heading}</h2>
      {noBreakDeep(children)}
    </section>
  );
}

/** A list of facts, each on its own line with a small node in front. */
export function Facts({ items }: { items: ReactNode[] }) {
  return (
    <ul className="pg-facts" role="list">
      {items.map((it, i) => (
        <li key={i}>{noBreakDeep(it)}</li>
      ))}
    </ul>
  );
}

/** A notice that must be read first (a draft, a scope, a limit). */
export function Notice({
  tone = "info",
  children,
}: {
  tone?: "info" | "alarm";
  children: ReactNode;
}) {
  return <div className={`pg-notice pg-notice-${tone}`}>{children}</div>;
}
