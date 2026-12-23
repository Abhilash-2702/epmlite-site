import { useState } from "react";
import { Field, FormDone, FormPage, Message, SendButton } from "@/components/page/form";
import { GateFigure } from "@/components/page/figures/gate";
import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/base/site-header";
import { SiteFooter } from "@/components/base/site-footer";
import { LEAD_LIMITS, submitLead } from "@/lib/lead";
import { useTurnstile } from "@/lib/turnstile";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/sign-in")({
  head: () =>
    seo({
      title: "Sign in to NashOS",
      description:
        "Accounts are set up by the NashOS team on your own environment. Request access and we'll set your workspace up, usually within one business day.",
      path: "/sign-in",
      // Access-request stub, not a page we want ranking for its own terms.
      noindex: true,
    }),
  component: SignIn,
});

// Sign-in is a stub: NashOS doesn't yet expose self-serve auth on the marketing
// site. Requests are emailed via /api/lead. It previously showed a success
// panel without sending anything, which lost every request.
function SignIn() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const turnstile = useTurnstile();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    setError(null);
    setSending(true);

    const data = new FormData(e.currentTarget);
    const turnstileToken = await turnstile.getToken();
    if (turnstileToken === null) {
      setSending(false);
      setError(turnstile.explain());
      return;
    }
    const result = await submitLead({
      source: "sign-in",
      email: String(data.get("email") || ""),
      nash_hp: String(data.get("nash_hp") || ""),
      turnstileToken,
    });

    setSending(false);
    if (result.ok) setSubmitted(true);
    else {
      setError(result.error);
      turnstile.reset();
    }
  }

  return (
    <div className="ns-home pg">
      <SiteHeader />
      <FormPage
        title={submitted ? "Got it." : "Sign in to NashOS"}
        lede={
          submitted
            ? undefined
            : "Accounts are set up by the NashOS team. Drop your email and we'll set you up."
        }
        figure={<GateFigure open={submitted} you="Work email" keeper="NashOS team" />}
      >
        <div>
          {!submitted ? (
            <>
              <form
                className="ns-light pg-form"
                onSubmit={handleSubmit}
                method="post"
                aria-busy={sending}
              >
                <Field
                  label="Work email"
                  name="email"
                  type="email"
                  placeholder="you@company.com"
                  maxLength={LEAD_LIMITS.email}
                  required
                />
                {/* Honeypot — hidden from users, filled by bots. */}
                <input
                  type="text"
                  name="nash_hp"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden
                  className="hidden"
                />
                {/* Cloudflare Turnstile: empty unless VITE_TURNSTILE_SITE_KEY is set. */}
                <div className="pg-form-check" ref={turnstile.containerRef} />
                {error && (
                  <p className="pg-form-error" role="alert">
                    <Message text={error} />
                  </p>
                )}
                <SendButton sending={sending}>Request access</SendButton>
                <p className="pg-form-note">
                  New to Nash? <Link to="/try">Try with your data</Link>
                </p>
              </form>
            </>
          ) : (
            <FormDone>
              <p>
                We'll be in touch shortly. In the meantime, you can{" "}
                <Link to="/try">share your data</Link> to fast-track a pilot.
              </p>
            </FormDone>
          )}
        </div>
      </FormPage>
      <SiteFooter closing={false} />
    </div>
  );
}
