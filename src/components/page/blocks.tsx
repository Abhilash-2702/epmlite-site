import type { CSSProperties, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Linkified } from "@/components/linkified";
import { noBreak, noBreakDeep } from "./no-break";
import { Cta, type CtaLink } from "./page";

// The content blocks of the inner pages. Each one shows a structure the copy
// already has: a number on its scale, a statement with its explanation, a
// sequence along a line. Pick the block that matches what the text says, and do
// not use the same one twice in a row.

type CssVars = CSSProperties & Record<`--${string}`, string | number>;

/** A section head: optional eyebrow, headline, optional caption. */
export function Head({
  eyebrow,
  title,
  caption,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  caption?: ReactNode;
}) {
  return (
    <div className="pg-head">
      {eyebrow ? <span className="hp-eyebrow">{eyebrow}</span> : null}
      <h2>{noBreak(title)}</h2>
      {caption ? <p className="pg-cap">{noBreak(caption)}</p> : null}
    </div>
  );
}

/** Head on the left (it stays in view while the right side scrolls), content on the right. */
export function Duo({ head, children }: { head: ReactNode; children: ReactNode }) {
  return (
    <div className="pg-duo">
      {head}
      <div>{children}</div>
    </div>
  );
}

/** Running text at a comfortable measure. Children are <p>, <ul> and so on. */
export function Prose({ children }: { children: ReactNode }) {
  return <div className="pg-prose">{children}</div>;
}

/** Small print under a block. */
export function Note({ children }: { children: ReactNode }) {
  return <p className="pg-note">{children}</p>;
}

/** A number as a ruler with that many marks. */
export function Ruler({ of }: { of: number }) {
  return (
    <svg
      className="pg-ruler"
      viewBox={`0 0 ${of} 10`}
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path d={Array.from({ length: of }, (_, i) => `M${i + 0.5} 0V10`).join("")} />
    </svg>
  );
}

export type Tally = {
  num: string;
  label: ReactNode;
  /** A count stands under a ruler with that many marks ... */
  of?: number;
  /** ... a statement under a drawing of what it says, as high as the rulers beside it. */
  mark?: ReactNode;
};

/** Key figures and key statements side by side: 45 tools under 45 marks. */
export function Tallies({ items }: { items: Tally[] }) {
  const vars: CssVars = { "--cols": items.length };
  return (
    <div className="pg-tallies" style={vars}>
      {items.map((t) => (
        <div className="pg-tally" key={t.num + String(t.label)}>
          {t.of ? <Ruler of={t.of} /> : t.mark}
          <span className="pg-tally-num">{t.num}</span>
          <span className="pg-tally-lab">{noBreak(t.label)}</span>
        </div>
      ))}
    </div>
  );
}

export type Item = { title: ReactNode; body: ReactNode; Icon?: LucideIcon };

/** Statements: the headline on the left, what it means on the right. */
export function Rows({
  items,
  as: Heading = "h3",
}: {
  /** A body that is more than one paragraph brings its own <p> and <ul>. */
  items: Item[];
  /** h2 when the rows stand directly under the page's h1. */
  as?: "h2" | "h3";
}) {
  return (
    <div className="pg-rows">
      {items.map((it, i) => (
        <div className="pg-row" key={i}>
          <Heading>{noBreak(it.title)}</Heading>
          {typeof it.body === "string" ? (
            <p>{noBreak(it.body)}</p>
          ) : (
            <div>{noBreakDeep(it.body)}</div>
          )}
        </div>
      ))}
    </div>
  );
}

/** A group of equals in one shared frame. Never separate floating cards. */
export function Frame({ items, cols = 2 }: { items: Item[]; cols?: 2 | 3 | 4 }) {
  return (
    <div className={`pg-frame pg-frame-${cols}`}>
      {items.map((it, i) => (
        <article className="pg-cell" key={i}>
          {it.Icon ? <it.Icon className="hp-ic" aria-hidden="true" /> : null}
          <h3>{noBreak(it.title)}</h3>
          <p>{it.body}</p>
        </article>
      ))}
    </div>
  );
}

/** Things that happen one after another, as nodes on one line. */
export function Sequence({
  items,
  wide = true,
}: {
  items: { title?: ReactNode; body?: ReactNode }[];
  /** Side by side on wide screens. False keeps the line vertical. */
  wide?: boolean;
}) {
  const vars: CssVars = { "--cols": items.length };
  return (
    <ol className={`pg-seq${wide ? " pg-seq-wide" : ""}`} role="list" style={vars}>
      {items.map((it, i) => (
        <li key={i}>
          {it.title ? <h3>{noBreak(it.title)}</h3> : null}
          {it.body ? <p>{it.body}</p> : null}
        </li>
      ))}
    </ol>
  );
}

/**
 * Questions. Pass the same array the route gives to seo({ faq }): Google wants
 * the visible answers and the FAQPage schema to be the same text.
 */
export function Questions({
  eyebrow,
  title,
  items,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  items: { question: string; answer: string }[];
}) {
  return (
    <div className="pg-duo pg-faq">
      <Head eyebrow={eyebrow} title={title} />
      <div className="hp-faq-list">
        {items.map((f) => (
          <details key={f.question}>
            <summary>
              {/* One element, or every kept word becomes a column of its own. */}
              <span>{noBreak(f.question)}</span>
              <span aria-hidden="true">▾</span>
            </summary>
            <p>
              <Linkified text={f.answer} />
            </p>
          </details>
        ))}
      </div>
    </div>
  );
}

/**
 * The page's own call to action: the last thing inside the last band, clearly
 * lighter than the footer's closing block that follows it.
 */
export function CtaStrip({
  title,
  highlight,
  lede,
  primaryCta,
  secondaryCta,
}: {
  title: ReactNode;
  highlight?: ReactNode;
  lede?: ReactNode;
  primaryCta?: CtaLink;
  secondaryCta?: CtaLink;
}) {
  return (
    <div className="pg-strip">
      <div>
        <h2>
          {/* One string with the space inside: as a text of its own, Chrome leaves the
              space out of the name it gives to screen readers. */}
          {typeof title === "string" && highlight ? `${title} ` : title}
          {highlight ? <span className="hp-em">{highlight}</span> : null}
        </h2>
        {lede ? <p>{lede}</p> : null}
      </div>
      <div className="pg-strip-cta">
        {primaryCta ? <Cta {...primaryCta} /> : null}
        {secondaryCta ? <Cta {...secondaryCta} variant="ghost" /> : null}
      </div>
    </div>
  );
}
