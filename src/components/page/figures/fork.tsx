import { FigLabel, Figure, Line, Pulse, Ring, Ticks } from "../figure";

// /vs/anaplan and /vs/adaptive: two ways to the same point. One line goes
// straight there; the other winds through every month of the implementation,
// one tick a month. The winding line is measured in those months, so its ticks
// are to scale.
const X = 84;
const TOP = 34;
const END = 296;
const SHORT = `M ${X} ${TOP} V ${END}`;
const LONG = `M ${X} ${TOP} H 398 A 35 35 0 0 1 398 104 H 162 A 35 35 0 0 0 162 174 H 398 A 61 61 0 0 1 398 ${END} H ${X}`;
const OUT = `V 330 Q ${X} 360 ${X - 30} 360 L 0 360`;

export function ForkFigure({
  short,
  long,
  months,
  from,
}: {
  /** What our line is labelled with, e.g. "Hours". */
  short: string;
  /** The rival's range as the page states it, e.g. "6–9 months". */
  long: string;
  months: number;
  from: number;
}) {
  return (
    <Figure
      labels={
        <>
          <FigLabel x={X + 28} y={218} size="big" tone="accent" i={16}>
            {short}
          </FigLabel>
          <FigLabel x={398} y={END + 16} align="end" i={24}>
            {long}
          </FigLabel>
        </>
      }
    >
      <Line d={LONG} weight="soft" i={4} />
      <Ticks d={LONG} n={months} weight="soft" i={18} />
      <Ticks d={LONG} n={months} from={from} size={15} weight="mid" i={24} />
      <Line d={SHORT} weight="strong" i={0} />
      <Line d={`M ${X} ${END} ${OUT}`} weight="mid" i={10} />
      <Pulse d={`${LONG} ${OUT}`} dur={26} begin={7} />
      <Pulse d={`${SHORT} ${OUT}`} dur={4.5} begin={0} />
      <Pulse d={`${SHORT} ${OUT}`} dur={4.5} begin={2.4} />
      <Ring x={X} y={TOP} i={0} />
      <Ring x={X} y={END} i={12} />
    </Figure>
  );
}
