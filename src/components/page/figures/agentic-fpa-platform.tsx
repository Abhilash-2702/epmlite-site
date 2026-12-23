import "@/styles/pages/landing.css";
import { Dot, FigLabel, Figure, Line, Pulse, Ring, Sheet } from "../figure";

// /agentic-fpa-platform: two products share the label "AI for FP&A". Both are asked, and
// both come back. The chatbot turns round at the wall of the system. The agent goes in,
// works its way through the four groups of tools, and comes out with a draft that runs on
// only after a person has approved it. One tooth on its way for each of the 45 tools.
const H = 440;
const WALL = 118;
const TOP = 78;
const LOW = 282;
const MID = (TOP + LOW) / 2;
const R = 432; // where the agent turns back
const TURN = 28;
const PERSON = { x: 34, y: 384 };

const CHAT = `M 0 ${MID - 14} H 100 A 14 14 0 0 1 100 ${MID + 14} H 0`;
const inside =
  `H ${R - TURN} A ${TURN} ${TURN} 0 0 1 ${R} ${TOP + TURN} V ${LOW - TURN} ` +
  `A ${TURN} ${TURN} 0 0 1 ${R - TURN} ${LOW} H ${WALL}`;
const draft = `H ${PERSON.x + TURN} Q ${PERSON.x} ${LOW} ${PERSON.x} ${LOW + TURN} V ${PERSON.y}`;
const out = `V ${H - TURN} Q ${PERSON.x} ${H} ${PERSON.x - TURN} ${H} L 0 ${H}`;

// 45 even teeth on the inner side of the agent's way, from wall to wall.
const TOOLS = 45;
const TOOTH = 7;
const run = R - TURN - WALL;
const arc = (Math.PI / 2) * TURN;
const down = LOW - TOP - 2 * TURN;
const way = 2 * run + 2 * arc + down;
const along = (tooth: number) => ((tooth - 0.5) * way) / TOOLS;
const n = (v: number) => Math.round(v * 10) / 10;
const teeth = Array.from({ length: TOOLS }, (_, i) => {
  const s = along(i + 1);
  if (s < run) return `M ${n(WALL + s)} ${TOP} v ${TOOTH}`;
  if (s > way - run) return `M ${n(WALL + way - s)} ${LOW} v ${-TOOTH}`;
  const upper = s <= run + arc;
  if (!upper && s < run + arc + down) return `M ${R} ${n(TOP + TURN + s - run - arc)} h ${-TOOTH}`;
  const angle = upper ? (s - run) / TURN - Math.PI / 2 : (s - run - arc - down) / TURN;
  const at = (r: number) =>
    `${n(R - TURN + r * Math.cos(angle))} ${n((upper ? TOP + TURN : LOW - TURN) + r * Math.sin(angle))}`;
  return `M ${at(TURN)} L ${at(TURN - TOOTH)}`;
}).join(" ");

const near = n(WALL + along(5));
const far = n(WALL + along(13));
const STEPS = [
  { x: near, y: TOP, name: "Read" },
  { x: far, y: TOP, name: "Plan" },
  { x: far, y: LOW, name: "Forecast" },
  { x: near, y: LOW, name: "Decide" },
];

export function AgenticPlatformFigure() {
  return (
    <Figure
      h={H}
      labels={
        <>
          <span className="pg-ln-above">
            <FigLabel x={0} y={TOP} tone="accent">
              agent
            </FigLabel>
            <FigLabel x={0} y={MID - 14} i={26}>
              chatbot
            </FigLabel>
          </span>
          {STEPS.map((s, i) => (
            <span
              key={s.name}
              className={`pg-ln-plain ${s.y === TOP ? "pg-ln-above" : "pg-ln-below"}`}
            >
              <FigLabel x={s.x} y={s.y} align="middle" i={5 + i * 3}>
                {s.name}
              </FigLabel>
            </span>
          ))}
          <span className="pg-ln-beside pg-ln-tools">
            <FigLabel x={(WALL + R) / 2} y={MID} size="big" align="middle" i={14}>
              45 <span>agent tools</span>
            </FigLabel>
          </span>
          <span className="pg-ln-beside">
            <FigLabel x={PERSON.x + 18} y={PERSON.y} tone="accent" i={22}>
              approve
            </FigLabel>
          </span>
        </>
      }
    >
      <Sheet x={WALL} y={8} w={480 - WALL} h={344} r={10} />
      <Line d={teeth} weight="mid" i={13} />
      <Line d={`M 0 ${TOP} ${inside}`} weight="strong" />
      <Line d={`M ${WALL} ${LOW} ${draft}`} weight="strong" dashed i={18} />
      <Line d={`M ${PERSON.x} ${PERSON.y} ${out}`} weight="strong" i={22} />
      <Line d={CHAT} weight="mid" i={26} />
      <Dot x={WALL - 4} y={MID} weight="mid" i={32} />
      <Pulse d={CHAT} dur={5} stay />
      <Pulse d={`M 0 ${TOP} ${inside} ${draft} ${out}`} dur={11} begin={2} />
      <Pulse d={`M 0 ${TOP} ${inside} ${draft} ${out}`} dur={11} begin={7.5} />
      {STEPS.map((s, i) => (
        <Dot key={s.name} x={s.x} y={s.y} r={4} i={4 + i * 3} />
      ))}
      <Ring {...PERSON} r={7} i={21} />
    </Figure>
  );
}
