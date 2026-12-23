import "@/styles/pages/landing.css";
import type { CSSProperties } from "react";
import { Beat, Dot, FigLabel, Figure, Line, Pulse } from "../figure";

// /cfo-ai-tools: "Tools that record every figure saved, and who saved it." The record is a
// T-account, the form every finance team reads at once: on one side the figure, on the
// other the hand that saved it. Its middle line is the line that runs on down the page.
// The figures are masked and the hands say no name: the page gives none.
const H = 436;
const BAR = 38;
const MID = 264;
const GAP = 18;
const TURN = 28;
const FIRST = 84;
const STEP = 54;

/** How many digits each figure has. */
const FIGURES = [8, 6, 7, 8, 5, 7];
/** Whose hand it is: the same person can save more than one. */
const WHO = [0, 1, 2, 0, 3, 1];
const HANDS = [
  "M 0 6 C 6 -8 12 -28 16 -27 C 20 -26 12 -2 14 2 C 16 5 26 -26 31 -25 C 35 -24 27 -2 30 2 C 33 5 37 -8 42 -8 C 46 -8 38 2 43 2 C 48 2 48 -8 53 -8 C 56 -8 52 2 57 2 C 62 2 62 -7 67 -7 C 71 -7 66 2 72 2 C 84 2 100 -8 134 -7",
  "M 0 3 C 10 -6 20 -30 25 -29 C 29 -28 22 -6 26 2 C 20 -4 12 -8 2 -8 C 20 -12 36 -12 40 -6 C 42 -2 38 2 43 1 C 49 -1 50 -9 55 -8 C 59 -7 53 1 59 1 C 66 1 74 -28 79 -28 C 83 -28 70 0 76 1 C 82 2 86 -7 91 -7 C 97 -7 94 1 102 1 C 112 1 120 -3 132 -6",
  "M 6 -18 C 16 -26 38 -27 38 -27 C 28 -26 25 -4 18 9 C 14 16 3 14 6 7 C 10 -1 30 -3 38 -7 C 43 -10 36 1 42 1 C 47 1 46 -7 51 -7 C 55 -7 49 1 55 1 C 61 1 60 -7 65 -7 C 69 -7 65 1 72 0 C 88 -2 100 -10 140 -14",
  "M 0 -4 C 10 -20 26 -30 28 -24 C 30 -16 14 -2 10 2 C 20 -8 32 -12 32 -6 C 32 -1 30 2 35 1 C 41 -1 42 -8 47 -8 C 51 -8 45 1 51 1 C 57 1 58 -8 62 -8 C 66 -8 60 1 66 1 C 78 1 84 -10 122 -12 C 96 0 50 9 20 12",
];

const DIGIT = 7;
const PITCH = 9.5;
const COMMA = 5;
/** A masked figure, set to the right like any column of figures, with its commas. */
function masked(digits: number, y: number) {
  const blocks: string[] = [];
  const commas: string[] = [];
  let x = MID - GAP;
  for (let i = 0; i < digits; i++) {
    if (i && i % 3 === 0) {
      x -= COMMA;
      commas.push(`M ${x + 3.4} ${y + 4.5} l -1.6 5`);
    }
    blocks.push(`M ${x} ${y} h ${-DIGIT}`);
    x -= PITCH;
  }
  return { blocks: blocks.join(" "), commas: commas.join(" "), left: x + PITCH - DIGIT };
}

const record = `M ${MID} ${BAR} V ${H - TURN} Q ${MID} ${H} ${MID - TURN} ${H} L 0 ${H}`;

export function RecordFigure() {
  return (
    <Figure
      h={H}
      labels={
        <>
          <span className="pg-ln-above pg-ln-plain">
            <FigLabel x={MID - GAP} y={BAR} align="end">
              every figure saved
            </FigLabel>
          </span>
          <span className="pg-ln-above">
            <FigLabel x={MID + GAP} y={BAR} tone="accent" i={6}>
              who saved it
            </FigLabel>
          </span>
        </>
      }
    >
      <Line d={`M 0 ${BAR} H 480`} weight="strong" />
      <Line d={record} weight="strong" i={4} />
      {FIGURES.map((digits, i) => {
        const y = FIRST + i * STEP;
        const { blocks, commas, left } = masked(digits, y);
        // Row after row: the figure, its point on the record, and then the hand signs.
        const at = 6 + i * 5;
        const sign = at + 8;
        return (
          <g key={i}>
            <path
              d={blocks}
              className="pg-ln-digits pg-l-mid pg-l-fade"
              style={{ "--i": at } as CSSProperties}
            />
            <Line d={commas} weight="mid" i={at} />
            <Dot x={MID} y={y} r={4} i={at + 5} />
            <g
              transform={`translate(${MID + GAP} ${y + 7}) scale(1.15)`}
              className="pg-l-fade"
              style={{ "--i": sign } as CSSProperties}
            >
              <Line d={HANDS[WHO[i]]} weight="strong" i={sign} />
            </g>
            <Beat d={`M ${left} ${y} H ${MID + GAP}`} at={[at * 0.06, sign * 0.06]} />
          </g>
        );
      })}
      <Pulse d={record} dur={8} begin={0} />
      <Pulse d={record} dur={8} begin={4} />
    </Figure>
  );
}
