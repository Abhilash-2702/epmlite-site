import { Dot, Figure, Line, Pulse, Ring } from "../figure";

/**
 * /sitemap: the line opens into one branch per group and one line per page, so
 * the picture has exactly as many ends as the site has pages.
 */
export function EveryPageFigure({ groups }: { groups: number[] }) {
  const total = groups.reduce((n, g) => n + g, 0);
  // Pages are spread evenly from top to bottom, with a wider step between groups.
  const step = 332 / (total - 1 + (groups.length - 1) * 1.6);
  let y = 14;
  const branches = groups.map((n) => {
    const ends = Array.from({ length: n }, (_, i) => y + i * step);
    y += (n + 1.6) * step;
    return { mid: (ends[0] + ends[n - 1]) / 2, ends };
  });
  const root = { x: 96, y: 300 };
  const out = `C ${root.x - 40} ${root.y} 62 360 24 360 L 0 360`;
  const n = (v: number) => Math.round(v * 10) / 10;
  const stem = (m: number) => `M ${root.x} ${root.y} C 176 ${root.y} 176 ${n(m)} 250 ${n(m)}`;
  return (
    <Figure>
      {branches.map((b, g) => (
        <g key={g}>
          {b.ends.map((e, k) => (
            <Line
              key={k}
              d={`M 250 ${n(b.mid)} C 318 ${n(b.mid)} 318 ${n(e)} 380 ${n(e)} H 472`}
              weight="soft"
              i={8 + g * 2 + k * 0.4}
            />
          ))}
          <Line d={stem(b.mid)} weight="mid" i={4 + g} />
          <Dot x={250} y={n(b.mid)} r={3} i={7 + g} />
        </g>
      ))}
      <Line d={`M ${root.x} ${root.y} ${out}`} weight="strong" i={0} />
      <Ring x={root.x} y={root.y} i={2} />
      {branches.map((b, g) => {
        const e = b.ends[(g * 3 + 1) % b.ends.length];
        return (
          <Pulse
            key={g}
            d={
              `M 472 ${n(e)} H 380 C 318 ${n(e)} 318 ${n(b.mid)} 250 ${n(b.mid)}` +
              ` C 176 ${n(b.mid)} 176 ${root.y} ${root.x} ${root.y} ${out}`
            }
            dur={9}
            begin={g * 1.8}
          />
        );
      })}
    </Figure>
  );
}
