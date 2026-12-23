import { Dot, FigLabel, Figure, Line, Pulse, Ring } from "../figure";
import { range, ticksX } from "./shapes";

// /changelog: "Everything shipped". Ten days, seven releases, one mark for each
// thing that shipped. Newest first, as in the list below. The marks are the
// list's own: a full node is a feature, an open one an improvement, a
// terracotta one a fix. Keep this in step with ENTRIES in routes/changelog.tsx.
const X0 = 118;
const DAY = 41.5;
const Y = 336;
const UP = 54;
type Mark = "f" | "i" | "x";
const DAYS: { day: number; marks: Mark[] }[] = [
  { day: 0, marks: ["f", "f", "i"] }, // 2026-05-06 v0.7
  { day: 1, marks: ["f", "f", "f", "i"] }, // 2026-05-05 v0.6
  { day: 3, marks: ["x", "f", "f"] }, // 2026-05-03 v0.5
  { day: 6, marks: ["f", "f", "f", "f", "f"] }, // 2026-04-30 v0.4
  { day: 7, marks: ["f", "f", "i"] }, // 2026-04-29 v0.3
  { day: 8, marks: ["f", "f"] }, // 2026-04-28 v0.2
  { day: 9, marks: ["f"] }, // 2026-04-27 v0.1
];

export function ChangelogFigure() {
  const axis = `M500 ${Y}H114Q84 ${Y} 84 ${Y + 30}V390Q84 420 54 420H0`;
  return (
    <Figure
      w={520}
      h={420}
      labels={
        <>
          <FigLabel x={X0} y={Y + 18} i={6}>
            2026-05-06
          </FigLabel>
          <FigLabel x={X0 + 9 * DAY + 6} y={Y + 18} align="end" i={24}>
            2026-04-27
          </FigLabel>
        </>
      }
    >
      <Line d={ticksX(range(10, X0, DAY), Y, Y + 8)} weight="soft" i={1} />
      <Line d={axis} weight="strong" i={0} />
      {DAYS.map((d, k) => {
        const x = X0 + d.day * DAY;
        return (
          <g key={d.day}>
            <Line d={`M${x} ${Y}V${Y - d.marks.length * UP}`} weight="mid" i={4 + k * 2} />
            {d.marks.map((m, n) => {
              const y = Y - (n + 1) * UP;
              const i = 7 + k * 2 + n;
              return m === "i" ? (
                <Ring key={n} x={x} y={y} r={5} i={i} />
              ) : (
                <Dot key={n} x={x} y={y} r={5} weight={m === "x" ? "alarm" : "strong"} i={i} />
              );
            })}
          </g>
        );
      })}
      <Pulse d={axis} dur={8} begin={1} />
      <Pulse
        d={`M${X0 + 6 * DAY} ${Y - 5 * UP}V${Y}H114Q84 ${Y} 84 ${Y + 30}V390Q84 420 54 420H0`}
        dur={8}
        begin={5}
      />
    </Figure>
  );
}
