import { FigLabel, Figure, Line, Pulse, Ring } from "../figure";
import { range, ticksX, ticksY } from "./shapes";

// /partners: "Three tracks". Three railway tracks come in from the right and
// join one line through their points. Two rails and the sleepers between them,
// so nobody has to guess which kind of track is meant.
const G = 5; // half the gauge
const X = 84;
const TRACKS = [
  { y: 76, r: 118, label: "Implementation partners" },
  { y: 176, r: 96, label: "Platform & data partners" },
  { y: 276, r: 74, label: "Resellers & MSPs" },
];

export function PartnersFigure() {
  return (
    <Figure
      w={520}
      h={420}
      labels={
        <>
          {TRACKS.map((t, k) => (
            <FigLabel key={t.label} x={X + t.r + 6} y={t.y - 34} i={6 + k * 4}>
              {t.label}
            </FigLabel>
          ))}
        </>
      }
    >
      {TRACKS.map((t, k) => {
        const rail = (o: number) =>
          `M510 ${t.y + o}H${X + t.r}A${t.r - o} ${t.r - o} 0 0 0 ${X + o} ${t.y + t.r}`;
        const sleepers = range(Math.floor((510 - X - t.r) / 15), 503, -15);
        // Sleepers of the bend stand across it.
        const bend = range(Math.round((t.r * 1.45) / 15), 1).map((n) => {
          const a = (n * 15) / t.r;
          const cx = X + t.r;
          const cy = t.y + t.r;
          const p = (rr: number) =>
            `${(cx - rr * Math.sin(a)).toFixed(1)} ${(cy - rr * Math.cos(a)).toFixed(1)}`;
          return `M${p(t.r - 9)}L${p(t.r + 9)}`;
        });
        return (
          <g key={t.y}>
            <Line d={ticksX(sleepers, t.y - 9, t.y + 9) + bend.join("")} weight="soft" i={k * 4} />
            <Line d={rail(-G)} weight="mid" i={k * 4 + 2} />
            <Line d={rail(G)} weight="mid" i={k * 4 + 2} />
          </g>
        );
      })}
      {/* The one track they join, from the first bend down to the buffer. */}
      <Line d={`M${X - G} ${76 + 118}V372M${X + G} ${76 + 118}V372`} weight="strong" i={14} />
      <Line d={ticksY(range(11, 206, 15), X - 9, X + 9)} weight="soft" i={12} />
      <Line d={`M${X} 378V390Q${X} 420 ${X - 30} 420H0`} weight="strong" i={20} />
      <Ring x={X} y={374} r={6} i={19} />
      {TRACKS.map((t, k) => (
        <Pulse
          key={t.y}
          d={`M510 ${t.y}H${X + t.r}A${t.r} ${t.r} 0 0 0 ${X} ${t.y + t.r}V390Q${X} 420 ${X - 30} 420H0`}
          dur={9}
          begin={1 + k * 3}
        />
      ))}
    </Figure>
  );
}
