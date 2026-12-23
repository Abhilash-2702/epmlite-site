import "@/styles/pages/landing.css";
import { Dot, FigLabel, Figure, Line, Pulse, Ring } from "../figure";

// /agentic-fpa-platform: two products share the label "AI for FP&A". The chatbot's
// line touches the planning model and turns back. The agent's line goes through it
// (Read, Plan, Forecast, Decide), becomes a draft, and runs on only after a person
// has approved.
const BOX = { l: 96, r: 370, t: 24, b: 300 };
const COLS = 7;
const ROWS = 6;
const CHAT = `M 480 62 H ${BOX.r + 18} A 14 14 0 0 0 ${BOX.r + 18} 90 H 480`;
const STEPS = [
  { x: 330, y: 200, name: "Read", under: true },
  { x: 268, y: 124, name: "Plan", under: false },
  { x: 206, y: 234, name: "Forecast", under: true },
  { x: 144, y: 150, name: "Decide", under: false },
];
const PERSON = { x: 34, y: 336 };

const inside = STEPS.reduce((d, s, i) => {
  if (!i) return `M 480 ${s.y} H ${s.x}`;
  const before = STEPS[i - 1];
  const mid = (before.x + s.x) / 2;
  return `${d} C ${mid} ${before.y} ${mid} ${s.y} ${s.x} ${s.y}`;
}, "");
const draft = `H ${PERSON.x + 28} Q ${PERSON.x} 150 ${PERSON.x} 178 V ${PERSON.y}`;
const out = `V 372 Q ${PERSON.x} 400 ${PERSON.x - 28} 400 L 0 400`;

const grid = [
  ...Array.from({ length: COLS - 1 }, (_, i) => {
    const x = BOX.l + ((i + 1) * (BOX.r - BOX.l)) / COLS;
    return `M ${x.toFixed(1)} ${BOX.t} V ${BOX.b}`;
  }),
  ...Array.from({ length: ROWS - 1 }, (_, i) => {
    const y = BOX.t + ((i + 1) * (BOX.b - BOX.t)) / ROWS;
    return `M ${BOX.l} ${y} H ${BOX.r}`;
  }),
].join(" ");

export function AgenticPlatformFigure() {
  return (
    <Figure
      h={400}
      labels={
        <>
          <span className="pg-ln-above">
            <FigLabel x={480} y={62} align="end">
              chatbot
            </FigLabel>
            <FigLabel x={480} y={200} align="end" tone="accent" i={6}>
              agent
            </FigLabel>
          </span>
          {STEPS.map((s, i) => (
            <span key={s.name} className={`pg-ln-plain ${s.under ? "pg-ln-below" : "pg-ln-above"}`}>
              <FigLabel x={s.x} y={s.y} align="middle" i={9 + i * 3}>
                {s.name}
              </FigLabel>
            </span>
          ))}
          <span className="pg-ln-beside">
            <FigLabel x={PERSON.x + 18} y={PERSON.y} tone="accent" i={24}>
              approve
            </FigLabel>
          </span>
        </>
      }
    >
      <g opacity={0.6}>
        <Line d={grid} weight="faint" still />
      </g>
      <Line d={`M ${BOX.l} ${BOX.t} H ${BOX.r} V ${BOX.b} H ${BOX.l} Z`} weight="soft" still />
      <Line d={CHAT} weight="mid" i={1} />
      <Dot x={BOX.r + 4} y={76} weight="mid" i={5} />
      <Line d={inside} weight="strong" i={6} />
      <Line d={`M ${STEPS[3].x} ${STEPS[3].y} ${draft}`} weight="strong" dashed i={20} />
      <Line d={`M ${PERSON.x} ${PERSON.y} ${out}`} weight="strong" i={24} />
      <Pulse d={CHAT} dur={5} stay />
      <Pulse d={`${inside} ${draft} ${out}`} dur={9} begin={2} />
      <Pulse d={`${inside} ${draft} ${out}`} dur={9} begin={6.5} />
      {STEPS.map((s, i) => (
        <Dot key={s.name} x={s.x} y={s.y} r={4} i={9 + i * 3} />
      ))}
      <Ring x={PERSON.x} y={PERSON.y} r={7} i={23} />
    </Figure>
  );
}
