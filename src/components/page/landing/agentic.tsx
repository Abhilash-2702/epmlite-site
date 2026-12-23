import type { ReactNode } from "react";
import { noBreak } from "../no-break";
import { Chain, Lead, State, T, type ChainStep, type Said } from "./parts";

// The blocks of /agentic-fpa-platform.

/**
 * "AI for FP&A splits into two products": the first only describes, so it stays a
 * sentence; the second operates the system, so its sentence is drawn as the steps it takes.
 */
export function TwoProducts({
  intro,
  first,
  second,
  steps,
  verdict,
}: {
  intro: string;
  first: Said;
  second: ReactNode;
  steps: ChainStep[];
  verdict: string;
}) {
  return (
    <div>
      <State>{intro}</State>
      <div className="pg-ln-two">
        <p>
          <Lead>{first.lead}</Lead> {first.rest}
        </p>
        <p>
          <Lead>{second}</Lead> <Chain steps={steps} />
        </p>
      </div>
      <p>
        <Lead>{verdict}</Lead>
      </p>
    </div>
  );
}

// Each group's stretch of the line in the hero: numbers that are read, a plan that steps
// up, many curves of which one is kept, a draft that goes on after a person's ring.
const DRAWN: Record<string, ReactNode> = {
  Read: (
    <>
      <path
        className="pg-ln-thin"
        d="M34 48V34M52 48V22M70 48V38M88 48V16M106 48V28M124 48V10M142 48V24"
      />
      <path d="M0 48H176" />
    </>
  ),
  Plan: <path d="M0 48H64C80 48 80 16 96 16H176" />,
  Forecast: (
    <>
      <path
        className="pg-ln-thin"
        d="M40 32C74 32 84 8 108 8S142 32 176 32M40 32C74 32 84 18 108 18S142 32 176 32M40 32C74 32 84 50 108 50S142 32 176 32"
      />
      <path d="M0 32H40C74 32 84 38 108 38S142 32 176 32" />
    </>
  ),
  Decide: (
    <>
      <path className="pg-ln-dots" d="M0 32H80" />
      <path d="M96 32H176" />
      <circle cx="88" cy="32" r="8" />
    </>
  ),
};

/** The four groups of tools, each as one word. */
export function ToolGroups({ items }: { items: { title: string; body: string }[] }) {
  return (
    <ul className="pg-ln-words" role="list">
      {items.map((it) => (
        <li key={it.title}>
          <h3>{it.title}</h3>
          <svg viewBox="0 0 176 58" aria-hidden="true" focusable="false">
            {DRAWN[it.title]}
          </svg>
          <p>
            <T>{it.body}</T>
          </p>
        </li>
      ))}
    </ul>
  );
}

/** The path of one change with the person in it, and the other controls under it. */
export function Gate({
  title,
  steps,
  others,
}: {
  title: string;
  steps: ChainStep[];
  others: { title: string; body: string }[];
}) {
  return (
    <div className="pg-ln-gate">
      <article>
        <h3>{noBreak(title)}</h3>
        <p>
          <Chain steps={steps} />
        </p>
      </article>
      <div>
        {others.map((o) => (
          <article key={o.title}>
            <h3>{noBreak(o.title)}</h3>
            <p>
              <T>{o.body}</T>
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
