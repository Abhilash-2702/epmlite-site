import "@/styles/pages/act.css";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { still } from "@/lib/motion";
import { FigLabel, Figure } from "../figure";

// /demo: "Touch the product." The page's own line comes in from the left, and it
// is a slider: drag its knob and the four figures above it answer at once. The
// dashed lines are where they stood before.
type CssVars = CSSProperties & Record<`--${string}`, string | number>;

const W = 520;
const H = 420;
const NOW = 150;
const END = 356;
const MID = (NOW + END) / 2;
/** Where a line stands, and how far the knob can move it. */
const LINES = [
  { y: 92, gain: 92 },
  { y: 166, gain: 100 },
  { y: 240, gain: 142 },
  { y: 314, gain: 126 },
];
/** The knob's place when the page opens, and the place where nothing changes. */
const REST = 62;
const ZERO = 35;

const answer = (i: number, knob: number) =>
  Math.round((LINES[i].y - (LINES[i].gain * (knob - ZERO)) / 100) * 10) / 10;

export function WhatIfFigure({
  name,
  driver,
  results,
}: {
  /** What a screen reader calls the slider. */
  name: string;
  driver: string;
  results: [string, string, string, string];
}) {
  const [knob, setKnob] = useState(REST);
  const touched = useRef(false);

  // Once, a moment after the page opens, the knob moves up and back by itself, to
  // show that it can be moved. Never again after a touch, never while things are to stay still.
  useEffect(() => {
    if (still()) return;
    let frame = 0;
    let start = 0;
    const step = (t: number) => {
      if (touched.current) return;
      if (still()) return setKnob(REST);
      start ||= t;
      const p = Math.min((t - start) / 2200, 1);
      setKnob(Math.round((REST + 24 * Math.sin(Math.PI * p) ** 2) * 10) / 10);
      if (p < 1) frame = requestAnimationFrame(step);
    };
    const wait = window.setTimeout(() => (frame = requestAnimationFrame(step)), 1500);
    return () => {
      window.clearTimeout(wait);
      cancelAnimationFrame(frame);
    };
  }, []);

  const vars: CssVars = { "--v": knob / 100 };
  return (
    <div className="pg-whatif">
      <Figure
        w={W}
        h={H}
        labels={
          <>
            {results.map((r, i) => (
              <FigLabel key={r} x={END + 14} y={answer(i, knob) - 7}>
                {r}
              </FigLabel>
            ))}
            <FigLabel x={END + 14} y={H - 7} tone="accent">
              {driver}
            </FigLabel>
          </>
        }
      >
        <path className="pg-l pg-l-faint" d={`M ${NOW} 44 V ${H - 46}`} />
        {LINES.map(({ y }, i) => {
          const to = answer(i, knob);
          return (
            <g key={y}>
              <path className="pg-l pg-l-soft pg-before" d={`M ${NOW} ${y} H ${END}`} />
              <path
                className="pg-l pg-l-strong"
                d={`M 0 ${y} H ${NOW} C ${MID} ${y} ${MID} ${to} ${END} ${to}`}
              />
              <circle className="pg-d pg-d-strong" cx={END} cy={to} r={4} />
            </g>
          );
        })}
      </Figure>
      <input
        className="pg-range"
        style={vars}
        type="range"
        min={0}
        max={100}
        step={1}
        value={Math.round(knob)}
        aria-label={name}
        onChange={(e) => {
          touched.current = true;
          setKnob(Number(e.target.value));
        }}
        onPointerDown={() => (touched.current = true)}
      />
    </div>
  );
}
