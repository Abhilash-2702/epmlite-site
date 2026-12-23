import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

// The line figures of the inner pages.
//
// The homepage has one idea: many lines merge into one, and that line runs down
// the page as the left spine. Every inner page opens with its own figure in the
// same strokes, and the figure states that page's main fact. It always LEAVES
// at its bottom left corner, (0, h), where the hero's connecting line picks it
// up and turns it down into the spine.
//
// Rules for a figure
// - Decorative: the words beside it already say the fact, so it is aria-hidden.
// - Draw in a w x h box (default 480 x 360). The strokes scale with it.
// - Every pulse path ends at (0, h). Its last stretch along the connecting line
//   and into the spine is added here, once the hero has been measured.
// - Text goes in <FigLabel>, never in <text>: it is HTML, so it keeps its size
//   on a phone. Use only words or numbers that stand on that page.
// - It must be complete without motion. Lines draw themselves once on load;
//   pulses are hidden under reduced motion (see styles/pages.css).

const TailContext = createContext("");

type CssVars = CSSProperties & Record<`--${string}`, string | number>;

export function Figure({
  w = 480,
  h = 360,
  children,
  labels,
  className,
}: {
  w?: number;
  h?: number;
  children: ReactNode;
  labels?: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [tail, setTail] = useState("");

  // The pulses run on from the figure's corner to the spine. That distance
  // depends on the column widths, so it is measured, in figure units.
  useEffect(() => {
    const el = ref.current;
    const hero = el?.closest<HTMLElement>(".pg-hero");
    const line = hero?.querySelector<HTMLElement>(".pg-hero-line");
    if (!el || !hero || !line) return;
    const measure = () => {
      const f = el.getBoundingClientRect();
      const l = line.getBoundingClientRect();
      const s = f.width / w;
      if (!s || !l.height) return;
      const n = (v: number) => (Math.round((v / s) * 100) / 100).toString();
      const run = f.left - l.left;
      const r = Math.min(28, run);
      setTail(
        ` L ${n(-(run - r))} ${h} Q ${n(-run)} ${h} ${n(-run)} ${h + Number(n(r))}` +
          ` L ${n(-run)} ${h + Number(n(l.height))}`,
      );
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(hero);
    return () => ro.disconnect();
  }, [w, h]);

  const vars: CssVars = { "--w": w, "--h": h };
  return (
    <div
      ref={ref}
      className={`pg-fig${className ? ` ${className}` : ""}`}
      style={vars}
      aria-hidden="true"
    >
      <svg viewBox={`0 0 ${w} ${h}`} fill="none" focusable="false">
        <TailContext.Provider value={tail}>{children}</TailContext.Provider>
      </svg>
      {labels}
    </div>
  );
}

/** Line weights, faint to strong. The strong one is the line that leaves the figure. */
export type Weight = "faint" | "soft" | "mid" | "strong" | "alarm";

/**
 * One line. `i` is its place in the drawing order: each step starts 60 ms after
 * the one before. `still` skips the drawing-in.
 */
export function Line({
  d,
  weight = "soft",
  i = 0,
  still = false,
  dashed = false,
}: {
  d: string;
  weight?: Weight;
  i?: number;
  still?: boolean;
  dashed?: boolean;
}) {
  // A dashed line cannot also draw itself with a dash offset, so it fades in.
  const motion = still ? "" : dashed ? " pg-l-fade" : " pg-l-draw";
  const vars: CssVars = { "--i": i };
  return (
    <path
      d={d}
      className={`pg-l pg-l-${weight}${motion}${dashed ? " pg-l-dash" : ""}`}
      pathLength={dashed ? undefined : 1}
      style={vars}
    />
  );
}

/**
 * Division marks across a line: `n` even steps along `d`, a tick at the end of
 * each. They stand at right angles to the line wherever it runs, so a line that
 * winds is still a ruler. `from` marks only the steps from that one on.
 */
export function Ticks({
  d,
  n,
  from = 1,
  size = 9,
  weight = "soft",
  i = 0,
}: {
  d: string;
  n: number;
  from?: number;
  size?: number;
  weight?: Weight;
  i?: number;
}) {
  // A path measured as n long, stroked with dashes 1 apart and almost no length:
  // each dash is a tick as wide as the stroke.
  const t = 0.0075;
  const vars: CssVars = { "--i": i };
  return (
    <path
      d={d}
      pathLength={n}
      className={`pg-l-${weight} pg-l-fade`}
      style={{
        ...vars,
        strokeWidth: size,
        strokeDasharray: `0 ${from - t} ${Array.from({ length: n - from + 1 }, () => `${t} ${1 - t}`).join(" ")} 0`,
      }}
    />
  );
}

/** A small filled node, where lines meet. */
export function Dot({
  x,
  y,
  r = 2.5,
  i = 0,
  weight = "strong",
}: {
  x: number;
  y: number;
  r?: number;
  i?: number;
  weight?: Weight;
}) {
  const vars: CssVars = { "--i": i };
  return <circle cx={x} cy={y} r={r} className={`pg-d pg-d-${weight} pg-l-fade`} style={vars} />;
}

/** The open node of the homepage: the point where many become one. */
export function Ring({ x, y, r = 5, i = 0 }: { x: number; y: number; r?: number; i?: number }) {
  const vars: CssVars = { "--i": i };
  return <circle cx={x} cy={y} r={r} className="pg-ring pg-l-fade" style={vars} />;
}

/** A travelling pulse. Its path must end at the figure's corner, (0, h). */
export function Pulse({ d, dur = 8, begin = 0 }: { d: string; dur?: number; begin?: number }) {
  const tail = useContext(TailContext);
  return (
    <circle r="2.5" className="pg-pulse">
      {/* Negative begin: the pulses are already spread along the lines when they appear. */}
      <animateMotion
        dur={`${dur}s`}
        begin={`${-begin}s`}
        repeatCount="indefinite"
        path={`${d}${tail}`}
      />
    </circle>
  );
}

/**
 * A pulse that runs once per loop, between two moments (`at`, in seconds). Every
 * Beat with the same `dur` shares one clock, so several of them can tell an
 * order: first one line, then three, then nine. It stays inside the figure; use
 * Pulse for what runs on into the spine.
 */
export function Beat({
  d,
  dur,
  at,
  r = 2.5,
}: {
  d: string;
  dur: number;
  at: [number, number];
  r?: number;
}) {
  const n = (seconds: number, plus = 0) =>
    (Math.round(Math.min(seconds / dur + plus, 0.999) * 1000) / 1000).toString();
  const [from, to] = at;
  return (
    <circle r={r} className="pg-beat" opacity="0">
      <animateMotion
        dur={`${dur}s`}
        repeatCount="indefinite"
        calcMode="linear"
        keyPoints="0;0;1;1"
        keyTimes={`0;${n(from)};${n(to)};1`}
        path={d}
      />
      <animate
        attributeName="opacity"
        dur={`${dur}s`}
        repeatCount="indefinite"
        calcMode="linear"
        keyTimes={`0;${n(from)};${n(from, 0.012)};${n(to)};${n(to, 0.05)};1`}
        values="0;0;1;1;0;0"
      />
    </circle>
  );
}

/** A label placed in figure units. HTML, so it stays readable on a phone. */
export function FigLabel({
  x,
  y,
  align = "start",
  size = "small",
  tone = "muted",
  i = 0,
  children,
}: {
  x: number;
  y: number;
  align?: "start" | "middle" | "end";
  size?: "small" | "big";
  tone?: "muted" | "accent" | "alarm";
  i?: number;
  children: ReactNode;
}) {
  const vars: CssVars = { "--x": x, "--y": y, "--i": i };
  return (
    <span
      className={`pg-fl pg-fl-${align} pg-fl-${size} pg-fl-${tone}`}
      style={vars}
      aria-hidden="true"
    >
      {children}
    </span>
  );
}
