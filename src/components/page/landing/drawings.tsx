import "@/styles/pages/landing.css";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { Dot, FigLabel, Line, Ring, Sheet } from "../figure";

// Small drawings inside the bands of the landing pages. Each one draws what the sentence
// beside it says, with words that stand in that sentence. They carry no figures of their
// own: where the text gives no numbers, the drawing has no scale.

/**
 * Like Figure, for a place inside a paragraph: made of <span>s, which may stand in a <p>.
 * It draws itself when it comes into view.
 */
function Drawing({
  w,
  h,
  className,
  children,
  labels,
}: {
  w: number;
  h: number;
  className?: string;
  children: ReactNode;
  labels?: ReactNode;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.classList.add("pg-in");
        seen.disconnect();
      },
      { threshold: 0.6 },
    );
    seen.observe(el);
    return () => seen.disconnect();
  }, []);
  return (
    <span
      ref={ref}
      className={`pg-fig pg-ln-drawing${className ? ` ${className}` : ""}`}
      style={{ "--w": w, "--h": h } as CSSProperties}
      aria-hidden="true"
      data-words-skip
    >
      <svg viewBox={`0 0 ${w} ${h}`} fill="none" focusable="false">
        {children}
      </svg>
      {labels}
    </span>
  );
}

/**
 * "shows the runway before and after": the same money, spent faster, ends sooner.
 * `month` is the width of one month, and so sets the width of the drawing.
 */
export function RunwayDrawing({ month = 28 }: { month?: number }) {
  const w = 12 * month + 24;
  const months = Array.from({ length: 12 }, (_, i) => `M ${month * (i + 1)} 112 v 6`).join(" ");
  return (
    <Drawing
      w={w}
      h={132}
      labels={
        <>
          <span className="pg-ln-above">
            <FigLabel x={w} y={104} align="end" i={10}>
              before
            </FigLabel>
          </span>
          {/* Hangs from the line, so that it stays clear of it at every width. */}
          <span className="pg-ln-below">
            <FigLabel x={3.75 * month} y={60} align="end" tone="accent" i={16}>
              after
            </FigLabel>
          </span>
        </>
      }
    >
      <Line d={`M 0 112 H ${w} ${months}`} weight="soft" />
      <Line d={`M 0 14 L ${11 * month} 112`} weight="mid" dashed i={3} />
      <Line d={`M 0 14 L ${2 * month} 32 L ${7 * month} 112`} weight="strong" i={7} />
      <Dot x={2 * month} y={32} r={3.5} i={9} />
      <Ring x={11 * month} y={112} r={4.5} weight="mid" i={10} />
      <Ring x={7 * month} y={112} r={5} i={19} />
    </Drawing>
  );
}

/**
 * "Reconciliation on every load, not a month-end sprint": the same marks twice, all of them
 * pressed together at the end of the month, and three with each load. `named` puts the words
 * for the new way into the drawing, where the line under it does not begin with them.
 */
export function LoadsDrawing({ named = false }: { named?: boolean }) {
  const [w, h, loads, each] = [540, 132, 6, 3];
  const [then, now] = [38, h - 8];
  const mark = (x: number, y: number) => `M ${x} ${y} v -18`;
  const marks = (n: number, end: number, y: number) =>
    Array.from({ length: n }, (_, i) => mark(end - i * 7, y)).join(" ");
  const load = (i: number) => 22 + i * 102;
  return (
    <Drawing
      w={w}
      h={h}
      labels={
        <>
          <span className="pg-ln-above pg-ln-old">
            <FigLabel x={0} y={then}>
              month-end sprint
            </FigLabel>
          </span>
          {named ? (
            <span className="pg-ln-above">
              <FigLabel x={0} y={now - 20} tone="accent" i={6}>
                every load
              </FigLabel>
            </span>
          ) : null}
        </>
      }
    >
      <Line d={`M 0 ${then} H ${w}`} weight="soft" />
      <Line d={marks(loads * each, w - 1, then)} weight="mid" i={2} />
      <Line d={`M 0 ${now} H ${w}`} weight="strong" i={6} />
      {Array.from({ length: loads }, (_, i) => (
        <g key={i}>
          <Line d={marks(each, load(i) - 6, now)} weight="mid" i={8 + i * 2} />
          <Dot x={load(i)} y={now} r={4} i={9 + i * 2} />
        </g>
      ))}
    </Drawing>
  );
}

/**
 * "The variance pack, assembled from the cube", its movers "ranked by financial impact": a line
 * from the cube to every bar, and the bars in order of size. `named` as above.
 */
export function PackDrawing({ named = false }: { named?: boolean }) {
  const [w, h, start] = [540, 132, 176];
  const mid = h / 2;
  const bar = (i: number) => 9 + i * 38;
  return (
    <Drawing
      w={w}
      h={h}
      labels={
        <>
          {named ? (
            <span className="pg-ln-beside">
              <FigLabel x={w} y={bar(2)} align="end" tone="accent" i={14}>
                from the cube
              </FigLabel>
            </span>
          ) : null}
          <span className="pg-ln-beside pg-ln-old">
            <FigLabel x={w} y={bar(3)} align="end" i={14}>
              rebuilt in slides
            </FigLabel>
          </span>
        </>
      }
    >
      {/* The cube from a corner, each side cut in half. */}
      <Line
        d="M 46 14 l 45 26 v 52 l -45 26 l -45 -26 v -52 Z M 1 40 l 45 26 l 45 -26 M 46 66 v 52"
        weight="strong"
      />
      <Line
        d="M 23.5 27 l 45 26 v 52 M 68.5 27 l -45 26 v 52 M 1 66 l 45 26 l 45 -26"
        weight="soft"
        i={3}
      />
      {[w, 390, 296, 232].map((end, i) => (
        <g key={end}>
          <Line
            d={`M 91 ${mid} C 146 ${mid} 115 ${bar(i)} ${start} ${bar(i)}`}
            weight="mid"
            i={6}
          />
          <path
            d={`M ${start} ${bar(i)} H ${end}`}
            className={`pg-ln-bar pg-l-draw pg-l-${i ? "mid" : "strong"}`}
            pathLength={1}
            style={{ "--i": 12 + i * 3 } as CSSProperties}
          />
        </g>
      ))}
    </Drawing>
  );
}

/** "ranks the movers by financial impact": bars in order of size. */
export function MoversDrawing() {
  return (
    <Drawing w={440} h={92} className="pg-ln-mini">
      {[440, 292, 176, 104, 58].map((width, i) => (
        <path
          key={width}
          d={`M 0 ${10 + i * 18} H ${width}`}
          className={`pg-ln-bar pg-l-draw pg-l-${i ? "mid" : "strong"}`}
          pathLength={1}
          style={{ "--i": i * 3 } as CSSProperties}
        />
      ))}
    </Drawing>
  );
}

/** "Move HEADCOUNT_ENG from 12 to 15 ... roll through OPEX, EBITDA, and net income". */
export function DriverDrawing() {
  const ends = [14, 46, 78];
  return (
    <Drawing
      w={440}
      h={92}
      className="pg-ln-mini"
      labels={
        <>
          <span className="pg-ln-above">
            <FigLabel x={4} y={68}>
              12
            </FigLabel>
            <FigLabel x={108} y={46} tone="accent" align="middle" i={5}>
              15
            </FigLabel>
          </span>
          <span className="pg-ln-beside pg-ln-plain">
            {["OPEX", "EBITDA", "net income"].map((name, i) => (
              <FigLabel key={name} x={302} y={ends[i]} i={14 + i * 2}>
                {name}
              </FigLabel>
            ))}
          </span>
        </>
      }
    >
      <Line d="M 0 68 H 56 C 72 68 72 46 88 46 H 168" weight="strong" />
      {ends.map((y, i) => (
        <Line key={y} d={`M 168 46 C 220 46 220 ${y} 284 ${y}`} weight="mid" i={9 + i} />
      ))}
      <Ring x={168} y={46} r={4.5} i={8} />
      {ends.map((y, i) => (
        <Dot key={y} x={288} y={y} r={3} i={14 + i * 2} />
      ))}
    </Drawing>
  );
}

/** "compare them ... over a holdout window, and save the winner's forecast". */
export function HoldoutDrawing() {
  const past = "M 0 66 C 21 40 35 40 56 58 S 95 74 116 46 S 158 28 179 50 S 206 62 226 44";
  return (
    <Drawing
      w={440}
      h={92}
      className="pg-ln-mini"
      labels={
        <FigLabel x={440} y={0} align="end" i={10}>
          holdout window
        </FigLabel>
      }
    >
      <Line d="M 226 2 V 90" weight="soft" dashed i={6} />
      <Line d={past} weight="mid" />
      {["C 278 22 362 28 440 30", "C 278 50 362 78 440 86", "C 278 30 362 70 440 72"].map(
        (d, i) => (
          <Line key={d} d={`M 226 44 ${d}`} weight="soft" i={10 + i * 2} />
        ),
      )}
      <Line d="M 226 44 C 260 30 300 34 334 48 S 406 60 440 44" weight="strong" i={17} />
      <Dot x={440} y={44} r={4} i={27} />
    </Drawing>
  );
}

/** "a short chain", and at its end "a card you confirm". */
export function ChainDrawing() {
  return (
    <Drawing
      w={440}
      h={92}
      className="pg-ln-mini"
      labels={
        <>
          <span className="pg-ln-below">
            <FigLabel x={0} y={46} i={2}>
              headcount
            </FigLabel>
            <FigLabel x={182} y={46} align="middle" i={6}>
              what-if
            </FigLabel>
            <FigLabel x={282} y={46} align="middle" i={10}>
              runway
            </FigLabel>
          </span>
          <span className="pg-ln-above pg-ln-ring">
            <FigLabel x={440} y={46} align="end" tone="accent" i={18}>
              confirm
            </FigLabel>
          </span>
        </>
      }
    >
      <Line d="M 4 46 H 328" weight="strong" />
      <Line d="M 368 46 H 424" weight="strong" dashed i={15} />
      <Dot x={4} y={46} r={4} />
      <Dot x={182} y={46} r={4} i={5} />
      <Dot x={282} y={46} r={4} i={9} />
      <Sheet x={328} y={31} w={40} h={30} r={4} weight="strong" dashed i={13} />
      <Line d="M 337 42 h 22 M 337 50 h 14" weight="mid" i={14} />
      <Ring x={432} y={46} r={7} i={17} />
    </Drawing>
  );
}

/** "Multi-entity, multi-currency consolidation": many sets of books become one line. */
export function ConsolidationDrawing() {
  const books = [8, 34, 60, 86, 112];
  return (
    <Drawing w={540} h={132}>
      {books.map((y, i) => (
        <g key={y}>
          <Line d={`M 0 ${y} H 110 C 215 ${y} 215 60 306 60`} weight="mid" i={i * 2} />
          <Dot x={3} y={y} r={3} weight="mid" i={i * 2} />
        </g>
      ))}
      <Line d="M 306 60 H 536" weight="strong" i={12} />
      <Ring x={306} y={60} r={6} i={12} />
      <Dot x={536} y={60} r={3.5} i={20} />
    </Drawing>
  );
}
