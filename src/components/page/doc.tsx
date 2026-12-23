import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronUp } from "lucide-react";
import { noBreakDeep } from "./no-break";

export type DocEntry = { id: string; label: string };

/** Which section is being read: the last one whose top has passed the header. Unknown until the page runs. */
function useCurrentSection(ids: string[]) {
  const [current, setCurrent] = useState<string>();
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
 * The contents on a phone: a bar at the lower edge of the screen, in reach of the
 * thumb. It names the section being read and opens upwards to all of them. A plain
 * <details>, so it opens without JavaScript too.
 */
function ContentsBar({
  title,
  now,
  children,
}: {
  title: string;
  now: string;
  children: ReactNode;
}) {
  const box = useRef<HTMLDetailsElement>(null);
  const close = () => {
    if (box.current) box.current.open = false;
  };
  // A tap beside the open list closes it.
  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) close();
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, []);
  return (
    <details
      className="pg-toc-fold"
      ref={box}
      // Past the end of the text the bar rests higher up, and the list would open
      // behind the header: move the page until all of it shows. (scrollIntoView
      // miscounts inside something sticky.)
      onToggle={(e) => {
        const list = e.currentTarget.querySelector("nav");
        if (!e.currentTarget.open || !list) return;
        const clear = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
        const top = list.getBoundingClientRect().top;
        if (top < clear) window.scrollBy(0, top - clear);
      }}
      onClick={(e) => {
        if ((e.target as Element).closest("a")) close();
      }}
      onKeyDown={(e) => {
        if (e.key !== "Escape") return;
        close();
        box.current?.querySelector("summary")?.focus({ preventScroll: true });
      }}
    >
      <summary>
        {title}
        <b data-words-skip>{now}</b>
        <ChevronUp className="hp-ic" aria-hidden="true" />
      </summary>
      <nav aria-label={title}>{children}</nav>
    </details>
  );
}

/**
 * A page made to be read: contents on the left, sections on the right. The
 * contents mark the section on screen. On a phone they are a bar at the lower
 * edge of the screen, and a page of a few sections does without.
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
      {entries.map((e, i) => (
        <li key={e.id}>
          <a
            href={`#${e.id}`}
            aria-current={(current ? current === e.id : i === 0) ? "true" : undefined}
          >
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
      <div className="pg-doc-main">{children}</div>
      {entries.length > 5 ? (
        <ContentsBar
          title={title}
          now={(entries.find((e) => e.id === current) ?? entries[0]).label}
        >
          {list}
        </ContentsBar>
      ) : null}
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
