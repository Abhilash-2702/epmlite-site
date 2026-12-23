import "@/styles/pages/industry.css";
import { Fragment, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Head } from "../blocks";
import { noBreak } from "../no-break";
import { usePlayOnce } from "../play-once";
import type { Plan } from "./plans";

// The blocks of the industry pages (/for/...). A sentence that is set apart into
// rows or a request stays one sentence in the HTML: its words in order, with
// their spaces. Punctuation that a drawing replaces on screen is kept in <Said>.

type CssVars = CSSProperties & Record<`--${string}`, string | number>;

/** Heard and indexed, not drawn: a bracket or comma whose place a drawing takes. */
const Said = ({ children }: { children: string }) => (
  <span className="pg-ind-said">{children}</span>
);

/* ---------- what you will track ---------- */

/** `note` is what narrows the metric down: small, on the same line. `rest` follows it. */
export type Metric = { plot: ReactNode; main: ReactNode; note?: string; rest?: string };

/** The kit's Duo with a narrower head: the plots stand where it would leave a hole. */
export function Metrics({ title, items }: { title: string; items: Metric[] }) {
  return (
    <div className="pg-duo pg-ind-track">
      <Head title={title} />
      <ul className="pg-ind-metrics" role="list">
        {items.map((m, i) => (
          <li key={i}>
            {m.plot}
            <span>
              {m.main}
              {m.note ? (
                <>
                  {" "}
                  <small>{noBreak(m.note)}</small>
                </>
              ) : null}
              {m.rest ? (
                <>
                  {" "}
                  <Keep>{m.rest}</Keep>
                </>
              ) : null}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- why it fits ---------- */

/** One frame, four reasons. Each is drawn as the kind of thing it is. */
export const Reasons = ({ children }: { children: ReactNode }) => (
  <ul className="pg-ind-fit" role="list">
    {children}
  </ul>
);

/** Seconds from one knob to the next, and how long each of them takes. */
const NEXT = 0.45;
const PUSH = 1;
const ease = (t: number) => {
  const p = Math.min(Math.max(t, 0), 1);
  return p * p * (3 - 2 * p);
};

/**
 * "Drivers (A, B, C): ..." Each name with a slider that works, and the plan it
 * drives. `at` is where the knob rests when the page opens: the page gives no
 * values, so none is printed.
 */
export function Drivers({
  title,
  drivers,
  plan: ThePlan,
  text,
}: {
  title: string;
  drivers: [name: string, at: number][];
  plan: Plan;
  text: string;
}) {
  const [rest] = useState(() => drivers.map(([, at]) => at));
  const [at, setAt] = useState(rest);
  const [ref, play] = usePlayOnce<HTMLSpanElement>();
  const touched = useRef(false);
  const before = useRef(rest);

  // Once, when it comes into view: one knob after the other is pushed from the start
  // to its place, and the plan answers to each. A touch ends it.
  useEffect(() => {
    if (play === "wait") setAt(rest.map(() => 0));
    if (play !== "run") return;
    let start = 0;
    const step = (now: number) => {
      if (touched.current) return;
      start ||= now;
      const s = (now - start) / 1000;
      setAt(rest.map((r, i) => r * ease((s - i * NEXT) / PUSH)));
      if (s < NEXT * (rest.length - 1) + PUSH) frame = requestAnimationFrame(step);
    };
    let frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [play, rest]);

  /** Where the knobs stand. While they are still being pushed: where they are going. */
  const standing = () => (touched.current ? at : rest);
  const move = (k: number, to: number) => {
    const from = standing();
    touched.current = true;
    setAt(from.map((v, i) => (i === k ? to : v)));
  };

  return (
    <li>
      <span className="pg-ind-k">
        {title}
        <Said>{" ("}</Said>
      </span>
      <span className="pg-ind-live" ref={ref}>
        <span className="pg-ind-drivers">
          {drivers.map(([name], i) => {
            const vars: CssVars = { "--at": at[i] };
            return (
              <span key={name} style={vars}>
                <span>
                  {name}
                  <Said>{i < drivers.length - 1 ? ", " : "): "}</Said>
                </span>
                <input
                  className="pg-ind-slide"
                  type="range"
                  min={0}
                  max={100}
                  step="any"
                  value={at[i]}
                  aria-label={name}
                  aria-valuetext={String(Math.round(at[i]))}
                  onChange={(e) => move(i, Number(e.target.value))}
                  onPointerDown={() => {
                    before.current = standing();
                  }}
                  // The finger was only on its way down the page. Chrome has put the
                  // knob under it by then: put it back.
                  onPointerCancel={() => {
                    if (touched.current) setAt(before.current);
                  }}
                  data-words-skip
                />
              </span>
            );
          })}
        </span>
        <span
          className="pg-ind-plan"
          data-moved={at.some((v, i) => v !== rest[i]) || undefined}
          aria-hidden="true"
          data-words-skip
        >
          <ThePlan at={at} rest={rest} />
        </span>
      </span>
      <span className="pg-ind-t pg-ind-t-big">{noBreak(text)}</span>
    </li>
  );
}

/** Something you type, in its own quotation marks, and a drawing of what comes back. */
export const Request = ({
  title,
  quote,
  said,
  drawing,
  text,
}: {
  title: string;
  quote: string;
  /** Punctuation between the quote and the rest of the sentence. */
  said?: string;
  drawing: ReactNode;
  text: string;
}) => (
  <li>
    <span className="pg-ind-k">{noBreak(title)}</span>{" "}
    <span className="pg-ind-ask">
      {noBreak(quote)}
      {said ? <Said>{said}</Said> : null}
    </span>{" "}
    {drawing}
    <span className="pg-ind-t">{noBreak(text)}</span>
  </li>
);

/** A × B × C, one factor to a line. */
export function Factors({
  title,
  factors,
  text,
}: {
  title: string;
  /** How long the bar was before this one, and how long it is with it. In percent. */
  factors: [name: string, before: number, after: number][];
  text: string;
}) {
  const [ref, play] = usePlayOnce<HTMLSpanElement>();
  return (
    <li>
      <span className="pg-ind-k">{noBreak(title)}</span>{" "}
      <span className="pg-ind-factors" ref={ref} data-play={play}>
        {factors.map(([name, before, after], i) => {
          const vars: CssVars = {
            "--i": i,
            width: `${after}%`,
            "--before": `${(100 * before) / after}%`,
          };
          return (
            <Fragment key={name}>
              <span>
                {i ? <b>{"× "}</b> : null}
                {name}
              </span>{" "}
              <span aria-hidden="true">
                <i style={vars} />
              </span>
            </Fragment>
          );
        })}
      </span>
      <span className="pg-ind-t">{text}</span>
    </li>
  );
}

/** A drawing, and the sentence it shows. */
export const Drawn = ({ drawing, text }: { drawing: ReactNode; text: string }) => (
  <li>
    {drawing}
    <span className="pg-ind-t">{noBreak(text)}</span>
  </li>
);

/* ---------- the example ---------- */

/** A figure inside the scenario's sentence. */
export const Num = ({ children }: { children: ReactNode }) => (
  <span className="pg-ind-num">{children}</span>
);
/** Words that move to the next line together. */
export const Keep = ({ children }: { children: ReactNode }) => (
  <span className="pg-nb">{children}</span>
);

/** One sentence at full size, its scale, and the plain note that it is a composite. */
export const Scenario = ({
  label,
  scale,
  note,
  children,
}: {
  label: string;
  scale: ReactNode;
  note: ReactNode;
  children: ReactNode;
}) => (
  <>
    <div className="pg-head">
      <p className="hp-eyebrow">{label}</p>
      <p className="pg-ind-scenario">{children}</p>
    </div>
    {scale}
    <p className="pg-note">{note}</p>
  </>
);
