import "@/styles/pages/landing.css";
import { Fragment, type CSSProperties, type ReactNode } from "react";
import { Linkified } from "@/components/linkified";
import { usePlayOnce } from "../play-once";

// The small parts all seven search landing pages share (/financial-close-software,
// /agentic-fpa-platform, /finance-automation-software, /ai-forecasting-software,
// /ai-agents-for-finance, /cfo-ai-tools, /continuous-finance).
//
// These pages explain in long paragraphs. The parts here give a paragraph a shape
// without changing it: its first sentence large, the rest beside or under it. The
// paragraph stays ONE <p>, its words stay in order.

// A number stays on the line of its unit, and a week on the line of its number.
const UNIT =
  /(\d[\d.,]*(?:[–-]\d+)?\+?%?) (?=(?:forecast|days?|hours?|minutes?|min|months|engineers|algorithms|tools|typed|EPM|modules|systems|data)\b)/g;
const KEEP = /\b(IAS|Step|Week|Fifteen|MAPE|under|above) (?=\d)|\b(to) (?=1\b)/g;

const NBSP = "\u00a0";

/** Running text: page addresses become links, numbers stay with their unit. */
export function T({ children }: { children: string }) {
  return <Linkified text={children.replace(UNIT, `$1${NBSP}`).replace(KEEP, `$1$2${NBSP}`)} />;
}

const node = (c: ReactNode) => (typeof c === "string" ? <T>{c}</T> : c);

/** A sentence that carries the block it opens: as large as a small headline. `ip-state` */
export function State({ children, as: Tag = "p" }: { children: ReactNode; as?: "p" | "span" }) {
  return <Tag className="pg-ln-state">{node(children)}</Tag>;
}

/** The opening words of a paragraph, larger than the rest of it. `ip-lead` */
export function Lead({ children }: { children: ReactNode }) {
  return <span className="pg-ln-lead">{node(children)}</span>;
}

/** What it used to be, or what it is not: the same words, stepped back. `ip-was` */
export function Was({ children }: { children: ReactNode }) {
  return <span className="pg-ln-was">{node(children)}</span>;
}

/** The text under a small headline inside a block. `ip-t` */
export function Text({ children }: { children: ReactNode }) {
  return <p className="pg-ln-t">{node(children)}</p>;
}

/** The small line above or under a headline: "Week 1", "Draft-before-commit". `ip-meta` */
export function Meta({ children }: { children: ReactNode }) {
  return <p className="pg-ln-meta">{node(children)}</p>;
}

/** A paragraph in two parts: its opening words and the rest. */
export type Said = { lead: ReactNode; rest: ReactNode };

/** Statement on the left, the rest of the same paragraph on the right. `ip-rows` */
export function SaidRows({ items }: { items: Said[] }) {
  return (
    <div className="pg-ln-rows">
      {items.map((it, i) => (
        <p key={i}>
          <Lead>{it.lead}</Lead> <span className="pg-ln-rest">{node(it.rest)}</span>
        </p>
      ))}
    </div>
  );
}

/** Two columns of prose, each paragraph opening with its first sentence large. `ip-cols` */
export function Cols({ items, ruled = false }: { items: Said[]; ruled?: boolean }) {
  return (
    <div className={`pg-ln-cols${ruled ? " pg-ln-ruled" : ""}`}>
      {items.map((it, i) => (
        <p key={i}>
          <Lead>{it.lead}</Lead> {node(it.rest)}
        </p>
      ))}
    </div>
  );
}

/** Equals in one shared frame, two by two, hairlines inside. Children are <article>s. `ip-frame ip-2x2` */
export function Panels({ children }: { children: ReactNode }) {
  return <div className="pg-ln-frame">{children}</div>;
}

/**
 * From what, to what. As a drawing (default) it repeats words of the text beside it, so
 * screen readers and the wording check pass over it. With `text` it IS the text
 * ("40 hours → 90 min") and the arrow is part of it. `ip-pair`
 */
export function Pair({ from, to, text = false }: { from: string; to: string; text?: boolean }) {
  if (text) {
    return (
      <p className="pg-ln-pair pg-ln-pair-row">
        <span className="pg-ln-from">
          <T>{from}</T>
        </span>{" "}
        <span className="pg-ln-ar">→</span>{" "}
        <span className="pg-ln-to">
          <T>{to}</T>
        </span>
      </p>
    );
  }
  return (
    <div className="pg-ln-pair" aria-hidden="true" data-words-skip>
      <span className="pg-ln-from">{from}</span>
      <span className="pg-ln-to">{to}</span>
    </div>
  );
}

export type ChainStep = {
  text: ReactNode;
  /** A person decides here: an open ring instead of a dot. */
  person?: boolean;
  /** Only a draft until the next step: the line to it is dotted. */
  draft?: boolean;
};

/**
 * One sentence, or a few, as steps on a line: side by side when there is room, one under the
 * other when there is not. It stands inside a <p> and leaves the sentence whole. The line runs
 * from step to step once, when it comes into view; the words are always there.
 */
export function Chain({ steps, className = "" }: { steps: ChainStep[]; className?: string }) {
  const [ref, play] = usePlayOnce<HTMLSpanElement>();
  return (
    <span ref={ref} className={`pg-ln-chain${className ? ` ${className}` : ""}`} data-play={play}>
      {steps.map((s, i) => (
        <Fragment key={i}>
          {i ? " " : null}
          <span
            className={`pg-ln-step${s.person ? " pg-ln-person" : ""}${s.draft ? " pg-ln-draft" : ""}`}
            style={{ "--i": i } as CSSProperties}
          >
            {node(s.text)}
          </span>
        </Fragment>
      ))}
    </span>
  );
}
