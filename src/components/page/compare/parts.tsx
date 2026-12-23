import "@/styles/pages/compare.css";
import { Fragment, type CSSProperties, type ReactNode } from "react";
import { noBreak } from "../no-break";
import { usePlayOnce } from "../play-once";

// What the three comparison pages share: the table in which every row is taken by
// one side, the two readers at the ends of one line, and the strokes of the small
// drawings. All drawings repeat what the text beside them says, so they are hidden
// from screen readers and left out of the wording check.

type CssVars = CSSProperties & Record<`--${string}`, string | number>;

/** For drawings beside a text that already says it. */
export const ASIDE = { "aria-hidden": true, "data-words-skip": "" } as const;

/** Parts of one sentence: separate lines on screen, one sentence in the text. */
export const sentence = (parts: ReactNode[]) =>
  parts.map((part, i) => (
    <Fragment key={i}>
      {i ? " " : null}
      {part}
    </Fragment>
  ));

/* ---------- the table ---------- */

export type VerdictRow = {
  label: string;
  nashos: string;
  rival: string;
  winner: "nashos" | "rival" | "draw";
};

/** Where the line runs in its column, in percent: towards the side that leads. */
const AT = { nashos: 20, draw: 50, rival: 80 } as const;
const r1 = (n: number) => Math.round(n * 10) / 10;

/** One row's piece of the line. It runs 2 units past each inner edge, so that a row
 *  of a fractional height leaves no hole in it. */
function track(at: number[], i: number) {
  const c = at[i];
  const p = at[i - 1] ?? c;
  const n = at[i + 1] ?? c;
  const from = i ? `${r1((p + c) / 2 - 0.04 * (c - p))} -2L` : "";
  const to = i < at.length - 1 ? `L${r1((c + n) / 2 + 0.04 * (n - c))} 102` : "";
  return (
    `M${from}${(p + c) / 2} 0C${(p + 3 * c) / 4} 12.5 ${c} 25 ${c} 50` +
    `C${c} 75 ${(3 * c + n) / 4} 87.5 ${(c + n) / 2} 100${to}`
  );
}

/** Cell text in its parts ("Copy sheet," "change inputs," "hope"): in a narrow cell a
 *  line ends after a part before it ends inside one, and none starts with a dot. A bare
 *  "15 ·" stays with what it counts. */
const cell = (text: string) =>
  sentence(
    (text.match(/\S.{4,}?(?: ·|,|\/)(?= )|\S.*$/g) ?? []).map((part) => (
      <span className="pg-vs-part" key={part}>
        {noBreak(part)}
      </span>
    )),
  );

/** The leading value is <strong>: the fill is not the only thing that says so. */
function Value({ text, leads }: { text: string; leads: boolean }) {
  return (
    <td role="cell" className={`pg-vs-val${leads ? " pg-vs-win" : ""}`}>
      {leads ? <strong>{cell(text)}</strong> : <span>{cell(text)}</span>}
    </td>
  );
}

/**
 * NashOS against one rival. The side that leads gets the filled cell, whichever
 * side it is; an even row fills neither. One line runs down between the two and
 * leans to whoever leads. `labelledBy` is the id of the headline above.
 *
 * The roles are written out because phones lay the rows out as a grid, which
 * takes away a table's own ones. The line's column says in words who leads.
 */
export function VerdictTable({
  rival,
  rows,
  labelledBy,
}: {
  rival: string;
  rows: VerdictRow[];
  labelledBy: string;
}) {
  const [ref, play] = usePlayOnce<HTMLTableElement>();
  const at = rows.map((r) => AT[r.winner]);
  const leads = { nashos: "NashOS", rival, draw: `NashOS, ${rival}` };
  return (
    <table className="pg-vs" role="table" aria-labelledby={labelledBy} ref={ref} data-play={play}>
      <thead role="rowgroup">
        <tr role="row">
          <th role="columnheader" scope="col">
            Capability
          </th>
          <th role="columnheader" scope="col">
            NashOS
          </th>
          <th role="columnheader" scope="col" className="pg-vs-mid">
            <span className="pg-vs-sr" data-words-skip="">
              Side-by-side
            </span>
          </th>
          <th role="columnheader" scope="col">
            {rival}
          </th>
        </tr>
      </thead>
      <tbody role="rowgroup">
        {rows.map((r, i) => {
          const row: CssVars = { "--i": i, "--at": `${at[i]}%` };
          return (
            <tr key={r.label} role="row" data-lead={r.winner} style={row}>
              <th role="rowheader" scope="row">
                {r.label}
              </th>
              <Value text={r.nashos} leads={r.winner === "nashos"} />
              <td role="cell" className="pg-vs-mid">
                <span className="pg-vs-sr" data-words-skip="">
                  {leads[r.winner]}
                </span>
                <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                  <path d={track(at, i)} />
                </svg>
                {r.winner === "draw" ? null : <b />}
                <i />
              </td>
              <Value text={r.rival} leads={r.winner === "rival"} />
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

/* ---------- who it is for ---------- */

export type End = { title: string; parts: string[] };

/**
 * The page's line sends a branch to each of the two readers. Same ring, same size,
 * same colour: the page says plainly when the other tool is the right one.
 */
export function TwoEnds({ ends }: { ends: [End, End] }) {
  return (
    <div className="pg-ends">
      {ends.map((e) => (
        <div key={e.title}>
          <h3>{e.title}</h3>
          <p>
            {sentence(
              e.parts.map((part) => (
                <span className="pg-ends-part" key={part}>
                  {noBreak(part)}
                </span>
              )),
            )}
          </p>
        </div>
      ))}
    </div>
  );
}

/* ---------- strokes of the small drawings ---------- */

export function Drawing({ w, h, children }: { w: number; h: number; children: ReactNode }) {
  return (
    <svg className="pg-vd" viewBox={`0 0 ${w} ${h}`} focusable="false" {...ASIDE}>
      {children}
    </svg>
  );
}

export type Stroke =
  "line" | "heavy" | "soft" | "dash" | "grey-line" | "alarm" | "alarm-soft" | "alarm-dash";

export const P = ({ d, c = "line" }: { d: string; c?: Stroke }) => (
  <path d={d} className={`pg-vd-${c}`} />
);

export const Node = ({
  x,
  y,
  r = 3.5,
  open = false,
}: {
  x: number;
  y: number;
  r?: number;
  open?: boolean;
}) => <circle cx={x} cy={y} r={r} className={open ? "pg-vd-ring" : "pg-vd-fill"} />;

export const Bar = ({
  x,
  y,
  w,
  h,
  c = "fill",
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  c?: "fill" | "tint" | "grey" | "grey-tint" | "soft";
}) => <rect x={x} y={y} width={w} height={h} className={`pg-vd-${c}`} />;

export const Label = ({ x, y, children }: { x: number; y: number; children: string }) => (
  <text x={x} y={y} className="pg-vd-lab">
    {children}
  </text>
);

export const times = <V,>(n: number, make: (i: number) => V) =>
  Array.from({ length: n }, (_, i) => make(i));
