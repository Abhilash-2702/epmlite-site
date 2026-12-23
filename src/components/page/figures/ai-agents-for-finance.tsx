import "@/styles/pages/landing.css";
import { Dot, FigLabel, Figure, Line, Pulse, Ring, Sheet } from "../figure";

// /ai-agents-for-finance: one task, end to end, on one line that winds down in three
// rows. Row 1: read the numbers. Row 2: change the plan (12 engineers become 15) and run
// the forecast, where one of several curves is kept. Row 3: draft the result; the line is
// dashed until a person approves it, and only then runs on.
const H = 420;
const TOP = 92;
const MID = 240;
const UP = 206; // row 2 after the step from 12 to 15
const L = 18;
const R = 462;
const TURN = 28;
const STEP = 108;
const FAN = { from: 246, to: 426 };
const CARD = { x: 262, w: 156, h: 38 };
const PERSON = 118;

const BARS = [26, 42, 20, 50, 32, 60, 38, 48];

const curve = (up: number) => {
  const { from, to } = FAN;
  const mid = (from + to) / 2;
  const q = (to - from) / 4;
  return (
    `C ${from + q} ${UP} ${mid - q} ${UP + up} ${mid} ${UP + up} ` +
    `C ${mid + q} ${UP + up} ${to - q} ${UP} ${to} ${UP}`
  );
};

const row1 = `M 480 ${TOP} H ${L + TURN} Q ${L} ${TOP} ${L} ${TOP + TURN} V ${MID - TURN} Q ${L} ${MID} ${L + TURN} ${MID}`;
const row2 =
  `H ${STEP - 10} C ${STEP} ${MID} ${STEP} ${UP} ${STEP + 10} ${UP} H ${FAN.from} ${curve(-6)} ` +
  `H ${R - TURN} Q ${R} ${UP} ${R} ${UP + TURN}`;
const row3 = `V ${H - TURN} Q ${R} ${H} ${R - TURN} ${H} H ${CARD.x + CARD.w}`;
const work = `${row1} ${row2} ${row3}`;
const all = `${work} H 0`;

export function AgentsFigure() {
  return (
    <Figure
      h={H}
      labels={
        <>
          <span className="pg-ln-plain pg-ln-below">
            <FigLabel x={232} y={TOP} i={8}>
              read the numbers
            </FigLabel>
            <FigLabel x={STEP - 30} y={MID} align="middle" i={14}>
              change the plan
            </FigLabel>
            <FigLabel x={(FAN.from + FAN.to) / 2} y={MID} align="middle" i={18}>
              run the forecast
            </FigLabel>
          </span>
          <span className="pg-ln-above">
            <FigLabel x={STEP - 14} y={MID} align="end" i={12}>
              12
            </FigLabel>
            <FigLabel x={STEP + 12} y={UP} tone="accent" align="middle" i={14}>
              15
            </FigLabel>
          </span>
          <span className="pg-ln-above pg-ln-plain">
            <FigLabel x={CARD.x + CARD.w / 2} y={H - CARD.h / 2} align="middle" i={26}>
              draft the result
            </FigLabel>
          </span>
          <span className="pg-ln-above pg-ln-ring">
            <FigLabel x={PERSON} y={H} tone="accent" align="middle" i={30}>
              approve
            </FigLabel>
          </span>
        </>
      }
    >
      {BARS.map((h, i) => (
        <Line key={i} d={`M ${240 + i * 25} ${TOP} V ${TOP - h}`} weight="mid" i={2 + i} />
      ))}
      {[-46, -33, -20, 10, 20].map((up, i) => (
        <Line key={up} d={`M ${FAN.from} ${UP} ${curve(up)}`} weight="soft" i={16 + i} />
      ))}
      <Line d={work} weight="strong" i={4} />
      <Line d={`M ${CARD.x} ${H} H ${PERSON}`} weight="strong" dashed i={27} />
      <Line d={`M ${PERSON} ${H} H 0`} weight="strong" i={31} />
      <Pulse d={all} dur={11} begin={0} />
      <Pulse d={all} dur={11} begin={5.5} />
      <Dot x={STEP - 10} y={MID} r={3} i={12} />
      <Dot x={STEP + 10} y={UP} r={3} i={14} />
      <Sheet x={CARD.x} y={H - CARD.h / 2} w={CARD.w} h={CARD.h} weight="strong" dashed i={25} />
      <Line
        d={`M ${CARD.x + 16} ${H - 6} h 74 m 22 0 h 28 M ${CARD.x + 16} ${H + 6} h 54 m 42 0 h 28`}
        weight="mid"
        i={26}
      />
      <Ring x={PERSON} y={H} r={7} i={30} />
    </Figure>
  );
}
