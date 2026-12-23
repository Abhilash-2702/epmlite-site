import "@/styles/pages/act.css";
import { Beat, FigLabel, Figure, Line } from "../figure";

// /pricing: "Every plan runs on its own dedicated environment". Three plans,
// three frames with the same three layers in each, and no line between them.
const LABELS = 136;
const FRAME = 120;
const GAP = 12;
const TOP = 34;
const LAYER = 48;
const SPACE = 18;
const y = (i: number) => TOP + 16 + i * (LAYER + SPACE);

export function EnvironmentsFigure({
  plans,
  layers,
}: {
  plans: string[];
  layers: [string, string, string];
}) {
  return (
    <Figure
      w={520}
      h={268}
      className="pg-envs"
      labels={
        <>
          {layers.map((l, i) => (
            <FigLabel key={l} x={0} y={y(i) + LAYER / 2} level i={i}>
              {l}
            </FigLabel>
          ))}
          {plans.map((p, k) => (
            <FigLabel
              key={p}
              x={LABELS + k * (FRAME + GAP) + FRAME / 2}
              y={TOP - 8}
              align="middle"
              tone="accent"
              i={k * 3}
            >
              {p}
            </FigLabel>
          ))}
        </>
      }
    >
      {plans.map((p, k) => {
        const x = LABELS + k * (FRAME + GAP);
        const cx = x + FRAME / 2;
        return (
          <g key={p}>
            <rect
              className="pg-env"
              x={x}
              y={TOP}
              width={FRAME}
              height={y(2) + LAYER + 16 - TOP}
              rx={10}
            />
            <Line d={`M ${cx} ${y(0) + LAYER} V ${y(2)}`} weight="mid" i={4 + k * 3} />
            {layers.map((l, i) => (
              <g key={l}>
                <rect
                  className="pg-env-layer"
                  x={x + 12}
                  y={y(i)}
                  width={FRAME - 24}
                  height={LAYER}
                  rx={6}
                />
                <circle className="pg-d pg-d-strong" cx={cx} cy={y(i) + LAYER / 2} r={3.5} />
              </g>
            ))}
            <Beat
              d={`M ${cx} ${y(0) + LAYER / 2} V ${y(2) + LAYER / 2} V ${y(0) + LAYER / 2}`}
              at={[0.3 + k * 1.1, 2.6 + k * 1.1]}
            />
          </g>
        );
      })}
    </Figure>
  );
}
