import "@/styles/pages/act.css";
import type { ReactNode } from "react";
import { Head } from "./blocks";
import { Cta, type CtaLink } from "./page";
import { noBreak } from "./no-break";

// Blocks of the pages where a visitor acts: /demo and /contact.

export type DrawnRow = { title: string; body: ReactNode; figure: ReactNode };

/** Statements in one frame, each with its own small drawing at the end of the row. */
export function DrawnRows({ items }: { items: DrawnRow[] }) {
  return (
    <ul className="pg-drawn" role="list">
      {items.map((it) => (
        <li key={it.title}>
          <h3>{noBreak(it.title)}</h3> <p>{noBreak(it.body)}</p>
          {it.figure}
        </li>
      ))}
    </ul>
  );
}

/** A band that ends the page: what happens next on the left, drawn on the right. */
export function Outro({
  title,
  highlight,
  lede,
  primaryCta,
  secondaryCta,
  figure,
}: {
  title: ReactNode;
  highlight?: ReactNode;
  lede?: ReactNode;
  primaryCta: CtaLink;
  secondaryCta?: CtaLink;
  figure: ReactNode;
}) {
  return (
    <div className="pg-outro">
      <div>
        <h2>
          {/* The space inside the string: see CtaStrip. */}
          {typeof title === "string" && highlight ? `${title} ` : title}
          {highlight ? <span className="hp-em">{highlight}</span> : null}
        </h2>
        {lede ? <p>{lede}</p> : null}
        <div className="hp-hero-cta">
          <Cta {...primaryCta} />
          {secondaryCta ? <Cta {...secondaryCta} variant="ghost" /> : null}
        </div>
      </div>
      {figure}
    </div>
  );
}

/**
 * Questions with the answers in sight. For a few answers of one or two sentences:
 * nobody should have to open a line to read six words. More, or longer: `Questions`.
 */
export function Answers({
  title,
  items,
}: {
  title: ReactNode;
  items: { question: string; answer: string }[];
}) {
  return (
    <div className="pg-duo">
      <Head title={title} />
      <dl className="pg-answers">
        {items.map((f) => (
          <div key={f.question}>
            <dt>{f.question}</dt> <dd>{f.answer}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
