import { useSyncExternalStore } from "react";

// What moves by itself, and the visitor's switch for it: the pause button in the
// header's top bar.
//
// Paused is what a device that asks for less motion has always got on this site:
// no pulses, the stepper waits for a click, entrances show their end state. It is
// remembered on this device and holds for every page that has the button, which is
// every page except the homepage. The styles follow the attribute
// data-motion="paused" on <html> (base.css); a small script in the document head
// sets it before the first paint.

export const MOTION_KEY = "nashos-motion";

const listeners = new Set<() => void>();
let paused: boolean | undefined;

const lessMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)");

function isPaused(): boolean {
  if (paused === undefined) {
    try {
      paused = window.localStorage.getItem(MOTION_KEY) === "paused";
    } catch {
      paused = false; // storage switched off: the choice lasts until the page is left
    }
  }
  return paused;
}

export function setMotionPaused(next: boolean) {
  paused = next;
  if (next) document.documentElement.dataset.motion = "paused";
  else delete document.documentElement.dataset.motion;
  try {
    if (next) window.localStorage.setItem(MOTION_KEY, "paused");
    else window.localStorage.removeItem(MOTION_KEY);
  } catch {
    // see isPaused()
  }
  listeners.forEach((fn) => fn());
}

/** Whether things have to stay still. Only in effects and handlers: it reads window. */
export function still(): boolean {
  return isPaused() || lessMotion().matches;
}

/** Calls `fn` when still() may have changed. Returns the clean-up. */
export function onStillChange(fn: () => void): () => void {
  const mq = lessMotion();
  listeners.add(fn);
  mq.addEventListener?.("change", fn);
  return () => {
    listeners.delete(fn);
    mq.removeEventListener?.("change", fn);
  };
}

function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

export function useMotionPaused(): boolean {
  return useSyncExternalStore(subscribe, isPaused, () => false);
}

/** Whether a decoration may move by itself. False in the server's HTML, so it is only ever added. */
export function useMoves(): boolean {
  return useSyncExternalStore(
    onStillChange,
    () => !still(),
    () => false,
  );
}
