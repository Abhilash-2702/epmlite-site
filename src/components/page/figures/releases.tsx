import "@/styles/pages/company.css";
import { Dot, FigLabel, Figure, Line, Pulse } from "../figure";

const DAY = 86_400_000;

/**
 * /changelog: every release on a line of days, to scale, one dot for each thing
 * that shipped in it. The newest stands nearest to the exit, because the list
 * under the hero starts with it.
 */
export function ReleasesFigure({
  entries,
}: {
  /** Newest first. `date` is an ISO day, `items` how many things shipped. */
  entries: { date: string; items: number; label: string }[];
}) {
  const time = entries.map((e) => Date.parse(e.date));
  const [newest, oldest] = [time[0], time[time.length - 1]];
  const days = Math.max(1, Math.round((newest - oldest) / DAY));
  const x = (t: number) => 92 + ((newest - t) / (newest - oldest || 1)) * 372;
  const base = 296;
  const out = `H64 Q34 ${base} 34 ${base + 32} Q34 360 0 360`;
  return (
    <Figure
      labels={
        <>
          <FigLabel x={x(newest)} y={base + 18} align="middle" tone="accent" i={6}>
            {entries[0].label}
          </FigLabel>
          <FigLabel x={x(oldest) + 12} y={base + 18} align="end" i={22}>
            {entries[entries.length - 1].label}
          </FigLabel>
        </>
      }
    >
      {Array.from({ length: days + 1 }, (_, i) => (
        <Line key={i} d={`M${x(newest - i * DAY)} ${base} v7`} weight="soft" still />
      ))}
      <Line d={`M480 ${base} ${out}`} weight="strong" i={0} />
      {entries.map((e, k) => (
        <g key={e.date}>
          <Line d={`M${x(time[k])} ${base} v${-e.items * 42}`} weight="soft" i={4 + k * 2} />
          {Array.from({ length: e.items }, (_, j) => (
            <Dot
              key={j}
              x={x(time[k])}
              y={base - (j + 1) * 42}
              r={3.4}
              weight={k === 0 ? "strong" : "mid"}
              i={6 + k * 2 + j}
            />
          ))}
        </g>
      ))}
      <Pulse d={`M480 ${base} ${out}`} dur={11} begin={4} />
    </Figure>
  );
}
