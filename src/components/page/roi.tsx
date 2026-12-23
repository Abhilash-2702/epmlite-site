import "@/styles/pages/act.css";
import { useRef, useState, type CSSProperties, type ReactNode } from "react";
import type { RoiInput, printed } from "@/lib/roi";

// /calculator. The page says "Four sliders. One number in dollars.", and this is
// that sentence as a drawing you can use: the four slider tracks are the lines,
// their right ends run together into one, and that one ends at the number.

type CssVars = CSSProperties & Record<`--${string}`, string | number>;
type Figures = ReturnType<typeof printed>;

export type Track = {
  key: keyof RoiInput;
  label: string;
  min: number;
  max: number;
  step: number;
  /** The value in words: shown beside the label and read out by a screen reader. */
  show: (v: number) => string;
};

/** Beside the number (from 1000 px): a row is 84 px high, its line runs 62 px down. As in the CSS. */
const ROW = 84;
const LINE = 62;

/** A slider drawn as a line: 44 px to touch, 3 px filled, a 24 px knob. */
export function RangeField({
  track,
  value,
  onChange,
  onTouch,
}: {
  track: Track;
  value: number;
  onChange: (v: number) => void;
  onTouch?: (on: boolean) => void;
}) {
  // A finger that scrolls the page may begin on a slider. When the browser takes it over, the value goes back.
  const before = useRef(value);
  const vars: CssVars = { "--v": (value - track.min) / (track.max - track.min) };
  return (
    <label className="pg-track" style={vars}>
      <span className="pg-track-top">
        <span className="pg-track-name">{track.label}</span>{" "}
        <span className="pg-track-val" aria-hidden="true">
          {track.show(value)}
        </span>
      </span>
      <input
        className="pg-range"
        type="range"
        name={track.key}
        min={track.min}
        max={track.max}
        step={track.step}
        value={value}
        aria-valuetext={track.show(value)}
        onChange={(e) => onChange(Number(e.target.value))}
        onFocus={() => onTouch?.(true)}
        onBlur={() => onTouch?.(false)}
        onPointerDown={() => {
          before.current = value;
          onTouch?.(true);
        }}
        onPointerUp={() => onTouch?.(false)}
        onPointerCancel={() => {
          onChange(before.current);
          onTouch?.(false);
        }}
      />
    </label>
  );
}

export function RoiInstrument({
  tracks,
  values,
  onChange,
  label,
  out,
  children,
}: {
  tracks: Track[];
  values: RoiInput;
  onChange: (values: RoiInput) => void;
  label: ReactNode;
  out: Figures;
  children: ReactNode;
}) {
  const [hot, setHot] = useState<number | null>(null);
  const h = tracks.length * ROW;
  const y = (i: number) => i * ROW + LINE;
  const mid = (y(0) + y(tracks.length - 1)) / 2;
  const count: CssVars = { "--n": tracks.length };
  const size: CssVars = { "--chars": out.headline.length };
  return (
    <div className="pg-roi" style={count}>
      <div className="pg-roi-tracks">
        {tracks.map((t, i) => (
          <RangeField
            key={t.key}
            track={t}
            value={values[t.key]}
            onChange={(v) => onChange({ ...values, [t.key]: v })}
            onTouch={(on) => setHot(on ? i : null)}
          />
        ))}
      </div>
      <svg
        className="pg-merge pg-merge-side"
        viewBox={`0 0 132 ${h}`}
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        {tracks.map((t, i) => (
          <path
            key={t.key}
            d={`M0 ${y(i)}C78 ${y(i)} 50 ${mid} 132 ${mid}`}
            className={hot === i ? "pg-hot" : undefined}
          />
        ))}
      </svg>
      <div className="pg-roi-out">
        <div className="pg-roi-head">
          <p className="ns-mini">{label}</p>{" "}
          <output className="pg-roi-num" style={size}>
            {out.headline}
          </output>
        </div>
        <p className="pg-roi-note">{children}</p>
      </div>
    </div>
  );
}

/** Where the number comes from: the bar is the total, its two parts are to scale. */
export function Ledger({
  rows,
  total,
  share,
  children,
}: {
  rows: { label: string; value: string }[];
  total: { label: string; value: string };
  /** The first row's part of the total, 0 to 1. */
  share: number;
  children: ReactNode;
}) {
  const vars: CssVars = { "--share": share };
  return (
    <div className="pg-sum">
      <div>
        <div className="pg-sum-bar" style={vars} aria-hidden="true">
          <i />
          <i />
        </div>
        <dl>
          {rows.map((r) => (
            <div key={r.label}>
              <dt>{r.label}</dt> <dd>{r.value}</dd>
            </div>
          ))}
          <div className="pg-sum-total">
            <dt>{total.label}</dt> <dd>{total.value}</dd>
          </div>
        </dl>
      </div>
      <p className="pg-sum-note">{children}</p>
    </div>
  );
}
