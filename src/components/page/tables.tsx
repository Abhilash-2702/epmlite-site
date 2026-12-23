import type { CSSProperties, ReactNode } from "react";
import { noBreakDeep } from "./no-break";

// Tables of the inner pages. Each stays a real table (rows, column heads, row
// heads), so it reads correctly to a search engine and a screen reader; on a
// phone it is laid out as blocks. Changing `display` drops a table's meaning in
// some browsers, so the roles are written out.

type CssVars = CSSProperties & Record<`--${string}`, string | number>;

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
    <table className="pg-scale" role="table" aria-label={label} style={{ "--max": max } as CssVars}>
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
  widths,
  rows,
}: {
  /** For screen readers: what the table lists. */
  caption?: string;
  heads: ReactNode[];
  /** The columns' shares of a wide screen, in percent. Without them the browser decides. */
  widths?: number[];
  rows: { key: string; cells: ReactNode[] }[];
}) {
  return (
    <table className="pg-table" role="table">
      {caption ? <caption>{caption}</caption> : null}
      {widths ? (
        <colgroup>
          {widths.map((w, i) => (
            <col key={i} style={{ width: `${w}%` }} />
          ))}
        </colgroup>
      ) : null}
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
                  {noBreakDeep(c)}
                </td>
              ),
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
