import "@/styles/pages/company.css";
import { Dot, FigLabel, Figure, Line, Pulse } from "../figure";

// /roadmap: every planned item is a line that comes in from the right. It is
// dotted while it is directional, dashed once it is next, solid once it is being
// built, and only then does it reach the line everything else hangs on.
// The curves run from (480, y) to (40, 360), cut where they cross x = 320 and 168.
const LINES = [
  {
    later: "M480 58 C423.9 58 371.9 100.3 320 153.2",
    next: "M320 153.2 C270.5 203.7 221.1 263.7 168 306.1",
    now: "M168 306.1 C127.9 338.1 85.8 360 40 360",
  },
  {
    later: "M480 112 C423.9 112 371.9 146.7 320 190.2",
    next: "M320 190.2 C270.5 231.6 221.1 281 168 315.7",
    now: "M168 315.7 C127.9 342 85.8 360 40 360",
  },
  {
    later: "M480 166 C423.9 166 371.9 193.2 320 227.2",
    next: "M320 227.2 C270.5 259.6 221.1 298.2 168 325.4",
    now: "M168 325.4 C127.9 345.9 85.8 360 40 360",
  },
  {
    later: "M480 220 C423.9 220 371.9 239.6 320 264.1",
    next: "M320 264.1 C270.5 287.5 221.1 315.4 168 335",
    now: "M168 335 C127.9 349.9 85.8 360 40 360",
  },
  {
    later: "M480 274 C423.9 274 371.9 286 320 301.1",
    next: "M320 301.1 C270.5 315.5 221.1 332.6 168 344.7",
    now: "M168 344.7 C127.9 353.8 85.8 360 40 360",
  },
];
const PULSE = "M480 166 C330 166 210 360 40 360 L0 360";

export function HorizonFigure({ labels }: { labels: [now: string, next: string, later: string] }) {
  return (
    <Figure
      labels={
        <>
          <FigLabel x={84} y={8} align="middle" tone="accent" i={4}>
            {labels[0]}
          </FigLabel>
          <FigLabel x={244} y={8} align="middle" i={10}>
            {labels[1]}
          </FigLabel>
          <FigLabel x={400} y={8} align="middle" i={16}>
            {labels[2]}
          </FigLabel>
        </>
      }
    >
      <Line d="M168 6 V360" weight="faint" still />
      <Line d="M320 6 V360" weight="faint" still />
      {LINES.map((l, i) => (
        <g key={l.now}>
          <Line d={l.now} weight="mid" i={i} />
          <g className="pg-l-dash-long">
            <Line d={l.next} weight="mid" dashed i={8 + i} />
          </g>
          <g className="pg-l-dots">
            <Line d={l.later} weight="mid" dashed i={14 + i} />
          </g>
        </g>
      ))}
      <Line d="M40 360 H0" weight="strong" i={0} />
      <Dot x={40} y={360} r={3} i={2} />
      <Pulse d={PULSE} dur={9} begin={3} />
    </Figure>
  );
}
