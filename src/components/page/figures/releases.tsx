import "@/styles/pages/company.css";
import { Dot, FigLabel, Figure, Line, Pulse, Ring } from "../figure";

const DAY = 86_400_000;
const BASE = 296;
const STEP = 46;

export type Tag = "feature" | "improvement" | "fix";

/**
 * /changelog: every release on a line of days, to scale. Time runs to the right.
 * Over each day stands what shipped on it, in the order and with the marks of
 * the list under the hero: filled for a feature, open for an improvement,
 * terracotta for a fix. The long marks part the weeks. The line goes on
 * into the page behind the newest release, because the list starts with it.
 */
export function ReleasesFigure({
  entries,
}: {
  /** Newest first. `date` is an ISO day, `items` the kind of each thing shipped. */
  entries: { date: string; label: string; items: Tag[] }[];
}) {
  const releases = entries.map((e) => ({ ...e, t: Date.parse(e.date) })).reverse();
  const first = releases[0].t;
  const days = Math.max(1, Math.round((releases[releases.length - 1].t - first) / DAY));
  const day = 392 / days;
  const x = (t: number) => 36 + ((t - first) / DAY) * day;
  const out = `H444 Q476 ${BASE} 476 ${BASE + 32} Q476 360 444 360 H0`;
  const calendar = Array.from({ length: days + 1 }, (_, i) => first + i * DAY);
  return (
    <Figure
      labels={releases.map((r, k) => (
        <FigLabel
          key={r.date}
          x={x(r.t)}
          y={BASE - r.items.length * STEP - 37}
          align="middle"
          tone={k === releases.length - 1 ? "accent" : "muted"}
          i={6 + k * 2}
        >
          {r.label}
        </FigLabel>
      ))}
    >
      {calendar.map((t) => (
        <Line key={t} d={`M${x(t)} ${BASE} v7`} weight="soft" still />
      ))}
      {calendar
        .filter((t) => new Date(t).getUTCDay() === 1)
        .map((t) => (
          <Line key={t} d={`M${x(t) - day / 2} ${BASE - 13} v28`} weight="mid" still />
        ))}
      <Line d={`M${x(first) - day / 2} ${BASE} ${out}`} weight="strong" i={0} />
      {releases.map((r, k) => (
        <g key={r.date}>
          <Line d={`M${x(r.t)} ${BASE} v${-r.items.length * STEP}`} weight="soft" i={4 + k * 2} />
          {r.items.map((tag, j) => {
            const at = {
              x: x(r.t),
              y: BASE - (r.items.length - j) * STEP,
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
      <Pulse d={`M${x(first)} ${BASE} ${out}`} dur={11} begin={4} />
    </Figure>
  );
}
