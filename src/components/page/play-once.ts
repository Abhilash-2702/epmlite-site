import { useEffect, useRef, useState } from "react";
import { still } from "@/lib/motion";

/**
 * A small sequence that runs once, when its top edge has come a third of the way
 * up the window.
 *
 *     const [ref, play] = usePlayOnce<HTMLDivElement>();
 *     <div ref={ref} className="pg-x" data-play={play}>
 *
 * Style the END state as the normal one. `[data-play="wait"]` is the start state
 * and `[data-play="run"]` runs the animation. "wait" is only ever set in the
 * browser, and only when things may move: without script, with reduced motion or
 * after the pause button the finished picture simply stands there.
 */
export function usePlayOnce<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [state, setState] = useState<"wait" | "run" | undefined>(undefined);

  useEffect(() => {
    const el = ref.current;
    if (!el || still() || !("IntersectionObserver" in window)) return;
    // Already in view when the page opens (a reload, a link to this section):
    // it has been seen in its end state, so it does not jump back to the start.
    if (el.getBoundingClientRect().top < window.innerHeight * 0.66) return;
    setState("wait");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setState("run");
        io.disconnect();
      },
      { rootMargin: "0px 0px -34% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return [ref, state] as const;
}
