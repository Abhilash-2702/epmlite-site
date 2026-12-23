import "@/styles/pages/automation.css";
import type { ReactNode } from "react";
import { Lead, Meta, Pair, State, T, Text, Was } from "../landing/parts";

// The parts of /finance-automation-software. The page says one thing in three
// ways: automation can sit on the screen or on the data. So the two layers lie on
// each other, the first jobs hang on one line in their order, and RPA and the
// agent answer the same four questions side by side.

/** One paragraph: what it is, the question, and the two layers as two strata. */
export function Strata({
  state,
  question,
  layers,
}: {
  state: string;
  question: string;
  layers: [screen: Layer, data: Layer];
}) {
  return (
    <div className="pg-fa-layers">
      <State>{state}</State>
      <p className="pg-fa-question">
        <Lead>{question}</Lead>
      </p>
      <div className="pg-fa-strata">
        {layers.map((l) => (
          <p key={l.lead}>
            <Lead>{l.lead}</Lead>{" "}
            <span>
              <T>{l.rest}</T>
            </span>
          </p>
        ))}
      </div>
    </div>
  );
}
export type Layer = { lead: string; rest: string };

/** The jobs of a close, one after another in one paragraph; `what` opens each sentence. */
export function Jobs({ state, items }: { state: string; items: { what: string; how: string }[] }) {
  return (
    <p className="pg-fa-jobs">
      <State as="span">{state}</State>{" "}
      <span className="pg-fa-joblist">
        {items.map((j) => (
          <span key={j.what}>
            <strong>
              <T>{j.what}</T>
            </strong>{" "}
            <T>{`${j.how} `}</T>
          </span>
        ))}
      </span>
    </p>
  );
}

export type FirstJob = {
  title: string;
  /** Where the job stands, or `from` what `to` what it goes. */
  meta?: string;
  from?: string;
  to?: string;
  body: string;
  /** What is announced, not shipped: it hangs on an open node of its own. */
  planned?: string;
};

/** What to automate first, second, third. The first two go together: one thick line joins them. */
export function PaybackLine({ items }: { items: FirstJob[] }) {
  return (
    <ol className="pg-fa-seq" role="list">
      {items.map((it) => (
        <li key={it.title}>
          <h3>{it.title}</h3>
          {it.meta ? <Meta>{it.meta}</Meta> : null}
          {it.from && it.to ? <Pair text from={it.from} to={it.to} /> : null}
          <p className="pg-ln-t">
            <T>{it.body}</T>
            {it.planned ? (
              <>
                {" "}
                <span className="pg-fa-planned">
                  <T>{it.planned}</T>
                </span>
              </>
            ) : null}
          </p>
        </li>
      ))}
    </ol>
  );
}

export type VersusRow = {
  title: string;
  /** The half of the headline that names the old way. */
  not?: string;
  meta: string;
  /** What RPA does; without it the row is only about the agent. */
  old?: string;
  agent: string;
};

/** Two ways of working under the same four headings. Each text stays one paragraph. */
export function Versus({
  heads,
  rows,
}: {
  heads: [old: string, agent: string];
  rows: VersusRow[];
}) {
  return (
    <div className="pg-fa-vs">
      <div className="pg-fa-vs-head" aria-hidden="true" data-words-skip>
        <span />
        <span>{heads[0]}</span>
        <span>{heads[1]}</span>
      </div>
      {rows.map((r) => (
        <article key={r.title}>
          <div className="pg-fa-vs-what">
            <h3>
              {r.not ? `${r.title} ` : r.title}
              {r.not ? <Was>{r.not}</Was> : null}
            </h3>
            <Meta>{r.meta}</Meta>
          </div>
          {r.old ? (
            <p>
              <Side label={heads[0]}>{`${r.old} `}</Side>
              <Side label={heads[1]}>{r.agent}</Side>
            </p>
          ) : (
            <Text>{r.agent}</Text>
          )}
        </article>
      ))}
    </div>
  );
}

function Side({ label, children }: { label: string; children: string }): ReactNode {
  return (
    <span className="pg-fa-side" data-label={label}>
      <T>{children}</T>
    </span>
  );
}
