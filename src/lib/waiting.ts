import type { AnyRouter } from "@tanstack/react-router";
import { onStillChange } from "@/lib/motion";

// The homepage's own (.hp-*), then those of every other page.
const BANDS = ".hp-hero,.hp-band,.hp-site-footer,.pg-hero,.ns-band,.ns-site-footer";
const bands = () => [...document.querySelectorAll<HTMLElement>(BANDS)];

// 1. The first paint does not wait for the whole page.
//
// On a fresh visit only the hero and the first band are laid out before the first paint. The bands after them wait
// (content-visibility, end of styles/base.css), so the words at the top are drawn sooner.
//
// The waiting has to be short. A band that has not been laid out has a guessed height, and a screen reader does not find
// its words. So once the page has loaded and the browser has a moment, the bands are laid out one after the other, each
// in a frame of its own, and the mark <html data-waits> goes: from there on the page is laid out like any other.
//
// The mark is set by a line in the document head, before the first paint. Not when the visitor reloads, comes back, or
// follows a link to a section or to a sentence (#:~:text=, from a search result), because then the exact position counts
// at once; and not without scripts. Should the rest of the scripts never arrive, the same line ends the waiting five
// seconds after the page has loaded.

export const START_WAITING = `try{const h=document.documentElement,n=performance.getEntriesByType("navigation")[0];if(n.type==="navigate"&&!location.hash&&!n.name.includes(":~:")){h.dataset.waits="";addEventListener("load",()=>setTimeout(()=>delete h.dataset.waits,5e3))}}catch(e){}`;

/** Ends the waiting now. For a jump to a section, before the browser works out where that is. */
export function settle() {
  delete document.documentElement.dataset.waits;
}

const waits = () => document.documentElement.dataset.waits !== undefined;

/** For the root component, once: ends the waiting band by band. Returns the clean-up. */
export function settleWhenIdle(router: AnyRouter): () => void {
  let stopped = false;
  const next = () => {
    if (stopped) return;
    const band = waits() ? bands().find((b) => !b.style.contentVisibility) : undefined;
    if (band) {
      band.style.contentVisibility = "visible";
      requestAnimationFrame(() => setTimeout(next));
      return;
    }
    settle();
    bands().forEach((b) => (b.style.contentVisibility = ""));
  };
  const onLoad = () => {
    if ("requestIdleCallback" in window) window.requestIdleCallback(next, { timeout: 500 });
    else setTimeout(next, 100);
  };
  const off = router.subscribe("onBeforeRouteMount", settle);
  if (document.readyState === "complete") onLoad();
  else window.addEventListener("load", onLoad, { once: true });
  return () => {
    stopped = true;
    off();
    window.removeEventListener("load", onLoad);
  };
}

// 2. What moves out of sight stands still.
//
// The endless motions (pulses on the lines, blinking dots) keep the processor busy on every frame, also when nobody can
// see them. In a band out of sight they are paused, and go on where they stopped when it comes back. Entrances are left
// alone. What was paused is written down: while the header's pause button is on, the browser no longer lists it.

const held = new WeakMap<Element, Animation[]>();

function pauseEndless(band: Element, within: Element) {
  const endless = within
    .getAnimations({ subtree: true })
    .filter((m) => m.playState === "running" && m.effect?.getTiming().iterations === Infinity);
  if (!endless.length) return;
  endless.forEach((m) => m.pause());
  held.set(band, [...(held.get(band) ?? []), ...endless]);
}

function pauseMotion(band: Element) {
  pauseEndless(band, band);
  for (const svg of band.querySelectorAll("svg")) {
    if (svg.querySelector("animateMotion,animate")) svg.pauseAnimations();
  }
}

function resumeMotion(band: Element) {
  held.get(band)?.forEach((m) => m.playState === "paused" && m.play());
  held.delete(band);
  for (const svg of band.querySelectorAll("svg")) {
    if (svg.animationsPaused()) svg.unpauseAnimations();
  }
}

/** For the root component, once. Returns the clean-up. */
export function restOutOfSight(router: AnyRouter): () => void {
  const sight = new IntersectionObserver(
    (seen) => {
      for (const { target, isIntersecting } of seen) {
        if (target.hasAttribute("data-rests") === !isIntersecting) continue;
        target.toggleAttribute("data-rests", !isIntersecting);
        if (isIntersecting) resumeMotion(target);
        else pauseMotion(target);
      }
    },
    { rootMargin: "200px 0px" },
  );
  const watch = () => {
    sight.disconnect();
    bands().forEach((band) => sight.observe(band));
  };
  // A motion that begins in a band that is already resting.
  const onStart = (e: AnimationEvent) => {
    const el = e.target as Element;
    const band = el.closest("[data-rests]");
    if (band) pauseEndless(band, el);
  };
  // Motion was switched on again: what is out of sight stays still.
  const onSwitch = () => {
    requestAnimationFrame(() => document.querySelectorAll("[data-rests]").forEach(pauseMotion));
  };
  watch();
  const offs = [router.subscribe("onRendered", watch), onStillChange(onSwitch)];
  document.addEventListener("animationstart", onStart);
  return () => {
    offs.forEach((off) => off());
    sight.disconnect();
    document.removeEventListener("animationstart", onStart);
  };
}
