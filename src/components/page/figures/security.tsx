import { Dot, FigLabel, Figure, Line, Pulse, Ring, Sheet } from "../figure";
import { OUT } from "./shapes";

// /security: "Every customer runs on a dedicated environment: its own database,
// its own backend service and its own web frontend." Three sealed cells with the
// same three parts. Nothing runs between them; the only line that leaves is your
// own, through the bottom of your own cell.
const PART = [96, 190, 284];
const TOP = 34;
const H = 306;

export function SecurityFigure() {
  return (
    <Figure
      w={520}
      h={420}
      labels={
        <>
          {["web frontend", "backend service", "database"].map((t, k) => (
            <FigLabel key={t} x={102} y={PART[k] - 9} i={4 + k * 3}>
              {t}
            </FigLabel>
          ))}
        </>
      }
    >
      <Sheet x={372} y={TOP} w={62} h={H} r={8} weight="soft" i={2} />
      <Sheet x={452} y={TOP} w={62} h={H} r={8} weight="faint" i={3} />
      {/* wide enough for its words on the narrowest phone */}
      <Sheet x={36} y={TOP} w={318} h={H} r={8} weight="strong" i={0} />
      {[403, 483].map((x, k) => (
        <g key={x}>
          <Line d={`M${x} ${PART[0]}V${PART[2]}`} weight={k ? "faint" : "soft"} i={8} />
          {PART.map((y) => (
            <Dot key={y} x={x} y={y} r={5} weight={k ? "faint" : "soft"} i={8} />
          ))}
          <Pulse stay d={`M${x} ${PART[0]}V${PART[2]}V${PART[0]}`} dur={7 + k} begin={1 + k} />
        </g>
      ))}
      <Line d={`M84 ${PART[0]}${OUT}`} weight="strong" i={4} />
      {PART.map((y, k) => (
        <Dot key={y} x={84} y={y} r={6} i={4 + k * 3} />
      ))}
      <Ring x={84} y={TOP + H} r={6} i={14} />
      <Pulse d={`M84 ${PART[0]}${OUT}`} dur={6} begin={1} />
      <Pulse d={`M84 ${PART[0]}${OUT}`} dur={6} begin={4} />
    </Figure>
  );
}
