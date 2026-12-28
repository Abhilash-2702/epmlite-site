import "@/styles/pages/company.css";
import { Dot, FigLabel, Figure, Line, Pulse, Ring } from "../figure";

const DAY = 86_400_000;
const BASE = 296;
const STEP = 46; // from mark to mark; less where a month has more than five

export type Tag = "feature" | "improvement" | "fix";

const MONTH = new Intl.DateTimeFormat("en", { month: "short", timeZone: "UTC" });

/**
 * /changelog: the newest months on one line, to scale. Time runs to the right.
 * Over each month stands what shipped in it, in the order and with the marks of
 * the list under the hero: filled for a feature, open for an improvement,
 * terracotta for a fix. The long marks part the months, the short ones the weeks.
 * The line goes on into the page behind the newest month, because the list starts
 * with it.
 */
export function ReleasesFigure({
  entries,
}: {
  /** Newest first, one for each month. `date` is an ISO day or month, `items` the kind of each thing shipped. */
  entries: { date: string; items: Tag[] }[];
}) {
  const months = entries
    .map((e) => {
      const d = new Date(e.date);
      const from = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1);
      const to = Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 1);
      return { ...e, from, to, t: (from + to) / 2 };
    })
    .reverse();
  const first = months[0];
  const last = months[months.length - 1];
  const day = 392 / Math.max(1, (last.t - first.t) / DAY);
  const step = Math.min(STEP, (5 * STEP) / Math.max(...months.map((m) => m.items.length)));
  const x = (t: number) => Math.round((36 + ((t - first.t) / DAY) * day) * 10) / 10;
  const out = `H444 Q476 ${BASE} 476 ${BASE + 32} Q476 360 444 360 H0`;
  const mondays = Array.from(
    { length: Math.round((last.to - first.from) / DAY) },
    (_, i) => first.from + i * DAY,
  ).filter((t) => new Date(t).getUTCDay() === 1 && x(t) <= 444);
  return (
    <Figure
      labels={months.map((r, k) => (
        <FigLabel
          key={r.date}
          x={x(r.t)}
          y={BASE - r.items.length * step - 37}
          align="middle"
          tone={r === last ? "accent" : "muted"}
          i={6 + k * 2}
        >
          {MONTH.format(r.t)}
        </FigLabel>
      ))}
    >
      {mondays.map((t) => (
        <Line key={t} d={`M${x(t)} ${BASE} v7`} weight="soft" still />
      ))}
      {months.slice(1).map((r) => (
        <Line key={r.date} d={`M${x(r.from)} ${BASE - 13} v28`} weight="mid" still />
      ))}
      <Line d={`M${x(first.from)} ${BASE} ${out}`} weight="strong" i={0} />
      {months.map((r, k) => (
        <g key={r.date}>
          <Line d={`M${x(r.t)} ${BASE} v${-r.items.length * step}`} weight="soft" i={4 + k * 2} />
          {r.items.map((tag, j) => {
            const at = {
              x: x(r.t),
              y: BASE - (r.items.length - j) * step,
              i: 6 + k * 2 + r.items.length - j,
            };
            return tag === "improvement" ? (
              <Ring key={j} {...at} r={5} />
            ) : (
              <Dot key={j} {...at} r={5.5} weight={tag === "fix" ? "alarm" : "strong"} />
            );
          })}
        </g>
      ))}
      <Pulse d={`M${x(first.t)} ${BASE} ${out}`} dur={11} begin={4} />
    </Figure>
  );
}
