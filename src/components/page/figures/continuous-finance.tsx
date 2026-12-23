import { Beat, Dot, FigLabel, Figure, Line } from "../figure";

// /continuous-finance: the same truth, reached in two ways. The continuous line
// is right at every moment. The batch line stands still, waits after the period
// has ended (dotted) and then jumps to where the other one was at the period end.
// The dashed line at each period end is how far behind it stands by then. Both
// start from the line that runs down the page.
const W = 480;
const H = 320;
const TOP = 16;
const PERIOD = 107;
const WAIT = 42;

const r1 = (v: number) => Math.round(v * 10) / 10;
const at = (x: number) => r1(H - (H - TOP) * (0.16 * (x / W) + 0.84 * (x / W) ** 1.55));
const ENDS = [1, 2, 3, 4].map((n) => n * PERIOD);

/** A smooth line through points of `at`, leaving the ground without a corner. */
const CONTINUOUS = (() => {
  const p = [0, 0.2, 0.4, 0.6, 0.8, 1].map((u) => [W * u, at(W * u)] as const);
  let d = `M 0 ${H}`;
  for (let i = 0; i < p.length - 1; i++) {
    const before = p[Math.max(0, i - 1)];
    const [a, b] = [p[i], p[i + 1]];
    const after = p[Math.min(p.length - 1, i + 2)];
    const c1 = [
      a[0] + (b[0] - before[0]) / (i ? 6 : 2.6),
      i ? a[1] + (b[1] - before[1]) / 6 : a[1],
    ];
    const c2 = [b[0] - (after[0] - a[0]) / 6, b[1] - (after[1] - a[1]) / 6];
    d += ` C ${[...c1, ...c2, ...b].map(r1).join(" ")}`;
  }
  return d;
})();

// One period of the batch line: level, wait, jump.
const steps = ENDS.map((end, i) => {
  const level = i ? at(ENDS[i - 1]) : H;
  return {
    from: i ? ENDS[i - 1] + WAIT : 0,
    end,
    level,
    jump: Math.min(end + WAIT, W),
    next: at(end),
  };
});
const last = steps[steps.length - 1];
const BATCH = `M 0 ${H} ${steps.map((s) => `H ${s.jump} V ${s.next}`).join(" ")} H ${W}`;

export function ContinuousFigure() {
  return (
    <Figure
      h={H}
      labels={
        <>
          <FigLabel x={300} y={at(326) - 26} align="end" tone="accent" i={12}>
            Continuous
          </FigLabel>
          <FigLabel x={372} y={last.level + 12} i={14}>
            Batch
          </FigLabel>
        </>
      }
    >
      {steps.map((s, i) => (
        <g key={s.end}>
          <Line d={`M ${s.end} ${s.next + 7} V ${s.level}`} weight="soft" dashed i={6 + i * 3} />
          <Line d={`M ${s.from} ${s.level} H ${s.end}`} i={3 + i * 4} />
          <Line d={`M ${s.end} ${s.level} H ${s.jump}`} weight="mid" dotted i={5 + i * 4} />
          <Line d={`M ${s.jump} ${s.level} V ${s.next}`} i={6 + i * 4} />
        </g>
      ))}
      <Line d={`M ${last.jump} ${last.next} H ${W}`} i={20} />
      <Line d={CONTINUOUS} weight="strong" i={3} />
      {ENDS.map((x, i) => (
        <Dot key={x} x={x} y={at(x)} r={3.5} i={6 + i * 3} />
      ))}
      <Beat d={CONTINUOUS} at={[1.4, 4]} r={3} />
      <Beat d={BATCH} at={[1.4, 4.9]} />
    </Figure>
  );
}
