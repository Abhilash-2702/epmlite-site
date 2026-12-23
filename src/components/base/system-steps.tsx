import { Fragment, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { nb } from "./nb";
import { BEFORE, BEFORE_STATS, IMPACT, LEGACY, NASH, NOW, NOW_STATS } from "./system-data";

// The three bodies of the canvas on /system. The stepper (system.tsx) remounts
// the open one at a step change, at a click and when it scrolls back into view,
// so its entry animations replay and its observers start from scratch.
// The two bodies that wait are mounted too, hidden and without motion.

/* ---------- 01 Collapse ---------- */

type Flow = { d: string; len: number };

type Figure = {
  /** Bumped on every redraw: remounts the svg's children so the draw-in replays. */
  gen: number;
  W: number;
  H: number;
  /** One column: the lines run downwards, so hl/hr are the hub's top and bottom. */
  down: boolean;
  hl: number;
  hr: number;
  ins: Flow[];
  outs: Flow[];
  /** Where the lines start and end, along the direction they run. */
  top: number;
  end: number;
};

/**
 * 8 legacy modules on the left, the "8 → 5" hub in the middle, the five Nash
 * systems on the right, and an svg behind them with a curve from every box to
 * the hub and a pulse travelling along each curve. On one column (below 1024px)
 * the same eight and five lines run downwards: into the hub, and out of it.
 *
 * The curves are measured from the laid-out boxes with offsetLeft/offsetTop
 * (which ignore the boxes' own entry transforms), redrawn by a ResizeObserver
 * on the figure, and skipped when the figure is still the same size. Measured
 * after mount, so the server renders an empty svg.
 */
export function CollapseStep() {
  const boxRef = useRef<HTMLDivElement>(null);
  const hubRef = useRef<HTMLSpanElement>(null);
  const hubCellRef = useRef<HTMLDivElement>(null);
  const legacyRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const nashRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [fig, setFig] = useState<Figure | null>(null);

  useLayoutEffect(() => {
    const c = boxRef.current;
    const hubEl = hubRef.current;
    const hubCell = hubCellRef.current;
    if (!c || !hubEl || !hubCell) return;
    const legacyEls = legacyRefs.current.filter((el): el is HTMLSpanElement => !!el);
    const nashEls = nashRefs.current.filter((el): el is HTMLDivElement => !!el);
    // Position of el inside the figure, summed up the offsetParent chain.
    const off = (el: HTMLElement) => {
      let x = 0;
      let y = 0;
      let n: HTMLElement | null = el;
      while (n && n !== c) {
        x += n.offsetLeft;
        y += n.offsetTop;
        n = n.offsetParent as HTMLElement | null;
      }
      return { x, y, w: el.offsetWidth, h: el.offsetHeight };
    };
    let lastW = "";
    let gen = 0;
    const draw = () => {
      if (!c.isConnected) return;
      const W = c.offsetWidth;
      const H = c.offsetHeight;
      if (`${W}x${H}` === lastW) return;
      lastW = `${W}x${H}`;
      const hb = off(hubEl);
      if (window.innerWidth < 1024) {
        const cell = off(hubCell);
        const hx = hb.x + hb.w / 2;
        const flow = (x: number, y: number, x2: number, y2: number) => ({
          d: `M ${x} ${y} C ${x} ${(y + y2) / 2}, ${x2} ${(y + y2) / 2}, ${x2} ${y2}`,
          len: Math.ceil(Math.abs(x2 - x) + Math.abs(y2 - y) + 40),
        });
        const at = (i: number, n: number) => Math.round((W * (i + 0.5)) / n) + 0.5;
        gen += 1;
        setFig({
          gen,
          W,
          H,
          down: true,
          hl: hb.y,
          hr: hb.y + hb.h,
          ins: legacyEls.map((_, i) => flow(at(i, legacyEls.length), cell.y, hx, hb.y)),
          outs: nashEls.map((_, i) =>
            flow(hx, hb.y + hb.h, at(i, nashEls.length), cell.y + cell.h),
          ),
          top: cell.y,
          end: cell.y + cell.h,
        });
        return;
      }
      const hy = hb.y + hb.h / 2;
      const hl = hb.x;
      const hr = hb.x + hb.w;
      const ins = legacyEls.map((el) => {
        const r = off(el);
        const x = r.x + r.w;
        const y = r.y + r.h / 2;
        const mx = (x + hl) / 2;
        return {
          d: `M ${x} ${y} C ${mx} ${y}, ${mx} ${hy}, ${hl} ${hy}`,
          len: Math.ceil(Math.abs(hl - x) + Math.abs(hy - y) + 40),
        };
      });
      const outs = nashEls.map((el) => {
        const r = off(el);
        const x = r.x;
        const y = r.y + r.h / 2;
        const mx = (x + hr) / 2;
        return {
          d: `M ${hr} ${hy} C ${mx} ${hy}, ${mx} ${y}, ${x} ${y}`,
          len: Math.ceil(Math.abs(x - hr) + Math.abs(hy - y) + 40),
        };
      });
      gen += 1;
      setFig({ gen, W, H, down: false, hl, hr, ins, outs, top: 0, end: W });
    };
    draw();
    let ro: ResizeObserver | undefined;
    if ("ResizeObserver" in window) {
      ro = new ResizeObserver(draw);
      ro.observe(c);
    }
    return () => ro?.disconnect();
  }, []);

  return (
    <>
      <h3>8 disconnected modules collapse into 5 unified systems.</h3>
      <p className="ns-sub">No more handoffs between tools. One model, one source.</p>
      <div className="ns-collapse" ref={boxRef}>
        <svg aria-hidden="true" {...(fig ? { width: fig.W, height: fig.H } : {})}>
          {fig ? (
            <Fragment key={fig.gen}>
              <defs>
                <linearGradient
                  id="ns-flowIn"
                  gradientUnits="userSpaceOnUse"
                  x1="0"
                  y1={fig.down ? fig.top : 0}
                  x2={fig.down ? 0 : fig.hl}
                  y2={fig.down ? fig.hl : 0}
                >
                  <stop offset="0%" stopColor="#999999" stopOpacity=".15" />
                  <stop offset="100%" stopColor="#B5D4F8" stopOpacity=".9" />
                </linearGradient>
                <linearGradient
                  id="ns-flowOut"
                  gradientUnits="userSpaceOnUse"
                  x1={fig.down ? 0 : fig.hr}
                  y1={fig.down ? fig.hr : 0}
                  x2={fig.down ? 0 : fig.W}
                  y2={fig.down ? fig.end : 0}
                >
                  <stop offset="0%" stopColor="#B5D4F8" stopOpacity=".9" />
                  <stop offset="100%" stopColor="#999999" stopOpacity=".2" />
                </linearGradient>
              </defs>
              {fig.ins.map((f, i) => (
                <Fragment key={`in-${i}`}>
                  <path
                    d={f.d}
                    fill="none"
                    stroke="url(#ns-flowIn)"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    className="ns-flow-path"
                    style={
                      { "--ns-len": `${f.len}`, animationDelay: `${i * 90}ms` } as CSSProperties
                    }
                  />
                  <circle
                    r="3"
                    fill="#B5D4F8"
                    className="ns-flow-pulse"
                    style={{ offsetPath: `path('${f.d}')`, animationDelay: `${600 + i * 200}ms` }}
                  />
                </Fragment>
              ))}
              {fig.outs.map((f, i) => (
                <Fragment key={`out-${i}`}>
                  <path
                    d={f.d}
                    fill="none"
                    stroke="url(#ns-flowOut)"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    className="ns-flow-path"
                    style={
                      {
                        "--ns-len": `${f.len}`,
                        animationDelay: `${500 + i * 100}ms`,
                      } as CSSProperties
                    }
                  />
                  <circle
                    r="3"
                    fill="#B5D4F8"
                    className="ns-flow-pulse"
                    style={{ offsetPath: `path('${f.d}')`, animationDelay: `${1100 + i * 180}ms` }}
                  />
                </Fragment>
              ))}
            </Fragment>
          ) : null}
        </svg>
        <div className="ns-collapse-grid">
          <div>
            <div className="ns-col-label">Legacy · disconnected</div>
            <div className="ns-legacy">
              {LEGACY.map((l, i) => (
                <span
                  key={l}
                  ref={(el) => {
                    legacyRefs.current[i] = el;
                  }}
                  className="ns-merge-out"
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  {l}
                </span>
              ))}
            </div>
            <div className="ns-tags">
              <span>handoffs</span>
              <span>rebuilds</span>
              <span>sync issues</span>
            </div>
          </div>
          <div className="ns-hub-cell" ref={hubCellRef}>
            <span className="ns-hub ns-node-pop" ref={hubRef} style={{ animationDelay: "400ms" }}>
              8 → 5
            </span>
          </div>
          <div>
            <div className="ns-col-label ns-on">Nash · one system</div>
            <div className="ns-nash-grid">
              {NASH.map((n, i) => (
                <div
                  key={n}
                  ref={(el) => {
                    nashRefs.current[i] = el;
                  }}
                  // "Agentic Execution" is the highlighted one, with no mark before its name.
                  className={`ns-merge-in${i === 4 ? " ns-star" : ""}`}
                  style={{ animationDelay: `${800 + i * 120}ms` }}
                >
                  {n}
                </div>
              ))}
            </div>
            <div className="ns-tags ns-good">
              <span>one source</span>
              <span>continuous</span>
              <span>auditable</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

/* ---------- 02 Compression ---------- */

function Stats({ rows }: { rows: [string, string][] }) {
  return (
    <div className="ns-stats">
      {rows.map(([k, v]) => (
        <div key={k}>
          <div className="ns-k">{k}</div>
          <div className="ns-v">{v}</div>
        </div>
      ))}
    </div>
  );
}

/**
 * A driver change, two ways. By hand it goes through the five steps of "Before" and back
 * to the first one. In Nash it stays where it is made: one point, recomputed in place. The
 * way back draws itself when the step opens, then the straight line does (base.css). It is
 * not to scale.
 */
function TwoWays() {
  return (
    <svg className="ns-cbar-track" aria-hidden="true" focusable="false">
      <svg width="40%" height="40" viewBox="0 0 100 40" preserveAspectRatio="none">
        <path className="ns-back" d="M97.5 26C97.5 -5 2.5 -5 2.5 25" />
      </svg>
      <svg x="1%" y="25">
        <path className="ns-back ns-tip" d="M-4 -5L0 0L5.5 -3.5" />
      </svg>
      <line x1="1%" x2="39%" y1="31" y2="31" />
      {BEFORE.map((b, i) => (
        <circle key={b} cx={`${1 + i * 9.5}%`} cy="31" r="3" />
      ))}
      <line className="ns-in-place" x1="50%" x2="100%" y1="31" y2="31" pathLength={1} />
      <circle className="ns-in-place" cx="75%" cy="31" r="8" pathLength={1} />
      <circle className="ns-in-place ns-spot" cx="75%" cy="31" r="3" />
    </svg>
  );
}

export function CompressionStep() {
  return (
    <>
      <h3>
        {/* The arrow ends the first line, and the compound does not break. */}
        {"From workflows\u00a0→ "}
        {nb("intent-driven execution.")}
      </h3>
      <p className="ns-sub">
        Old way: build, model, scenario, export, rework. Nash way: ask, execute, commit.
      </p>
      <div className="ns-cbar">
        <div className="ns-cbar-top">
          <span>Driver change → recomputed model</span>
          <b>Rework → recompute</b>
        </div>
        <TwoWays />
        <div className="ns-cbar-bot">
          <span>Rework by hand</span>
          <b>Recomputed in place</b>
        </div>
      </div>
      <div className="ns-ba">
        <div className="ns-ba-card">
          <div className="ns-ba-head">
            Before · Workflows<span>Manual</span>
          </div>
          <div className="ns-flow">
            {BEFORE.map((b, i) => (
              <span key={b} className="ns-cw">
                <span className={`ns-c${i === BEFORE.length - 1 ? " ns-bad" : ""}`}>{b}</span>
                {i < BEFORE.length - 1 ? (
                  <span className="ns-ar" aria-hidden="true">
                    →
                  </span>
                ) : null}
              </span>
            ))}
          </div>
          <Stats rows={BEFORE_STATS} />
        </div>
        <div className="ns-ba-card ns-now">
          <div className="ns-ba-head">
            Now · Nash<span>One request</span>
          </div>
          {NOW.map((n, i) => (
            <div
              key={n.n}
              className="ns-nowrow ns-row-in"
              style={{ animationDelay: `${i * 120}ms` }}
            >
              <span className="ns-n">{n.n}</span>
              <span className="ns-t">{n.t}</span>
              <span className="ns-s">{n.s}</span>
            </div>
          ))}
          <Stats rows={NOW_STATS} />
        </div>
      </div>
    </>
  );
}

/* ---------- 03 Impact ---------- */

export function ImpactStep() {
  return (
    <>
      <h3>Compressed cycles. Continuous decisions.</h3>
      <p className="ns-sub">What changes when finance runs as one system.</p>
      <div className="ns-impact">
        {IMPACT.map((m, i) => (
          <div
            key={m.k}
            className="ns-impact-card ns-row-in"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <div className="ns-mini">{m.k}</div>
            <div className="ns-from">{m.from}</div>
            <div className="ns-to">
              <i aria-hidden="true">→</i>
              <b>{m.to}</b>
            </div>
            <p className="ns-note">{m.note}</p>
          </div>
        ))}
      </div>
    </>
  );
}
