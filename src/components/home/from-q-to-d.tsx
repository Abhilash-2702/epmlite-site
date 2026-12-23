import { useCallback, useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { Link } from "@tanstack/react-router";
import { Band, SectionHead } from "./band";
import { onStillChange, still } from "@/lib/motion";
import { HashLink } from "./hash-link";
import { nb } from "./nb";
import {
  AUTO_MS,
  CHIPS,
  EXAMPLES,
  LOG_MS,
  STEPS,
  TOOL_STAGGER_MS,
  TYPE_MS,
} from "./from-q-to-d-data";
import { AskPane, CommitPane, TestPane } from "./from-q-to-d-panes";

// From Q to D band (light): the Ask / Test / Commit console, ported from the
// mock-up's .loop markup and its "From Q to D console" script block. Product
// screens stay navy on the light band (.hp-console-pane.hp-navy).

export function FromQtoDBand() {
  return (
    <Band id="from-q-to-d" tone="light">
      <SectionHead
        eyebrow="From Q to D"
        title={
          <>
            Finance is about decisions.
            <br />
            <span className="hp-em">Not reports.</span>
          </>
        }
        lede="Ask. Test. Commit. One continuous loop: every saved figure recorded, every assumption explicit."
      />
      <LoopConsole />
    </Band>
  );
}

type Step = 0 | 1 | 2;

// What the console shows. `gen` counts the mock-up's renderLoop() calls: each
// one re-renders the rail and remounts the pane (restarting the typewriter,
// the timers and the step-in animation), so both are keyed by it. `prm` is
// whether motion was reduced or paused at that call.
type View = { step: Step; q: number; gen: number; prm: boolean };

// The mock-up's `loop` object: the live state that its animation frame and its
// observers read and write between renders. The auto-advance runs only while
// the tab row, where its progress shows, is on the screen, and never while the
// visitor is using the console.
type Live = {
  step: Step;
  q: number;
  /** The pointer is over the console, or keyboard focus is inside it. */
  held: boolean;
  /** The visitor clicked in the console or moved the slider: no auto-advance
   *  until the console has left the screen. */
  chosen: boolean;
  visible: boolean;
  tabsOn: boolean;
  raf: number;
  prm: boolean;
};

// When each of the three rail points lights up, in ms after the step opens: in
// time with what the pane beside it is doing.
function cues(step: Step, q: number): number[] {
  if (step === 1) return [0, 250, 700];
  if (step === 2) return [0, 2 * LOG_MS, 4 * LOG_MS];
  const { q: text, answer } = EXAMPLES[q];
  const answered = text.length * TYPE_MS + 900 + answer.tools.length * TOOL_STAGGER_MS + 400;
  return [0, answered, answered + 900];
}

function LoopConsole() {
  // The server cannot know the motion preference; it renders the mock-up's
  // starting state (Ask, first question, motion on) and the client moves on
  // from there in effects.
  const [view, setView] = useState<View>({ step: 0, q: 0, gen: 0, prm: false });
  const loopRef = useRef<HTMLDivElement>(null);
  const tabRow = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const bars = useRef<(HTMLElement | null)[]>([]);
  const uid = useId();
  const live = useRef<Live>({
    step: 0,
    q: 0,
    held: false,
    chosen: false,
    visible: false,
    tabsOn: false,
    raf: 0,
    prm: false,
  });

  // renderLoop(): stop the progress bar, empty every tab's bar, then show the
  // current step and question. Its tail, startAuto(), runs in the effect below
  // once the new rail and pane are on screen.
  const renderLoop = useCallback(() => {
    const l = live.current;
    cancelAnimationFrame(l.raf);
    bars.current.forEach((b) => {
      if (b) b.style.width = "0";
    });
    const next = { step: l.step, q: l.q, prm: l.prm };
    setView((v) => ({ ...next, gen: v.gen + 1 }));
  }, []);

  // startAuto(): fill the current tab's bar over AUTO_MS, then advance a step.
  // On phones (where the questions show in the Ask step only) finishing Commit
  // also moves on to the next question.
  const startAuto = useCallback(() => {
    const l = live.current;
    cancelAnimationFrame(l.raf);
    const bar = bars.current[l.step];
    if (l.prm || l.held || l.chosen || !l.visible || !l.tabsOn || !bar) return;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, ((t || performance.now()) - start) / AUTO_MS);
      bar.style.width = p * 100 + "%";
      if (p >= 1) {
        if (window.matchMedia("(max-width: 767px)").matches && l.step === 2) {
          l.q = (l.q + 1) % EXAMPLES.length;
        }
        l.step = ((l.step + 1) % 3) as Step;
        renderLoop();
      } else l.raf = requestAnimationFrame(tick);
    };
    tick(start);
  }, [renderLoop]);

  // The tail of every renderLoop(), the first render included.
  useEffect(() => {
    startAuto();
  }, [view.gen, startAuto]);

  // Motion reduced or paused (followed live: the step then shows its end state)
  // and the 0.12 IntersectionObserver: coming into view re-renders the step and
  // starts the bar; leaving it stops the bar where it is.
  useEffect(() => {
    const l = live.current;
    const readStill = () => {
      const now = still();
      if (now === l.prm) return;
      l.prm = now;
      renderLoop();
    };
    readStill();
    const stopListening = onStillChange(readStill);

    let io: IntersectionObserver | undefined;
    let rowIo: IntersectionObserver | undefined;
    const el = loopRef.current;
    const row = tabRow.current;
    if (!el || !row) return;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            const was = l.visible;
            l.visible = e.isIntersecting;
            if (l.visible && !was) renderLoop();
            else if (!l.visible) {
              cancelAnimationFrame(l.raf);
              l.chosen = false;
            }
          });
        },
        { threshold: 0.12 },
      );
      io.observe(el);
      // The top 100px of the window is under the fixed header.
      rowIo = new IntersectionObserver(
        (entries) => {
          l.tabsOn = entries[entries.length - 1].isIntersecting;
          if (l.tabsOn) startAuto();
          else cancelAnimationFrame(l.raf);
        },
        { threshold: 0.6, rootMargin: "-100px 0px 0px 0px" },
      );
      rowIo.observe(row);
    } else {
      l.visible = true;
      l.tabsOn = true;
      startAuto();
    }

    // In use: the pointer rests on the console (as on the System band), or
    // keyboard focus is inside it.
    const hover = window.matchMedia("(hover: hover)").matches;
    const inUse = () =>
      (hover && el.matches(":hover")) ||
      (el.contains(document.activeElement) && !!document.activeElement?.matches(":focus-visible"));
    const sync = () => {
      const held = inUse();
      if (held === l.held) return;
      l.held = held;
      if (held) cancelAnimationFrame(l.raf);
      else startAuto();
    };
    const onFocus = () => window.setTimeout(sync, 0);
    el.addEventListener("mouseenter", sync);
    el.addEventListener("mouseleave", sync);
    el.addEventListener("focusin", onFocus);
    el.addEventListener("focusout", onFocus);

    return () => {
      stopListening();
      io?.disconnect();
      rowIo?.disconnect();
      el.removeEventListener("mouseenter", sync);
      el.removeEventListener("mouseleave", sync);
      el.removeEventListener("focusin", onFocus);
      el.removeEventListener("focusout", onFocus);
      cancelAnimationFrame(l.raf);
      l.visible = false;
      l.held = false;
      l.chosen = false;
    };
  }, [renderLoop, startAuto]);

  // rest(): the visitor has taken over (any click in the console, or a move of
  // the slider). The bar stops where it is; the tour starts again when the
  // console has left the screen and comes back.
  const rest = useCallback(() => {
    const l = live.current;
    l.chosen = true;
    cancelAnimationFrame(l.raf);
  }, []);

  // goto(): a click on a tab, a question, the rail's Next / Replay button or
  // Discard. Shows that step.
  const goto = useCallback(
    (s: Step) => {
      live.current.step = s;
      rest();
      renderLoop();
    },
    [renderLoop, rest],
  );

  // Discard: the draft is dropped and the visitor is back at the test. Its button
  // goes away with the pane, so the keyboard moves to the open tab.
  const discard = () => {
    goto(1);
    tabs.current[1]?.focus({ preventScroll: true });
  };

  // Arrow keys, Home and End move between the three tabs.
  const onTabKey = (e: React.KeyboardEvent, i: number) => {
    const to =
      e.key === "ArrowRight"
        ? (i + 1) % 3
        : e.key === "ArrowLeft"
          ? (i + 2) % 3
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? 2
              : -1;
    if (to < 0) return;
    e.preventDefault();
    goto(to as Step);
    tabs.current[to]?.focus();
  };

  const s = STEPS[view.step];
  const at = cues(view.step, view.q);

  return (
    <div className="hp-loop" ref={loopRef} data-step={view.step} onClick={rest}>
      <div className="hp-loop-tabs" role="tablist" aria-label="Ask, Test, Commit" ref={tabRow}>
        {STEPS.map((t, i) => (
          <button
            key={t.n}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            id={`${uid}-tab-${i}`}
            className="hp-loop-tab"
            role="tab"
            type="button"
            aria-selected={i === view.step}
            aria-controls={`${uid}-panel`}
            tabIndex={i === view.step ? 0 : -1}
            onClick={() => goto(i as Step)}
            onKeyDown={(e) => onTabKey(e, i)}
          >
            <span className="hp-n">{t.n}</span>
            <span className="hp-l">{t.label}</span>
            <span className="hp-bar">
              <b
                ref={(el) => {
                  bars.current[i] = el;
                }}
              />
            </span>
          </button>
        ))}
      </div>
      <div
        className="hp-console"
        role="tabpanel"
        id={`${uid}-panel`}
        aria-labelledby={`${uid}-tab-${view.step}`}
      >
        {/* Above both columns; on one column, right above the answer it runs. */}
        <div className="hp-ask-bar">
          <div className="hp-ask-bar-head">
            <span className="hp-mini">Try a real question</span>
            <span className="hp-mini">Click to run ↓</span>
          </div>
          <div className="hp-ask-chips">
            {CHIPS.map((c, i) => (
              <button
                key={c.q}
                className="hp-ask-chip"
                type="button"
                aria-pressed={i === view.q && view.step === 0}
                onClick={() => {
                  live.current.q = i;
                  goto(0);
                }}
              >
                <span className="hp-arrow" aria-hidden="true">
                  →
                </span>
                <span className="hp-q">{c.q}</span>
                <span className="hp-a">{c.a}</span>
              </button>
            ))}
          </div>
        </div>
        {/* The texts enter anew with every step. The buttons under them stay the same
            elements, so "Next step" keeps the keyboard's focus. */}
        <div className="hp-console-rail">
          <div className="hp-rail-tag hp-step-in" key={`tag-${view.gen}`}>
            <span>{`${s.n} / ${s.label.toUpperCase()}`}</span>
            <i />
          </div>
          <h3 className="hp-step-in" key={`title-${view.gen}`}>
            {s.title}
          </h3>
          <p className="hp-step-in" key={`desc-${view.gen}`}>
            {s.desc}
          </p>
          <ul className="hp-bullets hp-step-in" role="list" key={`points-${view.gen}`}>
            {s.bullets.map((b, i) => (
              <li
                key={b}
                style={
                  {
                    "--hp-d": `${at[i]}ms`,
                    "--hp-t": `${(at[i + 1] ?? at[i]) - at[i]}ms`,
                  } as CSSProperties
                }
              >
                <span>{nb(b)}</span>
              </li>
            ))}
          </ul>
          <div className="hp-rail-foot">
            <div className="hp-dots">
              {STEPS.map((d, i) => (
                <i key={d.n} className={i === view.step ? "hp-on" : undefined} />
              ))}
            </div>
            <button
              className="hp-btn hp-btn-ghost hp-btn-sm"
              type="button"
              onClick={() => goto(((live.current.step + 1) % 3) as Step)}
            >
              {view.step === 2 ? (
                <>
                  Replay <span aria-hidden="true">↻</span>
                </>
              ) : (
                <>
                  Next step <span aria-hidden="true">→</span>
                </>
              )}
            </button>
          </div>
        </div>
        {/* A new element per step: a swap of content, not a shift of layout.
            The prefix keeps its key apart from the rail's, which is a number too. */}
        <div className="hp-console-pane hp-navy" key={`pane-${view.step}`}>
          {view.step === 0 ? (
            <AskPane key={view.gen} q={view.q} prm={view.prm} />
          ) : view.step === 1 ? (
            <TestPane key={view.gen} prm={view.prm} onInput={rest} />
          ) : (
            <CommitPane key={view.gen} prm={view.prm} onCommit={rest} onDiscard={discard} />
          )}
        </div>
      </div>
      <div className="hp-cta-strip">
        <p>See it run on your numbers.</p>
        <div>
          <Link to="/try" className="hp-btn hp-btn-primary">
            Try with your data <span aria-hidden="true">→</span>
          </Link>
          <HashLink hash="system" className="hp-btn hp-btn-ghost">
            See the system
          </HashLink>
        </div>
      </div>
    </div>
  );
}
