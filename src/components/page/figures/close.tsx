import { Dot, FigLabel, Figure, Line, Pulse, Ring } from "../figure";

// /financial-close-software: an 11-day month-end close, collapsed to one.
// Eleven day marks along the top, the last on the edge of the page; ten of them fall into the first.
const DAYS = 11;
const X0 = 80;
const STEP = 40;
const NODE_Y = 292;
const OUT = `V 330 Q ${X0} 360 ${X0 - 30} 360 L 0 360`;

const fall = (i: number) => {
  const x = X0 + i * STEP;
  return i === 0
    ? `M ${x} 92 V ${NODE_Y}`
    : `M ${x} 92 V 118 C ${x} ${218 + i * 3} ${X0} ${176 + i * 4} ${X0} ${NODE_Y}`;
};

export function CloseFigure() {
  return (
    <Figure
      labels={
        <>
          <FigLabel x={X0 - 1} y={18}>
            11-day month-end close
          </FigLabel>
          <FigLabel x={X0 + 28} y={NODE_Y - 14} size="big" tone="accent" i={24}>
            1 day
          </FigLabel>
        </>
      }
    >
      {Array.from({ length: DAYS }, (_, i) => (
        <g key={i}>
          <Line d={`M ${X0 + i * STEP} 50 V 84`} weight={i === 0 ? "strong" : "mid"} i={i} />
          <Line d={fall(i)} weight={i === 0 ? "strong" : "soft"} i={8 + i} />
        </g>
      ))}
      <Line d={`M ${X0} ${NODE_Y} ${OUT}`} weight="strong" i={22} />
      <Pulse d={`${fall(3)} ${OUT}`} dur={8} begin={1} />
      <Pulse d={`${fall(7)} ${OUT}`} dur={9} begin={5} />
      <Pulse d={`${fall(10)} ${OUT}`} dur={10} begin={8} />
      <Ring x={X0} y={NODE_Y} i={22} />
      <Dot x={X0} y={84} r={3} i={6} />
    </Figure>
  );
}
