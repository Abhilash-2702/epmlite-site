import "@/styles/pages/act.css";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { still } from "@/lib/motion";
import { FigLabel, Figure } from "../figure";

// /demo: "Drag the revenue / hiring sliders, see EBITDA + runway recompute". The page's
// own line comes in from the left and forks into the two sliders. Above them are the
// two answers: EBITDA as a level, runway as the way to the point where the cash line
// lands. Dashed is where things stood before, the tint is what the sliders changed.
type CssVars = CSSProperties & Record<`--${string}`, string | number>;
type Knobs = { revenue: number; hiring: number };

const W = 520;
const H = 420;
/** The tracks run from IN to END. Theirs is 92 apart: 44 px on the narrowest phone. */
const IN = 24;
const END = 388;
const UP = H - 92;
/** From here on it is a plan. */
const NOW = 120;
/** EBITDA's level, and the cash line's start, zero line and landing, as they stood before. */
const LEVEL = 82;
const CASH = 122;
const ZERO = 246;
const LAND = 240;
const LEFT = CASH + ((ZERO - CASH) * NOW) / LAND;

/** The zero line counts the time that is left. */
const MONTHS = Array.from({ length: 14 }, (_, i) => ` M ${NOW + 19 * (i + 1)} ${ZERO} v 7`).join(
  "",
);

/** Where both knobs stood before, and where they stand when the page opens. */
const BEFORE = 35;
const OPEN: Knobs = { revenue: 70, hiring: BEFORE };

const round = (n: number) => Math.round(n * 10) / 10;

function answers({ revenue, hiring }: Knobs) {
  const more = (revenue - BEFORE) / 100;
  const cost = (hiring - BEFORE) / 100;
  return {
    ebitda: round(LEVEL - 92 * more + 56 * cost),
    // Longer with revenue, shorter with every hire, and never off the drawing.
    runway: round(150 + 232 / (1 + Math.exp(0.45 - 3.4 * more + 2.8 * cost))),
  };
}

export function WhatIfFigure({
  name,
  sliders,
  results,
}: {
  /** What a screen reader calls the two sliders together. */
  name: string;
  sliders: [string, string];
  results: [string, string];
}) {
  const [knobs, setKnobs] = useState(OPEN);
  const touched = useRef(false);
  // A finger that scrolls the page may begin on a slider. When the browser takes it over, both go back.
  const before = useRef(OPEN);
  const ref = useRef<HTMLDivElement>(null);

  // Once, when the sliders have come into view, each knob moves up and back by itself, to
  // show that it can be moved. Never again after a touch, never while things are to stay still.
  useEffect(() => {
    const el = ref.current;
    if (!el || still()) return;
    let frame = 0;
    let wait = 0;
    let start = 0;
    const step = (t: number) => {
      if (touched.current) return;
      if (still()) return setKnobs(OPEN);
      start ||= t;
      const p = Math.min((t - start) / 1600, 2);
      const by = 24 * Math.sin(Math.PI * p) ** 2;
      setKnobs(
        p < 1
          ? { ...OPEN, revenue: round(OPEN.revenue + by) }
          : { ...OPEN, hiring: round(OPEN.hiring + by) },
      );
      if (p < 2) frame = requestAnimationFrame(step);
    };
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        seen.disconnect();
        wait = window.setTimeout(() => (frame = requestAnimationFrame(step)), 1200);
      },
      { threshold: 1 },
    );
    seen.observe(el.querySelector("input:last-of-type")!);
    return () => {
      seen.disconnect();
      window.clearTimeout(wait);
      cancelAnimationFrame(frame);
    };
  }, []);

  const { ebitda, runway } = answers(knobs);
  const mid = (NOW + END) / 2;
  const curve = `M ${NOW} ${LEVEL} C ${mid} ${LEVEL} ${mid} ${ebitda} ${END} ${ebitda}`;
  return (
    <div className="pg-whatif" ref={ref} role="group" aria-label={name}>
      <Figure
        w={W}
        h={H}
        labels={
          <>
            <FigLabel x={END + 14} y={ebitda} level>
              {results[0]}
            </FigLabel>
            <FigLabel x={END + 14} y={ZERO} level>
              {results[1]}
            </FigLabel>
            {sliders.map((s, i) => (
              <FigLabel key={s} x={END + 14} y={i ? H : UP} level tone="accent">
                {s}
              </FigLabel>
            ))}
          </>
        }
      >
        <path className="pg-l pg-l-faint" d={`M ${NOW} 14 V ${ZERO}`} />

        <path className="pg-whatif-by" d={`${curve} V ${LEVEL} Z`} />
        <path className="pg-l pg-l-soft pg-before" d={`M ${NOW} ${LEVEL} H ${END}`} />
        <path className="pg-l pg-l-strong" d={`M 0 ${LEVEL} H ${NOW} ${curve}`} />
        <circle className="pg-d pg-d-strong" cx={END} cy={ebitda} r={4.5} />

        <path className="pg-whatif-by" d={`M ${NOW} ${LEFT} L ${LAND} ${ZERO} H ${runway} Z`} />
        <path className="pg-l pg-l-soft" d={`M 0 ${ZERO} H ${END}${MONTHS}`} />
        <path className="pg-l pg-l-soft pg-before" d={`M ${NOW} ${LEFT} L ${LAND} ${ZERO}`} />
        <path className="pg-l pg-l-strong" d={`M 0 ${CASH} L ${NOW} ${LEFT} L ${runway} ${ZERO}`} />
        <circle className="pg-d pg-d-strong" cx={runway} cy={ZERO} r={4.5} />

        <path className="pg-l pg-l-strong" d={`M 0 ${H} H ${IN}`} />
        <path
          className="pg-l pg-l-strong"
          d={`M 0 ${H} Q 11 ${H} 11 ${H - 11} V ${UP + 11} Q 11 ${UP} 22 ${UP} H ${IN}`}
        />
      </Figure>
      {(["revenue", "hiring"] as const).map((key, i) => {
        const vars: CssVars = { "--v": knobs[key] / 100, "--before": BEFORE / 100 };
        return (
          <input
            key={key}
            className="pg-range"
            style={vars}
            type="range"
            min={0}
            max={100}
            step={1}
            value={Math.round(knobs[key])}
            aria-label={sliders[i]}
            onChange={(e) => {
              touched.current = true;
              setKnobs({ ...knobs, [key]: Number(e.target.value) });
            }}
            onPointerDown={() => {
              before.current = touched.current ? knobs : OPEN;
              touched.current = true;
            }}
            onPointerCancel={() => setKnobs(before.current)}
          />
        );
      })}
    </div>
  );
}
