import "@/styles/pages/landing.css";
import { Beat, Dot, FigLabel, Figure, Line, Pulse } from "../figure";

// /cfo-ai-tools: "Tools that record every figure saved, and who saved it." Above, the
// figures. Below, the record: under every figure its own mark and its own entry, and the
// record is the line that runs on down the page.
const H = 380;
const RECORD = 272;
const X0 = 58;
const STEP = 49;
const TURN = 24;
const FIGURES = [118, 86, 134, 74, 52, 96, 40, 70, 24].map((v, i) => ({
  x: X0 + i * STEP,
  y: 46 + v,
}));
/** The two lines of an entry: who, and when. */
const WHO = [22, 28, 18, 30, 24, 20, 30, 26, 22];
const WHEN = [30, 18, 26, 20, 28, 30, 16, 24, 28];

const line = FIGURES.map((p, i) => `${i ? "L" : "M"} ${p.x} ${p.y}`).join(" ");
const record =
  `M 480 ${RECORD} H ${TURN + 26} Q ${TURN} ${RECORD} ${TURN} ${RECORD + 26} ` +
  `V ${H - TURN} Q ${TURN} ${H} 0 ${H}`;

export function RecordFigure() {
  return (
    <Figure
      h={H}
      labels={
        <>
          <span className="pg-ln-plain">
            <FigLabel x={X0 - 4} y={26}>
              every figure saved
            </FigLabel>
          </span>
          <FigLabel x={480} y={RECORD + 46} align="end" tone="accent" i={22}>
            who saved it
          </FigLabel>
        </>
      }
    >
      {FIGURES.map((p, i) => (
        <Line
          key={p.x}
          d={`M ${p.x} ${p.y + 9} V ${RECORD - 9}`}
          weight="soft"
          dotted
          i={4 + i * 2}
        />
      ))}
      <Line d={line} weight="mid" />
      <Line d={record} weight="strong" i={6} />
      {FIGURES.map((p, i) => (
        <g key={p.x}>
          <Dot x={p.x} y={p.y} r={4} i={i * 2} />
          <Line d={`M ${p.x} ${RECORD - 6} v 12`} weight="strong" i={8 + i * 2} />
          <Line
            d={`M ${p.x} ${RECORD + 19} h ${WHO[i]} m ${-WHO[i]} 10 h ${WHEN[i]}`}
            weight="mid"
            i={9 + i * 2}
          />
          <Beat d={`M ${p.x} ${p.y} V ${RECORD}`} at={[0.7 + i * 0.4, 1.3 + i * 0.4]} />
        </g>
      ))}
      <Pulse d={record} dur={8} begin={0} />
      <Pulse d={record} dur={8} begin={4} />
    </Figure>
  );
}
