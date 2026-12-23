import "@/styles/pages/company.css";
import { Dot, FigLabel, Figure, Line, Pulse, Ring } from "../figure";
import { OUT, range } from "./shapes";

// /partners: "If your customers ask you for FP&A or AI-driven planning, we
// should talk." Three kinds of partners (rings), each with its customers along
// its own line, and all three lines run into one.
const X = 84;
const LINES = [
  { y: 88, r: 116, label: "Implementation partners" },
  { y: 188, r: 96, label: "Platform & data partners" },
  { y: 288, r: 76, label: "Resellers & MSPs" },
];
const CUSTOMERS = range(6, 330, 34);

export function PartnersFigure() {
  return (
    <Figure
      w={520}
      h={420}
      className="pg-fig-above"
      labels={
        <>
          <FigLabel x={511} y={32} align="end" tone="accent" i={16}>
            your customers
          </FigLabel>
          {LINES.map((t, k) => (
            <FigLabel key={t.label} x={124} y={t.y - 14} i={4 + k * 4}>
              {t.label}
            </FigLabel>
          ))}
        </>
      }
    >
      {LINES.map((t, k) => {
        const d = `M510 ${t.y}H${X + t.r}Q${X} ${t.y} ${X} ${t.y + t.r}`;
        return (
          <g key={t.y}>
            <Line d={d} weight="mid" i={k * 4 + 2} />
            {CUSTOMERS.map((x, n) => (
              <Dot key={x} x={x} y={t.y} r={3} weight="mid" i={k * 4 + n} />
            ))}
            <Ring x={X + t.r} y={t.y} r={7} i={k * 4 + 4} />
          </g>
        );
      })}
      <Line d={`M${X} ${LINES[0].y + LINES[0].r}${OUT}`} weight="strong" i={12} />
      {LINES.map((t, k) => (
        <Pulse
          key={t.y}
          d={`M${CUSTOMERS[5 - k * 2]} ${t.y}H${X + t.r}Q${X} ${t.y} ${X} ${t.y + t.r}${OUT}`}
          dur={9}
          begin={1 + k * 3}
        />
      ))}
    </Figure>
  );
}
