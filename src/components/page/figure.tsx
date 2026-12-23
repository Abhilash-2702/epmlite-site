import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { useMoves } from "@/lib/motion";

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
//   Pulses and Beats are not there at all when motion is paused or unwanted.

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

  // What a figure does by itself starts when it comes into view: the drawing-in of
  // a figure further down the page, and the Beats, which tell their order once
  // each time. Nothing goes on for more than five seconds (WCAG 2.2.2).
  useEffect(() => {
    const el = ref.current;
    const svg = el?.querySelector("svg");
    if (!el || !svg) return;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.classList.add("pg-in");
        if (svg.querySelector(".pg-beat")) svg.setCurrentTime(0);
      },
      { threshold: 0.4 },
    );
    seen.observe(el);
    return () => seen.disconnect();
  }, []);

  const vars: CssVars = { "--w": w, "--h": h };
  return (
    <div
      ref={ref}
      className={`pg-fig${className ? ` ${className}` : ""}`}
      style={vars}
      aria-hidden="true"
      data-words-skip
    >
      <svg
        viewBox={`0 0 ${w} ${h}`}
        preserveAspectRatio="xMidYMax meet"
        fill="none"
        focusable="false"
      >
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
  dotted = false,
}: {
  d: string;
  weight?: Weight;
  i?: number;
  still?: boolean;
  /** Not yet: planned, asked for, a draft. */
  dashed?: boolean;
  /** A direction, nothing more. */
  dotted?: boolean;
}) {
  // A dashed line cannot also draw itself with a dash offset, so it fades in.
  const broken = dashed || dotted;
  const motion = still ? "" : broken ? " pg-l-fade" : " pg-l-draw";
  const vars: CssVars = { "--i": i };
  return (
    <path
      d={d}
      className={`pg-l pg-l-${weight}${motion}${dashed ? " pg-l-dash" : ""}${dotted ? " pg-l-dot" : ""}`}
      pathLength={broken ? undefined : 1}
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
export function Ring({
  x,
  y,
  r = 5,
  i = 0,
  weight = "strong",
  dashed = false,
}: {
  x: number;
  y: number;
  r?: number;
  i?: number;
  weight?: Weight;
  /** An open place: nobody and nothing there yet. */
  dashed?: boolean;
}) {
  const vars: CssVars = { "--i": i };
  return (
    <circle
      cx={x}
      cy={y}
      r={r}
      className={`pg-ring pg-l-${weight} pg-l-fade${dashed ? " pg-l-dash" : ""}`}
      style={vars}
    />
  );
}

/** A sheet of paper or a sealed cell: a filled box, so that sheets can overlap. */
export function Sheet({
  x,
  y,
  w,
  h,
  r = 5,
  weight = "soft",
  dashed = false,
  i = 0,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  r?: number;
  weight?: Weight;
  dashed?: boolean;
  i?: number;
}) {
  const vars: CssVars = { "--i": i };
  return (
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx={r}
      className={`pg-l pg-sheet pg-l-${weight} pg-l-fade${dashed ? " pg-l-dash" : ""}`}
      style={vars}
    />
  );
}

/** A travelling pulse. Its path must end at the figure's corner, (0, h). */
export function Pulse({
  d,
  dur = 8,
  begin = 0,
  stay = false,
}: {
  d: string;
  dur?: number;
  begin?: number;
  /** Goes round inside the figure and never leaves it (a sealed cell). */
  stay?: boolean;
}) {
  const tail = useContext(TailContext);
  if (!useMoves()) return null;
  return (
    <circle r="2.5" className="pg-pulse">
      {/* Negative begin: the pulses are already spread along the lines when they appear. */}
      <animateMotion
        dur={`${dur}s`}
        begin={`${-begin}s`}
        repeatCount="indefinite"
        path={stay ? d : `${d}${tail}`}
      />
    </circle>
  );
}

/**
 * A pulse that runs once, between two moments (`at`, in seconds, both under 5).
 * All Beats of a figure share one clock, so several of them can tell an order:
 * first one line, then three, then nine. The clock starts again each time the
 * figure comes into view. A Beat stays inside the figure; use Pulse for what
 * runs on into the spine.
 */
export function Beat({ d, at, r = 2.5 }: { d: string; at: [number, number]; r?: number }) {
  const [from, to] = at;
  const time = { begin: `${from}s`, dur: `${Math.round((to - from) * 100) / 100}s` };
  if (!useMoves()) return null;
  return (
    <circle r={r} className="pg-beat" opacity="0">
      <animateMotion {...time} path={d} />
      <animate attributeName="opacity" {...time} keyTimes="0;0.08;0.92;1" values="0;1;1;0" />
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
  level = false,
  i = 0,
  children,
}: {
  x: number;
  y: number;
  align?: "start" | "middle" | "end";
  size?: "small" | "big";
  tone?: "muted" | "accent" | "alarm";
  /** The text stands centred on y instead of hanging from it: for a label at the end of a line. */
  level?: boolean;
  i?: number;
  children: ReactNode;
}) {
  const vars: CssVars = { "--x": x, "--y": y, "--i": i };
  return (
    <span
      className={`pg-fl pg-fl-${align} pg-fl-${size} pg-fl-${tone}${level ? " pg-fl-level" : ""}`}
      style={vars}
      aria-hidden="true"
    >
      {children}
    </span>
  );
}
