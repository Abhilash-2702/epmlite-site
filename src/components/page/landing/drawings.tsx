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

/** "shows the runway before and after": the same money, spent faster, ends sooner. */
export function RunwayDrawing({ className }: { className?: string }) {
  const months = Array.from({ length: 12 }, (_, i) => `M ${28 * (i + 1)} 112 v 6`).join(" ");
  return (
    <Drawing
      w={360}
      h={132}
      className={className}
      labels={
        <>
          <span className="pg-ln-above">
            <FigLabel x={360} y={104} align="end" i={10}>
              before
            </FigLabel>
          </span>
          <span className="pg-ln-above">
            <FigLabel x={128} y={104} align="end" tone="accent" i={16}>
              after
            </FigLabel>
          </span>
        </>
      }
    >
      <Line d={`M 0 112 H 360 ${months}`} weight="soft" />
      <Line d="M 0 14 L 308 112" weight="mid" dashed i={3} />
      <Line d="M 0 14 L 56 32 L 196 112" weight="strong" i={7} />
      <Dot x={56} y={32} r={3.5} i={9} />
      <Ring x={308} y={112} r={4.5} weight="mid" i={10} />
      <Ring x={196} y={112} r={5} i={16} />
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
              <FigLabel key={name} x={318} y={ends[i]} i={14 + i * 2}>
                {name}
              </FigLabel>
            ))}
          </span>
        </>
      }
    >
      <Line d="M 0 68 H 56 C 72 68 72 46 88 46 H 168" weight="strong" />
      {ends.map((y, i) => (
        <Line key={y} d={`M 168 46 C 226 46 226 ${y} 300 ${y}`} weight="mid" i={9 + i} />
      ))}
      <Ring x={168} y={46} r={4.5} i={8} />
      {ends.map((y, i) => (
        <Dot key={y} x={304} y={y} r={3} i={14 + i * 2} />
      ))}
    </Drawing>
  );
}

/** "compare them ... over a holdout window, and save the winner's forecast". */
export function HoldoutDrawing() {
  const past = "M 0 66 C 23 40 39 40 62 58 S 105 74 128 46 S 175 28 198 50 S 228 62 250 44";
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
      <Line d="M 250 2 V 90" weight="soft" dashed i={6} />
      <Line d={past} weight="mid" />
      {["C 296 22 370 28 440 30", "C 296 50 370 78 440 86", "C 296 30 370 70 440 72"].map(
        (d, i) => (
          <Line key={d} d={`M 250 44 ${d}`} weight="soft" i={10 + i * 2} />
        ),
      )}
      <Line d="M 250 44 C 280 30 316 34 346 48 S 410 60 440 44" weight="strong" i={17} />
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
            <FigLabel x={172} y={46} align="middle" i={6}>
              what-if
            </FigLabel>
            <FigLabel x={266} y={46} align="middle" i={10}>
              runway
            </FigLabel>
          </span>
          <span className="pg-ln-below pg-ln-ring">
            <FigLabel x={440} y={46} align="end" tone="accent" i={18}>
              confirm
            </FigLabel>
          </span>
        </>
      }
    >
      <Line d="M 4 46 H 314" weight="strong" />
      <Line d="M 356 46 H 408" weight="strong" dashed i={15} />
      <Dot x={4} y={46} r={4} />
      <Dot x={172} y={46} r={4} i={5} />
      <Dot x={266} y={46} r={4} i={9} />
      <Sheet x={314} y={31} w={42} h={30} r={4} weight="strong" dashed i={13} />
      <Line d="M 323 42 h 24 M 323 50 h 15" weight="mid" i={14} still />
      <Ring x={416} y={46} r={7} i={17} />
    </Drawing>
  );
}

/** "Multi-entity, multi-currency consolidation": many sets of books become one line. */
export function ConsolidationDrawing() {
  const books = [8, 34, 60, 86, 112];
  return (
    <Drawing w={360} h={132}>
      {books.map((y, i) => (
        <g key={y}>
          <Line d={`M 0 ${y} H 70 C 140 ${y} 140 60 204 60`} weight="mid" i={i * 2} />
          <Dot x={3} y={y} r={3} weight="mid" i={i * 2} />
        </g>
      ))}
      <Line d="M 204 60 H 360" weight="strong" i={12} />
      <Ring x={204} y={60} r={6} i={12} />
      <Dot x={357} y={60} r={3.5} i={20} />
    </Drawing>
  );
}
