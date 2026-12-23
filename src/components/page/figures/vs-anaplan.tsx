import "@/styles/pages/compare.css";
import type { CSSProperties } from "react";
import { Dot, FigLabel, Figure, Line, Pulse } from "../figure";

// /vs/anaplan: the row "Setup time" of its table, in which neither side leads. Above,
// "6–9 months": a cell for each month, six for certain, three that may come on top.
// Below, "Guided set-up from your own file" as what it does: it takes the file, maps
// its rows to accounts and builds the workspace, and from there the line runs on. The
// page gives no time for that, so this half has no scale and is no shorter.
const H = 424;
const X0 = 24;
const month = (m: number) => Math.round((X0 + 50.6 * m) * 10) / 10;
/** The top of the months, and how tall they are. */
const A = 84;
const TALL = 48;
/** The rows of the file, and the account each of them is mapped to. */
const ROWS = [294.5, 313.5, 332.5, 351.5, 370.5];
const ACCOUNTS = [296, 348, 270, 374, 322];
/** The workspace: the middle of the cube, and its left edge. */
const CX = 438.4;
const CY = 322;
const EDGE = 396.8;
const mapped = (k: number) =>
  `M 96 ${ROWS[k]} C 171 ${ROWS[k]} 171 ${ACCOUNTS[k]} 246 ${ACCOUNTS[k]}`;
const built = (k: number) => `C 321 ${ACCOUNTS[k]} 321 ${CY} ${EDGE} ${CY}`;
const OUT = `V ${H - 24} Q ${CX} ${H} ${CX - 24} ${H} H 0`;

export function AnaplanFigure() {
  return (
    <Figure
      h={H}
      className="pg-vf"
      labels={
        <>
          <FigLabel x={X0} y={30}>
            Anaplan
          </FigLabel>
          <FigLabel x={X0} y={68} size="big">
            6–9 months
          </FigLabel>
          <FigLabel x={X0} y={206} i={2}>
            NashOS
          </FigLabel>
          <FigLabel x={X0} y={244} size="big" tone="accent" i={2}>
            Guided set-up from your own file
          </FigLabel>
        </>
      }
    >
      {Array.from({ length: 9 }, (_, m) => (
        <rect
          key={m}
          className={`pg-vf-month pg-l-fade${m < 6 ? "" : " pg-vf-maybe"}`}
          style={{ "--i": 2 + m * 4 } as CSSProperties}
          x={month(m) + 1}
          y={A}
          width={48.6}
          height={TALL}
        />
      ))}
      <Line
        d={`M ${month(6) + 1} ${A} H ${month(9)} V ${A + TALL} H ${month(6) + 1}`}
        weight="mid"
        dashed
        i={26}
      />

      <path
        className="pg-l pg-l-strong pg-vf-box pg-l-fade"
        style={{ "--i": 4 } as CSSProperties}
        d="M 24 264 H 80 L 96 280 V 380 H 24 Z"
      />
      <Line d="M 80 264 V 280 H 96" weight="mid" i={4} />
      <Line d="M 24 285 H 96 M 24 304 H 96 M 24 323 H 96 M 24 342 H 96 M 24 361 H 96" i={6} />
      <Line d="M 50 285 V 380" i={6} />
      {ROWS.map((y, k) => (
        <g key={y}>
          <Line d={mapped(k)} weight="mid" i={9 + k} />
          <Line d={`M 246 ${ACCOUNTS[k]} ${built(k)}`} weight="mid" i={22} />
          <Dot x={96} y={y} r={3} i={8 + k} />
          <Dot x={246} y={ACCOUNTS[k]} r={4.5} i={20 + k} />
        </g>
      ))}
      <g className="pg-l-fade" style={{ "--i": 34 } as CSSProperties}>
        <path
          className="pg-l pg-l-strong pg-vf-box"
          d={`M ${CX} ${CY - 48} l 41.6 24 v 48 l -41.6 24 l -41.6 -24 v -48 z`}
        />
        <path
          className="pg-l pg-l-strong"
          d={`M ${EDGE} ${CY - 24} l 41.6 24 l 41.6 -24 M ${CX} ${CY} v 48`}
        />
      </g>
      <Line d={`M ${CX} ${CY + 48} ${OUT}`} weight="strong" i={38} />
      <Pulse d={`M ${X0} ${A + TALL / 2} H ${month(6)}`} dur={18} stay />
      <Pulse d={`${mapped(1)} ${built(1)} H ${CX} ${OUT}`} dur={12} />
      <Pulse d={`${mapped(2)} ${built(2)} H ${CX} ${OUT}`} dur={12} begin={6} />
    </Figure>
  );
}
