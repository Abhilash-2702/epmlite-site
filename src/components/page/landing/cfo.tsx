import type { CSSProperties, ReactNode } from "react";
import { Ruler } from "../blocks";
import { noBreak } from "../no-break";
import { usePlayOnce } from "../play-once";
import { Meta, State, T, Text } from "./parts";

// The blocks of /cfo-ai-tools.

/** Two mistakes and their price, set at the size of the damage. */
export function Lens({
  opening,
  small,
  large,
  so,
}: {
  opening: string;
  small: string;
  large: string;
  so: string;
}) {
  return (
    <div>
      <p>
        <State as="span">{opening}</State>{" "}
        <span className="pg-ln-cost">
          <span>{small}</span> <span>{large}</span>
        </span>{" "}
        <span className="pg-ln-body">{so}</span>
      </p>
    </div>
  );
}

/** Four questions on one sheet. The ticks are drawn one after the other when it comes into view. */
export function Checklist({ items }: { items: { title: string; meta: string; body: string }[] }) {
  const [ref, play] = usePlayOnce<HTMLDivElement>();
  return (
    <div ref={ref} className="pg-ln-sheet" data-play={play}>
      {items.map((it, i) => (
        <article key={it.title} style={{ "--i": i } as CSSProperties}>
          <svg viewBox="0 0 34 34" aria-hidden="true" focusable="false">
            <path d="M9.5 17.5l5.5 5.5 10-12" pathLength={1} />
          </svg>
          <div>
            <h3>{noBreak(it.title)}</h3>
            <Meta>{it.meta}</Meta>
          </div>
          <Text>{it.body}</Text>
        </article>
      ))}
    </div>
  );
}

export type Gain = {
  title: string;
  body: string;
  /** The short line above the title ... */
  meta?: string;
  /** ... or, where it is a change in time, the two values and the ruler they stand on. */
  change?: { from: string; to: string; of: number; on: number };
  drawing?: ReactNode;
};

/** What changes: a number on its ruler, or a drawing of what the text describes. */
export function Gains({ items }: { items: Gain[] }) {
  return (
    <div className="pg-ln-gains">
      {items.map((it) => (
        <article key={it.title}>
          {/* The heading comes first for a screen reader; the figure stands above it on the page. */}
          <div className="pg-ln-gain-title pg-ln-titled">
            <h3>{noBreak(it.title)}</h3>
            {it.meta ? <Meta>{it.meta}</Meta> : null}
          </div>
          <div className="pg-ln-gain-top">
            {it.drawing}
            {it.change ? (
              <>
                <p className="pg-ln-change">
                  <span className="pg-ln-from">
                    <T>{it.change.from}</T>
                  </span>{" "}
                  <span className="pg-ln-ar">→</span>{" "}
                  <span>
                    <T>{it.change.to}</T>
                  </span>
                </p>
                <Ruler of={it.change.of} on={it.change.on} />
              </>
            ) : null}
          </div>
          <Text>{it.body}</Text>
        </article>
      ))}
    </div>
  );
}
