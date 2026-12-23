import "@/styles/pages/company.css";
import { Dot, FigLabel, Figure, Line, Pulse, Ring } from "../figure";

/**
 * /sitemap: the line opens into one named branch per group and one line per
 * page, so the picture has exactly as many ends as the site has pages.
 */
export function EveryPageFigure({ groups }: { groups: { name: string; pages: number }[] }) {
  const total = groups.reduce((n, g) => n + g.pages, 0);
  // Pages are spread evenly from top to bottom, with a wider step between groups.
  const step = 332 / (total - 1 + (groups.length - 1) * 2);
  let y = 14;
  const branches = groups.map(({ name, pages }) => {
    const ends = Array.from({ length: pages }, (_, i) => y + i * step);
    y += (pages + 2) * step;
    return { name, mid: (ends[0] + ends[pages - 1]) / 2, ends };
  });
  const root = { x: 74, y: 300 };
  const out = `C ${root.x - 30} ${root.y} 50 360 16 360 L 0 360`;
  const n = (v: number) => Math.round(v * 10) / 10;
  const stem = (m: number) => `M ${root.x} ${root.y} C 134 ${root.y} 134 ${n(m)} 188 ${n(m)}`;
  return (
    <Figure
      className="pg-fig-level"
      labels={branches.map((b, g) => (
        <FigLabel key={b.name} x={350} y={n(b.mid)} i={12 + g * 2}>
          {b.name}
        </FigLabel>
      ))}
    >
      {branches.map((b, g) => (
        <g key={b.name}>
          {b.ends.map((e, k) => (
            <Line
              key={k}
              d={`M 188 ${n(b.mid)} C 240 ${n(b.mid)} 240 ${n(e)} 290 ${n(e)} H 338`}
              weight="soft"
              i={8 + g * 2 + k * 0.4}
            />
          ))}
          <Line d={stem(b.mid)} weight="mid" i={4 + g} />
          <Dot x={188} y={n(b.mid)} r={3} i={7 + g} />
        </g>
      ))}
      <Line d={`M ${root.x} ${root.y} ${out}`} weight="strong" i={0} />
      <Ring x={root.x} y={root.y} i={2} />
      {branches.map((b, g) => {
        const e = b.ends[(g * 3 + 1) % b.ends.length];
        return (
          <Pulse
            key={b.name}
            d={
              `M 338 ${n(e)} H 290 C 240 ${n(e)} 240 ${n(b.mid)} 188 ${n(b.mid)}` +
              ` C 134 ${n(b.mid)} 134 ${root.y} ${root.x} ${root.y} ${out}`
            }
            dur={9}
            begin={g * 1.8}
          />
        );
      })}
    </Figure>
  );
}
