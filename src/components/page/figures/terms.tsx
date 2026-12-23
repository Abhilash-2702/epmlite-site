import { FigLabel, Figure, Line, Pulse, Ring, Sheet } from "../figure";

// /terms: this page covers the website; a workspace is "governed by the
// commercial agreement signed for that workspace, not by this page". One line
// comes to a fork. Left, this page: dashed, because it is a draft. Right, the
// agreement: solid, and signed.
const text = (x: number, y: number, w: number[]) =>
  w.map((v, k) => `M${x} ${y + k * 17}h${v}`).join("");

export function TermsFigure() {
  const left = "M262 0V44Q262 74 232 74H114Q84 74 84 104V150";
  const right = "M262 44Q262 74 292 74H354Q384 74 384 104V150";
  return (
    <Figure
      w={520}
      h={420}
      labels={
        <>
          <FigLabel x={104} y={112} i={6}>
            this website
          </FigLabel>
          <FigLabel x={398} y={112} i={10}>
            workspace
          </FigLabel>
          <FigLabel x={418} y={318} tone="accent" i={24}>
            signed
          </FigLabel>
        </>
      }
    >
      <Line d={left} weight="strong" i={0} />
      <Line d={right} weight="mid" i={3} />
      <Sheet x={30} y={150} w={186} h={204} weight="mid" dashed i={8} />
      <Line d={text(50, 180, [146, 118, 138, 92, 146, 126, 70])} weight="faint" i={10} />
      <Sheet x={302} y={150} w={196} h={204} weight="strong" i={12} />
      <Line d={text(322, 180, [156, 134, 156, 120, 148])} weight="soft" i={14} />
      {/* the signature */}
      <Line d="M322 334H406" weight="soft" i={18} />
      <Line
        d="M326 330C332 306 342 300 341 316C340 334 334 336 340 324C346 312 352 316 352 326C356 316 364 312 364 324C370 314 378 316 376 326C384 322 392 318 402 320"
        weight="strong"
        i={20}
      />
      <Ring x={262} y={56} r={5} i={2} />
      <Line d="M84 354V390Q84 420 54 420H0" weight="strong" i={16} />
      <Pulse d="M262 0V44Q262 74 232 74H114Q84 74 84 104V390Q84 420 54 420H0" dur={8} begin={1} />
      <Pulse stay d="M262 0V44Q262 74 292 74H354Q384 74 384 104V150" dur={8} begin={5} />
    </Figure>
  );
}
