import type { CSSProperties, ReactNode } from "react";

// Tables of the inner pages. Each stays a real table (rows, column heads, row
// heads), so it reads correctly to a search engine and a screen reader; on a
// phone it is laid out as blocks. Changing `display` drops a table's meaning in
// some browsers, so the roles are written out.

type CssVars = CSSProperties & Record<`--${string}`, string | number>;

export type CompareRow = {
  label: string;
  nashos: string;
  rival: string;
  winner: "nashos" | "rival" | "draw";
};

const LEAN = { nashos: 14, draw: 50, rival: 86 } as const;

/**
 * NashOS against one rival. The balance line between the two columns leans to
 * the side that is ahead on that row and runs down the middle on a draw, so the
 * verdict is visible before a word is read, including where the rival is level.
 */
export function Compare({ rival, rows }: { rival: string; rows: CompareRow[] }) {
  return (
    <table className="pg-cmp" role="table">
      <thead role="rowgroup">
        <tr role="row">
          <th scope="col" role="columnheader">
            Capability
          </th>
          <th scope="col" role="columnheader" className="pg-cmp-us">
            NashOS
          </th>
          <th scope="col" role="columnheader">
            {rival}
          </th>
        </tr>
      </thead>
      <tbody role="rowgroup">
        {rows.map((r, i) => {
          const x = LEAN[r.winner];
          const from = i ? (LEAN[rows[i - 1].winner] + x) / 2 : x;
          const to = i < rows.length - 1 ? (LEAN[rows[i + 1].winner] + x) / 2 : x;
          return (
            <tr key={r.label} role="row" data-winner={r.winner}>
              <th scope="row" role="rowheader">
                <span>{r.label}</span>
              </th>
              <td role="cell">{r.winner === "nashos" ? <strong>{r.nashos}</strong> : r.nashos}</td>
              <td role="cell">
                <span className="pg-lean" aria-hidden="true">
                  <svg viewBox="0 0 100 100" preserveAspectRatio="none" focusable="false">
                    <path d="M50 0V100" className="pg-lean-mid" />
                    <path d={`M${from} 0L${x} 50L${to} 100`} className="pg-lean-line" />
                  </svg>
                  <i style={{ left: `${x}%` }} />
                </span>
                {r.winner === "rival" ? <strong>{r.rival}</strong> : r.rival}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

export type ScaleRow = {
  name: string;
  /** Start and end on the scale; equal for a single value. */
  from: number;
  to: number;
  cells: ReactNode[];
  highlight?: boolean;
};

/**
 * A table whose first value is also drawn on a common scale: "5–7 days" is a
 * bar from 5 to 7 on a ruler of `max` days. `heads` are the column heads, the
 * first for the name, the second for the drawn value.
 */
export function ScaleTable({
  label,
  heads,
  rows,
  max,
}: {
  /** For screen readers: what the table compares. Use words that stand on the page. */
  label?: string;
  heads: string[];
  rows: ScaleRow[];
  max: number;
}) {
  return (
    <table
      className="pg-scale"
      role="table"
      aria-label={label}
      style={{ "--max": max } as CssVars}
    >
      <thead role="rowgroup">
        <tr role="row">
          {heads.map((h) => (
            <th scope="col" role="columnheader" key={h}>
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody role="rowgroup">
        {rows.map((r) => (
          <tr key={r.name} role="row" className={r.highlight ? "pg-scale-us" : undefined}>
            <th scope="row" role="rowheader">
              {r.name}
            </th>
            {r.cells.map((c, i) => (
              <td role="cell" key={i} data-label={heads[i + 1]}>
                {i === 0 ? (
                  <span
                    className="pg-bar"
                    aria-hidden="true"
                    style={{ "--from": r.from, "--to": r.to } as CssVars}
                  >
                    <i />
                  </span>
                ) : null}
                <span>{c}</span>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/**
 * Any other table. `heads` label the columns; the first cell of a row is its
 * heading. On a phone each row becomes a block, every value under its own label.
 */
export function DataTable({
  caption,
  heads,
  rows,
}: {
  /** For screen readers: what the table lists. */
  caption?: string;
  heads: ReactNode[];
  rows: { key: string; cells: ReactNode[] }[];
}) {
  return (
    <table className="pg-table" role="table">
      {caption ? <caption>{caption}</caption> : null}
      <thead role="rowgroup">
        <tr role="row">
          {heads.map((h, i) => (
            <th scope="col" role="columnheader" key={i}>
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody role="rowgroup">
        {rows.map((r) => (
          <tr role="row" key={r.key}>
            {r.cells.map((c, i) =>
              i === 0 ? (
                <th scope="row" role="rowheader" key={i}>
                  {c}
                </th>
              ) : (
                <td role="cell" key={i}>
                  <span className="pg-table-lab" aria-hidden="true">
                    {heads[i]}
                  </span>
                  {c}
                </td>
              ),
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
