import "@/styles/pages/compare.css";
import { FigLabel, Figure, Line, Pulse, Ring } from "../figure";

// /vs/adaptive: "Bolt-on assistant" against "Native · 45 tools". Above, a box hangs
// on the line by two bolts; without it the line would be the same. Below, the line
// runs through a ring of exactly 45 marks: take the ring away and there is no line.
const H = 424;
const X0 = 24;
const A = 110;
const CX = 380;
const CY = 288;
const TOOLS = 45;
const r1 = (n: number) => Math.round(n * 10) / 10;
const on = (i: number, r: number) => {
  const a = ((-90 + (360 / TOOLS) * i) * Math.PI) / 180;
  return `${r1(CX + r * Math.cos(a))} ${r1(CY + r * Math.sin(a))}`;
};
const RING = Array.from({ length: TOOLS }, (_, i) => `M ${on(i, 78)} L ${on(i, 100)}`);
const OUT = `V ${H - 24} Q ${X0} ${H} 0 ${H}`;
const BOLTS = [328, 432];

export function AdaptiveFigure() {
  return (
    <Figure
      h={H}
      className="pg-vf pg-vf-mid"
      labels={
        <>
          <FigLabel x={X0} y={52}>
            Adaptive
          </FigLabel>
          <FigLabel x={X0} y={90} size="big" i={6}>
            Bolt-on assistant
          </FigLabel>
          <FigLabel x={X0} y={230} i={8}>
            NashOS
          </FigLabel>
          <FigLabel x={X0} y={270} size="big" tone="accent" i={10}>
            Native · 45 tools
          </FigLabel>
        </>
      }
    >
      <Line d={`M ${X0} ${A} H 480`} weight="soft" i={0} />
      <rect
        className="pg-l pg-l-soft pg-vf-box pg-l-fade"
        x={302}
        y={24}
        width={156}
        height={48}
        rx={6}
      />
      {BOLTS.map((x) => (
        <g key={x}>
          <Line d={`M ${x} 72 V ${A}`} weight="mid" dashed i={6} />
          <Ring x={x} y={72} r={3.5} weight="mid" i={6} />
          <Ring x={x} y={A} r={3.5} weight="mid" i={6} />
        </g>
      ))}
      {[368, 380, 392].map((x) => (
        <circle key={x} className="pg-d pg-d-soft pg-l-fade" cx={x} cy={48} r={2.5} />
      ))}

      {RING.map((d, i) => (
        <Line key={i} d={d} weight="mid" i={4 + i * 0.5} />
      ))}
      <Line d={`M ${CX} ${CY - 62} a 62 62 0 1 1 -0.1 0`} weight="faint" i={8} />
      <Line d={`M 480 ${CY} H ${X0}`} weight="strong" i={6} />
      <g className="pg-vf-sweep" style={{ transformOrigin: `${CX}px ${CY}px` }}>
        <path d={`M ${CX} ${CY - 78} V ${CY - 104}`} />
      </g>
      <Ring x={CX} y={CY} r={7} i={10} />
      <Line d={`M ${X0} ${CY} ${OUT}`} weight="mid" i={18} />
      <Pulse d={`M ${X0} ${A} H 480`} dur={14} stay />
      <Pulse d={`M 480 ${CY} H ${X0} ${OUT}`} dur={11} />
      <Pulse d={`M 480 ${CY} H ${X0} ${OUT}`} dur={11} begin={5.5} />
      <Ring x={X0} y={CY} i={18} />
    </Figure>
  );
}
