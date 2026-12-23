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
    script.src = SCRIPT_SRC;
    script.async = true;
    script.onload = () =>
      window.turnstile ? resolve(window.turnstile) : reject(new Error("Turnstile did not load"));
    script.onerror = () => {
      scriptPromise = null;
      reject(new Error("Turnstile script blocked or unreachable"));
    };
    document.head.appendChild(script);
  });
  return scriptPromise;
}

const TURNSTILE_ERROR =
  "We couldn't run our spam check in your browser. Reload the page and try again, or email admin@nashos.ai.";
const TURNSTILE_ASKS =
  "One step is missing: confirm in the box above that you are human, then press the button again.";

/**
 * Attach `containerRef` to an empty `.pg-form-check` inside the form. The widget
 * stays invisible unless Cloudflare decides the visitor needs an interactive
 * check; the element then carries `data-asks` and gets its room in the form.
 */
export function useTurnstile() {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);
  const token = useRef<string | null>(null);
  const waiters = useRef<((token: string | null) => void)[]>([]);
  // True while the widget shows its box and waits for the visitor.
  const asks = useRef(false);

  useEffect(() => {
    if (!SITE_KEY) return;
    let cancelled = false;

    loadTurnstile()
      .then((turnstile) => {
        const box = containerRef.current;
        if (cancelled || !box) return;
        widgetId.current = turnstile.render(box, {
          sitekey: SITE_KEY,
          appearance: "interaction-only",
          // The forms stand on a light panel, whatever theme the visitor prefers.
          theme: "light",
          // The wide box needs 300 px, and a form on a small phone has less.
          size: box.clientWidth < 300 ? "compact" : "flexible",
          "before-interactive-callback": () => {
            asks.current = true;
            box.dataset.asks = "";
            // The button may have been pressed already: say at once what is missing.
            waiters.current.splice(0).forEach((resolve) => resolve(null));
          },
          callback: (value) => {
            token.current = value;
            asks.current = false;
            waiters.current.splice(0).forEach((resolve) => resolve(value));
          },
          "expired-callback": () => {
            token.current = null;
          },
          "error-callback": () => {
            token.current = null;
          },
        });
      })
      .catch(() => {
        // getToken() times out and explain() says so.
      });

    return () => {
      cancelled = true;
      if (widgetId.current) window.turnstile?.remove(widgetId.current);
      widgetId.current = null;
    };
  }, []);

  /** Resolves with a token, or null if none arrives in time. Undefined when Turnstile is off. */
  const getToken = useCallback(async (): Promise<string | null | undefined> => {
    if (!SITE_KEY) return undefined;
    if (token.current) return token.current;
    if (asks.current) return null;
    return new Promise((resolve) => {
      const timer = setTimeout(() => {
        waiters.current = waiters.current.filter((w) => w !== done);
        resolve(null);
      }, TOKEN_WAIT_MS);
      const done = (value: string | null) => {
        clearTimeout(timer);
        resolve(value);
      };
      waiters.current.push(done);
    });
  }, []);

  /** Tokens are single-use: call after any submission that did not succeed. */
  const reset = useCallback(() => {
    token.current = null;
    asks.current = false;
    delete containerRef.current?.dataset.asks;
    if (widgetId.current) window.turnstile?.reset(widgetId.current);
  }, []);

  /**
   * The message for a getToken() that gave null. A box that waits for the visitor
   * stays as it is; after any other failure the check starts again.
   */
  const explain = useCallback(() => {
    if (asks.current) return TURNSTILE_ASKS;
    reset();
    return TURNSTILE_ERROR;
  }, [reset]);

  return { containerRef, getToken, reset, explain };
}
