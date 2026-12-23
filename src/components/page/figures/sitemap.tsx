import { Dot, FigLabel, Figure, Line, Pulse, Ring } from "../figure";
import { range } from "./shapes";

// /sitemap: "Every page. One place." One short line for every page on the site,
// gathered by group, then into one. Give it the page's own groups, so the
// drawing always has as many lines as the list below it.
export function SitemapFigure({ groups }: { groups: { heading: string; count: number }[] }) {
  const total = groups.reduce((n, g) => n + g.count, 0);
  const gap = 13;
  const top = 8;
  const pitch = (396 - top - gap * (groups.length - 1)) / (total - 1 - (groups.length - 1));
  let y = top;
  const rows = groups.map((g) => {
    const from = y;
    const to = from + (g.count - 1) * pitch;
    y = to + gap;
    return { ...g, from, to, mid: (from + to) / 2 };
  });
  const ROOT = 318;
  const f = (v: number) => v.toFixed(1);
  const branch = (m: number) => `M306 ${f(m)}H258C150 ${f(m)} 84 ${f((m + ROOT) / 2)} 84 ${ROOT}`;
  const out = "V390Q84 420 54 420H0";
  return (
    <Figure
      w={520}
      h={420}
      labels={
        <>
          {rows.map((r, k) => (
            <FigLabel key={r.heading} x={296} y={r.mid - 27} align="end" i={10 + k * 2}>
              {r.heading}
            </FigLabel>
          ))}
        </>
      }
    >
      {rows.map((r, k) => (
        <g key={r.heading}>
          <Line
            d={range(r.count, r.from, pitch)
              .map((v) => `M516 ${f(v)}H306`)
              .join("")}
            weight="soft"
            i={k * 2}
          />
          {range(r.count, r.from, pitch).map((v) => (
            <Dot key={v} x={516} y={v} r={2.1} weight="mid" i={k * 2} />
          ))}
          <Line d={`M306 ${f(r.from)}V${f(r.to)}`} weight="mid" i={8 + k * 2} />
          <Line d={branch(r.mid)} weight="mid" i={10 + k * 2} />
        </g>
      ))}
      <Line d={`M84 ${ROOT}${out}`} weight="strong" i={22} />
      <Ring x={84} y={ROOT} i={22} />
      {rows.map((r, k) => (
        <Pulse
          key={r.heading}
          d={`M516 ${f(r.from + (k % 3) * pitch)}H306V${f(r.mid)}${branch(r.mid)
            .slice(1)
            .replace(/^306 [\d.]+/, "")}${out}`}
          dur={9 + k}
          begin={1 + k * 2.3}
        />
      ))}
    </Figure>
  );
}
