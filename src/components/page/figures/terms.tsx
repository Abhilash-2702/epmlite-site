import { FigLabel, Figure, Line, Pulse, Ring, Sheet } from "../figure";
import { OUT } from "./shapes";

// /terms: this page covers the website; a workspace is "governed by the
// commercial agreement signed for that workspace, not by this page". One line
// comes to a fork. Left, this page: dashed, because it is a draft. Right, the
// agreement: solid, and signed.
const TOP = 106;
const text = (x: number, w: number[]) =>
  w.map((v, k) => `M${x} ${TOP + 66 + k * 18}h${v}`).join("");

export function TermsFigure() {
  const left = `M262 0V28Q262 58 232 58H114Q84 58 84 88V${TOP}`;
  const right = `M262 28Q262 58 292 58H410Q440 58 440 88V${TOP}`;
  return (
    <Figure
      w={520}
      h={420}
      labels={
        <>
          <FigLabel x={34} y={TOP + 20} i={9}>
            this website
          </FigLabel>
          <FigLabel x={300} y={TOP + 20} i={13} tone="accent">
            workspace
          </FigLabel>
          <FigLabel x={398} y={TOP + 206} i={24} tone="accent">
            signed
          </FigLabel>
        </>
      }
    >
      <Line d={left} weight="strong" i={0} />
      <Line d={right} weight="mid" i={3} />
      {/* behind the sheets: what goes through this page comes out below it */}
      <Pulse d={`${left}${OUT}`} dur={8} begin={1} />
      <Pulse stay d={`M262 0V28${right.slice(7)}`} dur={8} begin={5} />
      <Sheet x={14} y={TOP} w={232} h={250} weight="mid" dashed i={8} />
      <Line d={text(34, [192, 150, 178, 116, 192, 164, 88])} weight="faint" i={10} />
      <Sheet x={280} y={TOP} w={232} h={250} weight="strong" i={12} />
      <Line d={text(300, [192, 158, 184, 142])} weight="soft" i={14} />
      {/* the signature */}
      <Line d={`M300 ${TOP + 224}h84`} weight="soft" i={18} />
      <Line
        d={`M304 ${TOP + 220}c6 -24 16 -30 15 -14c-1 18 -7 20 -1 8c6 -12 12 -8 12 2c4 -10 12 -14 12 -2c6 -10 14 -8 12 2c8 -4 16 -8 26 -6`}
        weight="strong"
        i={20}
      />
      <Ring x={262} y={40} i={2} />
      <Line d={`M84 ${TOP + 250}${OUT}`} weight="strong" i={16} />
    </Figure>
  );
}
