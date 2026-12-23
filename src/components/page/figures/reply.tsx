import { Beat, Dot, FigLabel, Figure, Line, Ring } from "../figure";

// /contact: "we'll send a 15-minute walkthrough invite within one business day".
// Drawn as a dimension on a plan: your note goes up, the invite comes back, and
// both stand between two day marks. What comes back lands before the second one.
const H = 400;
const YOU = 70;
const NEXT = 472;
const TOP = 52;
const BASE = 226;
const DIM = 316;
/** The day in eight steps. It is with us after three of them, and back after six. */
const HOURS = 8;
const hour = (i: number) => YOU + ((NEXT - YOU) * i) / HOURS;
const NASH = hour(3);
const BACK = hour(6);

const out = `M 0 ${H} H ${YOU - 22} Q ${YOU} ${H} ${YOU} ${H - 22} V ${BASE} C ${YOU} 92 126 ${TOP} ${NASH} ${TOP}`;
const back = `M ${NASH} ${TOP} C ${YOU + BACK - 126} ${TOP} ${BACK} 92 ${BACK} ${BASE}`;

export function ReplyFigure({
  you,
  answer,
  span,
}: {
  /** Labels in two lines each: both have to fit beside each other at 320 px. */
  you: [string, string];
  answer: [string, string];
  span: string;
}) {
  return (
    <Figure
      w={520}
      h={H}
      labels={
        <>
          <FigLabel x={YOU + 14} y={BASE + 16} i={4}>
            {you[0]}
            <br />
            {you[1]}
          </FigLabel>
          <FigLabel x={BACK} y={BASE + 16} align="middle" i={16}>
            {answer[0]}
            <br />
            {answer[1]}
          </FigLabel>
          <FigLabel x={(YOU + NEXT) / 2} y={DIM + 12} align="middle" tone="accent" i={20}>
            {span}
          </FigLabel>
        </>
      }
    >
      {/* The day: even steps from one mark to the next, and its length measured below. */}
      <Line d={`M ${YOU} ${BASE} H 520`} weight="faint" still />
      {Array.from({ length: HOURS - 1 }, (_, i) => (
        <Line key={i} d={`M ${hour(i + 1)} ${BASE - 5} v 10`} weight="soft" still />
      ))}
      <Line d={`M ${NEXT} ${TOP - 8} V ${DIM + 10}`} weight="mid" i={18} />
      <Line d={`M ${YOU} ${DIM} H ${NEXT}`} weight="mid" i={18} />
      {[YOU, NEXT].map((x) => (
        <Line key={x} d={`M ${x - 5} ${DIM + 5} l 10 -10`} weight="strong" i={20} />
      ))}

      <Line d={out} weight="strong" i={0} />
      <Line d={back} weight="strong" i={11} />
      <Dot x={YOU} y={BASE} r={5} i={3} />
      <Ring x={NASH} y={TOP} r={13} i={9} />
      <Dot x={NASH} y={TOP} r={5} i={9} />
      <Ring x={BACK} y={BASE} r={7} i={16} />

      <Beat d={out} at={[0.5, 2.3]} />
      <Beat d={back} at={[2.8, 4.1]} />
    </Figure>
  );
}
