import { useEffect, type RefObject } from "react";

// The left spine of each band fills as the band scrolls past. Port of the
// mock-up's paintSpine(): one rAF-throttled scroll listener for every band,
// a 120ms-debounced resize, and a repaint on window load and once the fonts
// are ready. The band's line (.hp-spine) gets --hp-p, 0..1, and so does everything
// in the band that lights up with it (data-with-line, the six systems on the
// homepage). It is not set on the band itself: a custom property is inherited, so
// the browser would work out the style of everything in the band again, every frame.
type Entry = { band: HTMLElement; targets: HTMLElement[]; last: string };
const wraps = new Map<HTMLElement, Entry>();
let ticking = false;
let resizeTimer = 0;

function paint() {
  const vh = window.innerHeight;
  // Read every position first, then write: a write between two reads makes the
  // browser lay the page out again for each band.
  const changed: Entry[] = [];
  wraps.forEach((entry, w) => {
    // Not begun or already done: the band's own box says so, without laying out what is in it.
    const b = entry.band.getBoundingClientRect();
    let p = b.top > vh * 0.55 ? 0 : 1;
    if (p && b.bottom > 0) {
      const r = w.getBoundingClientRect();
      p = Math.max(0, Math.min(1, (vh * 0.55 - r.top) / r.height));
    }
    const next = (Number.isNaN(p) ? 0 : p).toFixed(4);
    if (next === entry.last) return;
    entry.last = next;
    changed.push(entry);
  });
  for (const { targets, last } of changed) {
    for (const t of targets) t.style.setProperty("--hp-p", last);
  }
}

function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    ticking = false;
    paint();
  });
}

function onResize() {
  window.clearTimeout(resizeTimer);
  resizeTimer = window.setTimeout(paint, 120);
}

function start() {
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onResize);
  window.addEventListener("load", paint);
  document.fonts?.ready.then(() => {
    if (wraps.size) paint();
  });
}

function stop() {
  window.removeEventListener("scroll", onScroll);
  window.removeEventListener("resize", onResize);
  window.removeEventListener("load", paint);
  window.clearTimeout(resizeTimer);
}

/** Registers a band's .hp-wrap element for the spine fill. */
export function useSpineProgress(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (wraps.size === 0) start();
    const targets = [...el.querySelectorAll<HTMLElement>(":scope > .hp-spine, [data-with-line]")];
    wraps.set(el, { band: el.closest<HTMLElement>("section, footer") ?? el, targets, last: "" });
    // First paint on the next frame, shared by every band mounting now.
    onScroll();
    return () => {
      wraps.delete(el);
      targets.forEach((t) => t.style.removeProperty("--hp-p"));
      if (wraps.size === 0) stop();
    };
  }, [ref]);
}
