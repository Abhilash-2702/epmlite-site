import { Dot, FigLabel, Figure, Line, Pulse, Ring } from "../figure";
import { range } from "./shapes";

// /roadmap: "Three horizons. No fake dates." A road seen from where we stand.
// The nearer the horizon, the firmer the line: solid, dashed, dotted. Each one
// carries as many marks as the page lists items: 3, 4 and 4.
const V = { x: 348, y: 26 };
const L0 = { x: 40, y: 420 };
const R0 = { x: 520, y: 420 };
const at = (p: { x: number; y: number }, y: number) =>
  V.x + ((p.x - V.x) * (y - V.y)) / (p.y - V.y);
const H = [
  { y: 322, n: 3, label: "Now" },
  { y: 204, n: 4, label: "Next" },
  { y: 118, n: 4, label: "Later" },
];
const mid = (y: number) => `${((at(L0, y) + at(R0, y)) / 2).toFixed(1)} ${y}`;
const LANE = [
  [416, 372],
  [306, 276],
  [254, 232],
  [188, 176],
  [162, 152],
  [140, 133],
];
const pt = (p: { x: number; y: number }, y: number) => `${at(p, y).toFixed(1)} ${y}`;

export function RoadmapFigure() {
  const near = `M${pt(L0, 322)}L${pt(L0, 386)}Q${at(L0, 408).toFixed(1)} 420 22 420H0`;
  return (
    <Figure
      w={520}
      h={420}
      labels={
        <>
          {H.map((h, k) => (
            <FigLabel
              key={h.label}
              x={at(L0, h.y) - 14}
              y={h.y - 9}
              align="end"
              tone={k === 0 ? "accent" : "muted"}
              i={8 + k * 6}
            >
              {h.label}
            </FigLabel>
          ))}
        </>
      }
    >
      {/* the two edges of the road, from here to the vanishing point */}
      <Line d={near} weight="strong" i={0} />
      <Line d={`M${pt(R0, 322)}L${pt(R0, 420)}`} weight="strong" i={0} />
      <Line
        d={`M${pt(L0, 204)}L${pt(L0, 322)}M${pt(R0, 204)}L${pt(R0, 322)}`}
        weight="strong"
        i={4}
      />
      <Line
        d={`M${pt(L0, 118)}L${pt(L0, 204)}M${pt(R0, 118)}L${pt(R0, 204)}`}
        weight="mid"
        dashed
        i={12}
      />
      <Line
        d={`M${pt(L0, 44)}L${pt(L0, 118)}M${pt(R0, 44)}L${pt(R0, 118)}`}
        weight="mid"
        dotted
        i={20}
      />
      {/* the lane marks, shorter the further away */}
      <Line d={LANE.map(([a, b]) => `M${mid(a)}L${mid(b)}`).join("")} weight="soft" i={3} />
      {/* the three horizons */}
      {H.map((h, k) => (
        <Line
          key={h.y}
          d={`M${pt(L0, h.y)}H${at(R0, h.y).toFixed(1)}`}
          weight={k === 0 ? "strong" : "mid"}
          dashed={k === 1}
          dotted={k === 2}
          i={6 + k * 6}
        />
      ))}
      {H.map((h, k) => {
        const a = at(L0, h.y);
        const w = at(R0, h.y) - a;
        return range(h.n).map((n) => {
          const x = a + (w * (n + 0.5)) / h.n;
          const i = 8 + k * 6 + n;
          return k === 0 ? (
            <Dot key={`${k}${n}`} x={x} y={h.y} r={6} i={i} />
          ) : (
            <Ring key={`${k}${n}`} x={x} y={h.y} r={k === 1 ? 4.6 : 3} weight="mid" i={i} />
          );
        });
      })}
      <Pulse
        d={`M${pt(L0, 44)}L${pt(L0, 386)}Q${at(L0, 408).toFixed(1)} 420 22 420H0`}
        dur={9}
        begin={1}
      />
      <Pulse
        d={`M${pt(L0, 44)}L${pt(L0, 386)}Q${at(L0, 408).toFixed(1)} 420 22 420H0`}
        dur={9}
        begin={5.5}
      />
    </Figure>
  );
}
