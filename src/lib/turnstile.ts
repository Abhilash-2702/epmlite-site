// Cloudflare Turnstile for the lead forms: an invisible bot check that runs
// alongside the honeypot field. /api/lead verifies the token it produces.
//
// Off until VITE_TURNSTILE_SITE_KEY is set (build-time, so it needs a
// redeploy). With no key the hook renders nothing and returns no token, and the
// endpoint skips the check as long as TURNSTILE_SECRET_KEY is unset too. Set
// both together: see docs/seo-setup.md.

import { useCallback, useEffect, useRef } from "react";

const SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY as string | undefined;
const SCRIPT_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
const TOKEN_WAIT_MS = 10_000;

type TurnstileApi = {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      appearance?: "always" | "execute" | "interaction-only";
      theme?: "light" | "dark" | "auto";
      size?: "normal" | "flexible" | "compact";
      callback?: (token: string) => void;
      "before-interactive-callback"?: () => void;
      "expired-callback"?: () => void;
      "error-callback"?: () => void;
      "unsupported-callback"?: () => void;
    },
  ) => string;
  reset: (widgetId: string) => void;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

let scriptPromise: Promise<TurnstileApi> | null = null;

function loadTurnstile(): Promise<TurnstileApi> {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  scriptPromise ??= new Promise<TurnstileApi>((resolve, reject) => {
    const script = document.createElement("script");
    const failed = () => {
      // Forgotten, so that the next try asks for it again.
      scriptPromise = null;
      script.remove();
      reject(new Error("Turnstile script blocked or unreachable"));
    };
    script.src = SCRIPT_SRC;
    script.async = true;
    script.onload = () => (window.turnstile ? resolve(window.turnstile) : failed());
    script.onerror = failed;
    document.head.appendChild(script);
  });
  return scriptPromise;
}

const TURNSTILE_ERROR =
  "We couldn't run our spam check in your browser. Press the button again, or email admin@nashos.ai.";
const TURNSTILE_ASKS =
  "One step is missing: confirm in the box above that you are human, then press the button again. If the box does not let you through, email admin@nashos.ai.";

/**
 * Attach `containerRef` to an empty `.pg-form-check` inside the form. The widget
 * stays invisible unless Cloudflare decides the visitor needs an interactive
 * check; the element then carries `data-asks` and gets its room in the form. It
 * keeps that room when the check starts again, so the button stays where it is.
 */
export function useTurnstile() {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);
  const token = useRef<string | null>(null);
  const waiters = useRef<((token: string | null) => void)[]>([]);
  // The check runs by itself, its box waits for the visitor, or it gave up.
  const state = useRef<"runs" | "asks" | "failed">("runs");

  /** News from the check. A button that was pressed already gets its answer at once. */
  const report = useCallback((now: "runs" | "asks" | "failed", value: string | null) => {
    state.current = now;
    token.current = value;
    waiters.current.splice(0).forEach((resolve) => resolve(value));
  }, []);

  const start = useCallback(() => {
    if (!SITE_KEY) return;
    loadTurnstile()
      .then((turnstile) => {
        const box = containerRef.current;
        // The visitor has left the page, or the widget is there already.
        if (!box || widgetId.current) return;
        // The wide box needs 300 px, and a form on a small phone has less.
        const size = box.clientWidth < 300 ? "compact" : "flexible";
        widgetId.current = turnstile.render(box, {
          sitekey: SITE_KEY,
          appearance: "interaction-only",
          // The forms stand on a light panel, whatever theme the visitor prefers.
          theme: "light",
          size,
          "before-interactive-callback": () => {
            box.dataset.asks = size;
            report("asks", null);
          },
          callback: (value) => report("runs", value),
          "expired-callback": () => {
            token.current = null;
          },
          "error-callback": () => report("failed", null),
          "unsupported-callback": () => report("failed", null),
        });
      })
      .catch(() => report("failed", null));
  }, [report]);

  useEffect(() => {
    start();
    return () => {
      if (widgetId.current) window.turnstile?.remove(widgetId.current);
      widgetId.current = null;
    };
  }, [start]);

  /** Tokens are single-use: call after any submission that did not succeed. */
  const reset = useCallback(() => {
    token.current = null;
    state.current = "runs";
    if (widgetId.current) window.turnstile?.reset(widgetId.current);
    else start();
  }, [start]);

  /**
   * Resolves with a token, or with null as soon as it is clear that none will come:
   * explain() then says why. A check that failed before is started again first.
   * Undefined when Turnstile is off.
   */
  const getToken = useCallback(async (): Promise<string | null | undefined> => {
    if (!SITE_KEY) return undefined;
    if (token.current) return token.current;
    if (state.current === "asks") return null;
    if (state.current === "failed") reset();
    return new Promise((resolve) => {
      // Too slow for this press, but not given up: the next one takes the token of the
      // same run. A run that hangs is reported by Cloudflare's script as an error.
      const timer = setTimeout(() => report(state.current, null), TOKEN_WAIT_MS);
      const done = (value: string | null) => {
        clearTimeout(timer);
        resolve(value);
      };
      waiters.current.push(done);
    });
  }, [report, reset]);

  /** The message for a getToken() that gave null. */
  const explain = useCallback(
    () => (state.current === "asks" ? TURNSTILE_ASKS : TURNSTILE_ERROR),
    [],
  );

  return { containerRef, getToken, reset, explain };
}
