import { FigLabel, Figure, Line, Pulse, Ring } from "../figure";

// /careers: "We're not posting jobs yet", and three profiles to meet. The line
// already has the three places. They are dashed because nobody has been asked
// yet, and the line goes round each one instead of stopping.
const R = 27;
const PLACES = [
  { x: 420, y: 84, label: "FP&A operator" },
  { x: 268, y: 196, label: "Designer" },
  { x: 116, y: 308, label: "Founding engineer" },
];

// The line enters each place at its top and leaves at its bottom.
const D =
  `M420 0V${84 - R}` +
  `M420 ${84 + R}V120Q420 140 400 140H288Q268 140 268 160V${196 - R}` +
  `M268 ${196 + R}V232Q268 252 248 252H136Q116 252 116 272V${308 - R}` +
  `M116 ${308 + R}V390Q116 420 86 420H0`;

// The pulse walks round the empty places.
const WALK =
  `M420 0V${84 - R}A${R} ${R} 0 0 1 420 ${84 + R}V120Q420 140 400 140H288Q268 140 268 160V${196 - R}` +
  `A${R} ${R} 0 0 0 268 ${196 + R}V232Q268 252 248 252H136Q116 252 116 272V${308 - R}` +
  `A${R} ${R} 0 0 1 116 ${308 + R}V390Q116 420 86 420H0`;

export function CareersFigure() {
  return (
    <Figure
      w={520}
      h={420}
      labels={
        <>
          <FigLabel x={378} y={76} align="end" i={6}>
            {PLACES[0].label}
          </FigLabel>
          <FigLabel x={310} y={188} i={14}>
            {PLACES[1].label}
          </FigLabel>
          <FigLabel x={158} y={300} i={22}>
            {PLACES[2].label}
          </FigLabel>
        </>
      }
    >
      <Line d={D} weight="strong" i={0} />
      {PLACES.map((p, k) => (
        <Ring key={p.x} x={p.x} y={p.y} r={R} dashed i={4 + k * 8} />
      ))}
      <Pulse d={WALK} dur={13} begin={1} />
      <Pulse d={WALK} dur={13} begin={7.5} />
    </Figure>
  );
}
