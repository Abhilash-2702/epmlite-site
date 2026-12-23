import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { Band, SectionHead } from "./band";
import { onStillChange, still } from "@/lib/motion";
import { AUTO_MS, SSTEPS } from "./system-data";
import { CollapseStep, CompressionStep, ImpactStep } from "./system-steps";

// The three-step stepper beside one canvas (Collapse, Compression, Impact),
// ported from the mock-up's .sys block and the "System section" of its script.
// SystemStepper is used twice: by the homepage's System band (navy, id="system":
// the hero's "Explore Nash" scrolls there) and by /system, which puts its own
// head above the steps.
//
// Behaviour:
// - auto-advance: the connector under the open step fills over AUTO_MS, then
//   the next step opens (step 3 has no connector and simply waits AUTO_MS);
// - a click on a step opens it and ends the auto-advance for good: from then on
//   the visitor decides;
// - the pointer over the band, or keyboard focus on a step, holds the timer;
//   leaving restarts it from zero;
// - an IntersectionObserver (threshold 0.12) on the stepper and canvas: coming
//   into view rebuilds the open step and starts the timer; leaving stops it;
// - motion reduced or paused: no auto-advance (the CSS drops the animations).
//
// All three steps are always in the page, on top of each other in one grid cell:
// the canvas is as high as the highest of them and never changes its height, and
// a search engine reads all three. Only the open one is visible.
//
// Every rebuild in the mock-up (renderSys) is a bump of view.run here, which
// remounts the open step (its step-in replays, the body's animations and
// observers start over).

const BODIES = [CollapseStep, CompressionStep, ImpactStep];

function CheckMark() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
      <path d="M3 8.5L6.5 12L13 4.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** `head` stands above the steps, in their column. Without it the steps have the column to themselves. */
export function SystemStepper({ head }: { head?: ReactNode }) {
  const [view, setView] = useState({ step: 0, run: 0 });
  const sysRef = useRef<HTMLDivElement>(null);
  const connRefs = useRef<(HTMLElement | null)[]>([]);
  // The mock-up's `sys` object: mutable timer state that must not re-render.
  const ctl = useRef({
    step: 0,
    paused: false,
    chosen: false,
    visible: false,
    stepsOn: false,
    raf: 0,
    startAuto: () => {},
  });
  const stepsRef = useRef<HTMLUListElement>(null);

  // renderSys(): open `step` and rebuild it.
  const renderSys = useCallback((step: number) => {
    setView((v) => ({ step, run: v.run + 1 }));
  }, []);

  // Timer, visibility and hover wiring (the mock-up's startSysAuto, its
  // IntersectionObserver entry for #sys and its mouseenter/mouseleave on #system).
  useEffect(() => {
    const sys = ctl.current;
    const sysEl = sysRef.current;
    const bandEl = sysEl?.closest<HTMLElement>("section");
    if (!sysEl || !bandEl) return;

    const startSysAuto = () => {
      cancelAnimationFrame(sys.raf);
      if (still() || sys.paused || sys.chosen || !sys.visible || !sys.stepsOn) return;
      const start = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, ((t || performance.now()) - start) / AUTO_MS);
        connRefs.current[sys.step]?.style.setProperty("--hp-f", String(p));
        if (p >= 1) {
          sys.step = (sys.step + 1) % 3;
          renderSys(sys.step);
        } else sys.raf = requestAnimationFrame(tick);
      };
      tick(start);
    };
    sys.startAuto = startSysAuto;
    const stopListening = onStillChange(startSysAuto);

    // In use: the pointer rests on the band, or keyboard focus is inside it.
    const hover = window.matchMedia("(hover: hover)").matches;
    const sync = () => {
      const held =
        (hover && bandEl.matches(":hover")) ||
        (bandEl.contains(document.activeElement) &&
          !!document.activeElement?.matches("button:focus-visible"));
      if (held === sys.paused) return;
      sys.paused = held;
      if (held) cancelAnimationFrame(sys.raf);
      else startSysAuto();
    };
    const onFocus = () => window.setTimeout(sync, 0);
    bandEl.addEventListener("mouseenter", sync);
    bandEl.addEventListener("mouseleave", sync);
    bandEl.addEventListener("focusin", onFocus);
    bandEl.addEventListener("focusout", onFocus);

    let io: IntersectionObserver | undefined;
    let stepsIo: IntersectionObserver | undefined;
    if ("IntersectionObserver" in window && stepsRef.current) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            const w = sys.visible;
            sys.visible = e.isIntersecting;
            if (sys.visible && !w) renderSys(sys.step);
            else if (!sys.visible) {
              cancelAnimationFrame(sys.raf);
            }
          });
        },
        { threshold: 0.12 },
      );
      io.observe(sysEl);
      // As on the console: the steps advance by themselves only while the
      // stepper, where the progress shows, is on the screen. On a phone it
      // scrolls away, and nothing may move once it has.
      stepsIo = new IntersectionObserver(
        (entries) => {
          sys.stepsOn = entries[entries.length - 1].isIntersecting;
          if (sys.stepsOn) startSysAuto();
          else cancelAnimationFrame(sys.raf);
        },
        { threshold: 0.6, rootMargin: "-100px 0px 0px 0px" },
      );
      stepsIo.observe(stepsRef.current);
    } else {
      sys.visible = true;
      sys.stepsOn = true;
      startSysAuto();
    }

    return () => {
      stopListening();
      io?.disconnect();
      stepsIo?.disconnect();
      bandEl.removeEventListener("mouseenter", sync);
      bandEl.removeEventListener("mouseleave", sync);
      bandEl.removeEventListener("focusin", onFocus);
      bandEl.removeEventListener("focusout", onFocus);
      cancelAnimationFrame(sys.raf);
      sys.startAuto = () => {};
      sys.visible = false;
      sys.paused = false;
      sys.chosen = false;
    };
  }, [renderSys]);

  // Each rebuild: paintStepper(0) (connectors before the open step full, the
  // rest empty), then start the timer. Before paint, so the connectors change
  // in the same frame as the step classes.
  useLayoutEffect(() => {
    const sys = ctl.current;
    sys.step = view.step;
    connRefs.current.forEach((c, i) => c?.style.setProperty("--hp-f", i < view.step ? "1" : "0"));
    sys.startAuto();
    return () => cancelAnimationFrame(sys.raf);
  }, [view]);

  const steps = (
    <ul className="hp-stepper" role="list" ref={stepsRef}>
      {SSTEPS.map((st, i) => {
        const active = i === view.step;
        const done = i < view.step;
        return (
          <li key={st.n}>
            {i < 2 ? (
              <span className="hp-conn" aria-hidden="true">
                <b
                  ref={(el) => {
                    connRefs.current[i] = el;
                  }}
                />
              </span>
            ) : null}
            <button
              className={`hp-step-btn${done ? " hp-done" : ""}`}
              type="button"
              data-i={i}
              aria-current={active ? "step" : undefined}
              onClick={() => {
                ctl.current.chosen = true;
                renderSys(i);
              }}
            >
              <span className="hp-step-node">{done ? <CheckMark /> : st.n}</span>
              <span className="hp-step-txt">
                <span className="hp-step-lab">{st.label}</span>
                <span className="hp-step-tag">{st.tag}</span>
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );

  return (
    <div className="hp-sys" ref={sysRef}>
      {head ? (
        <div className="hp-sys-side">
          {head}
          {steps}
        </div>
      ) : (
        steps
      )}
      {/* The screen stays navy on a light band. */}
      <div className="hp-canvas hp-navy">
        <div className="hp-canvas-in">
          <div className="hp-views">
            {SSTEPS.map((st, i) => {
              const Body = BODIES[i];
              const on = i === view.step;
              const stepIn = on ? " hp-step-in" : "";
              return (
                <div
                  className={`hp-view${on ? "" : " hp-view-off"}`}
                  key={on ? `on-${i}-${view.run}` : `off-${i}`}
                >
                  <div className={`hp-canvas-head${stepIn}`}>
                    <span>{`${st.n} / ${st.label.toUpperCase()}`}</span>
                    <i />
                    <span>{st.tag}</span>
                  </div>
                  <div className={`hp-canvas-body${stepIn}`}>
                    <Body />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export function SystemBand() {
  return (
    <Band id="system" tone="navy">
      <SectionHead
        eyebrow="Architecture"
        title={
          <>
            From modules.
            <br />
            <span className="hp-em">To a system.</span>
          </>
        }
        lede="Most EPM tools sell you modules. NashOS gives you one system that operates as one."
      />
      <SystemStepper />
    </Band>
  );
}
