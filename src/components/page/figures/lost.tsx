import { Dot, Figure, FigLabel, Line, Pulse, Ring } from "../figure";

// The 404: every line finds its way to the exit, except the one that was asked for.
const ROUTES = [
  "M480 60 C330 60 300 360 170 360",
  "M480 120 C350 120 310 360 170 360",
  "M480 240 C370 240 320 360 170 360",
  "M480 300 C390 300 330 360 170 360",
];
const OUT = "M170 360 L0 360";
const LOST = "M480 180 C390 180 350 178 300 172";

export function LostFigure() {
  return (
    <Figure
      labels={
        <FigLabel x={268} y={128} size="big" tone="accent" align="middle" i={9}>
          404
        </FigLabel>
      }
    >
      {ROUTES.map((d, i) => (
        <Line key={d} d={d} weight="soft" i={i} />
      ))}
      <Line d={LOST} weight="strong" dashed i={6} />
      <Ring x={300} y={172} i={8} />
      <Dot x={170} y={360} r={3} i={5} />
      <Line d={OUT} weight="strong" i={5} />
      <Pulse d={`${ROUTES[1]} L0 360`} dur={9} begin={2} />
      <Pulse d={`${ROUTES[2]} L0 360`} dur={8} begin={6} />
    </Figure>
  );
}
