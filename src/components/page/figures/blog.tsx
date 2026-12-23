import { Figure, Line, Pulse, type Weight } from "../figure";

// /blog: "FP&A patterns. No fluff." Loose strokes at the top, pointing
// anywhere. Row by row they fall into line, until the last one is a pattern and
// the pattern is the line that leaves.
const COLS = 11;
const ROWS = 8;
const DX = 40;
const DY = 43;
const LEN = 15.5;

// A fixed list instead of Math.random(): server and browser must draw the same.
const LOOSE = [
  71, -28, 12, 88, -63, 35, -80, 54, -7, 66, -41, -52, 80, -15, 41, 74, -70, 22, -33, 85, 8, 59, 30,
  -77, 63, -9, 48, -58, 82, -22, 69, -45, 17, -66, 38, 76, -30, 57, -84, 11, 45, -72, 26, 61, 19,
  53, -61, 79, -36, 67, 5, -49, 72, -18, 40, -55, 33, -42, 60, 14, -68, 47, -25, 58, -12, 37, -50,
  24, -35, 44, -60, 29, -20, 52, -39, 18, -47,
];
const LEVELS: Weight[] = ["soft", "soft", "soft", "mid", "mid", "mid", "strong"];

const cx = (c: number) => 88 + c * DX;
const cy = (r: number) => 22 + r * DY;
const seg = (x: number, y: number, deg: number, len: number) => {
  const a = (deg * Math.PI) / 180;
  const f = (v: number) => v.toFixed(1);
  return `M${f(x - len * Math.cos(a))} ${f(y - len * Math.sin(a))}L${f(x + len * Math.cos(a))} ${f(y + len * Math.sin(a))}`;
};

export function BlogFigure() {
  // The last row is one unbroken line: up, down, up, down.
  const y = cy(ROWS - 1);
  const pattern =
    `M${cx(COLS - 1) + 20} ${y + 10}` +
    Array.from(
      { length: COLS },
      (_, k) => `L${cx(COLS - 1 - k) - 20} ${y + (k % 2 ? 10 : -10)}`,
    ).join("");
  const out = `${pattern}Q56 ${y - 12} 56 ${y + 22}V392Q56 420 28 420H0`;
  return (
    <Figure w={520} h={420}>
      {Array.from({ length: ROWS - 1 }, (_, r) => {
        const order = Math.pow(r / (ROWS - 1), 1.15); // 0 loose, 1 in line
        const d = Array.from({ length: COLS }, (_, c) => {
          const loose = LOOSE[r * COLS + c];
          const inLine = c % 2 ? 26.6 : -26.6;
          const jx = ((loose * 7) % 13) * (1 - order) * 0.9;
          const jy = ((loose * 5) % 11) * (1 - order) * 0.9;
          return seg(
            cx(c) + jx,
            cy(r) + jy,
            loose * (1 - order) + inLine * order,
            LEN * (0.72 + 0.28 * order),
          );
        }).join("");
        return <Line key={r} d={d} weight={LEVELS[r]} i={r * 3} />;
      })}
      <Line d={out} weight="strong" i={22} />
      <Pulse d={out} dur={9} begin={1} />
      <Pulse d={out} dur={9} begin={5.5} />
    </Figure>
  );
}
