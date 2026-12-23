import { still } from "@/lib/motion";
import { settle } from "@/lib/waiting";

// Smooth in-page scroll to a section by id. Not with html { scroll-behavior:
// smooth }: that rule would also animate the router's scroll reset on every
// navigation. Reduced motion jumps instead of gliding.
//
// Returns false when the target is not on this page, so the caller can let the
// browser follow the link normally (for example "/#from-q-to-d" from /pricing).
export function scrollToHash(hash: string): boolean {
  const el = document.getElementById(hash);
  if (!el) return false;
  settle();
  el.scrollIntoView({ behavior: still() ? "auto" : "smooth", block: "start" });
  // The keyboard goes along: the next Tab is the first control of that section.
  if (!el.hasAttribute("tabindex")) el.tabIndex = -1;
  el.focus({ preventScroll: true });
  // Keep the router's history state; only the hash changes.
  history.replaceState(history.state, "", `#${hash}`);
  return true;
}
