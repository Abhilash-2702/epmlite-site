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
      callback?: (token: string) => void;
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

export const TURNSTILE_ERROR =
  "We couldn't run our spam check in your browser. Reload the page and try again, or email admin@nashos.ai.";

/**
 * Attach `containerRef` to an empty element inside the form. The widget stays
 * invisible unless Cloudflare decides the visitor needs an interactive check.
 */
export function useTurnstile() {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);
  const token = useRef<string | null>(null);
  const waiters = useRef<((token: string | null) => void)[]>([]);

  useEffect(() => {
    if (!SITE_KEY) return;
    let cancelled = false;

    loadTurnstile()
      .then((turnstile) => {
        if (cancelled || !containerRef.current) return;
        widgetId.current = turnstile.render(containerRef.current, {
          sitekey: SITE_KEY,
          appearance: "interaction-only",
          callback: (value) => {
            token.current = value;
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
        // getToken() times out and the form shows TURNSTILE_ERROR.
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
    if (widgetId.current) window.turnstile?.reset(widgetId.current);
  }, []);

  return { containerRef, getToken, reset };
}
