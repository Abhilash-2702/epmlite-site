import "@/styles/pages/industry.css";
import { Fragment, type CSSProperties, type ReactNode } from "react";
import { Duo, Head } from "../blocks";
import { noBreak } from "../no-break";
import { usePlayOnce } from "../play-once";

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
export type Metric = { main: ReactNode; note?: string; rest?: string };

export function Metrics({ title, items }: { title: string; items: Metric[] }) {
  return (
    <Duo head={<Head title={title} />}>
      <ul className="pg-ind-metrics" role="list">
        {items.map((m, i) => (
          <li key={i}>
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
          </li>
        ))}
      </ul>
    </Duo>
  );
}

/* ---------- why it fits ---------- */

/** One frame, four reasons. Each is drawn as the kind of thing it is. */
export const Reasons = ({ children }: { children: ReactNode }) => (
  <ul className="pg-ind-fit" role="list">
    {children}
  </ul>
);

/**
 * "Drivers (A, B, C): ..." Each name with a slider. `at` is only where the knob
 * rests: the page gives no values, so none is printed.
 */
export function Drivers({
  title,
  drivers,
  text,
}: {
  title: string;
  drivers: [name: string, at: number][];
  text: string;
}) {
  const [ref, play] = usePlayOnce<HTMLSpanElement>();
  return (
    <li>
      <span className="pg-ind-k">
        {title}
        <Said>{" ("}</Said>
      </span>
      <span className="pg-ind-drivers" ref={ref} data-play={play}>
        {drivers.map(([name, at], i) => {
          const vars: CssVars = { "--at": at, "--i": i };
          return (
            <span key={name} style={vars}>
              <span>
                {name}
                <Said>{i < drivers.length - 1 ? ", " : "): "}</Said>
              </span>
              <i aria-hidden="true" />
            </span>
          );
        })}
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
export const Factors = ({
  title,
  factors,
  text,
}: {
  title: string;
  factors: string[];
  text: string;
}) => (
  <li>
    <span className="pg-ind-k">{noBreak(title)}</span>{" "}
    <span className="pg-ind-factors">
      {factors.map((f, i) => (
        <Fragment key={f}>
          <span>
            {i ? <b>{"× "}</b> : null}
            {f}
          </span>{" "}
        </Fragment>
      ))}
    </span>
    <span className="pg-ind-t">{text}</span>
  </li>
);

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
