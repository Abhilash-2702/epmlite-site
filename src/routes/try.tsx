import { useState } from "react";
import { Field, FormDone, FormPage, Message, SendButton } from "@/components/page/form";
import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/base/site-header";
import { SiteFooter } from "@/components/base/site-footer";
import { LEAD_LIMITS, submitLead } from "@/lib/lead";
import { useTurnstile } from "@/lib/turnstile";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/try")({
  head: () =>
    seo({
      title: "Try NashOS | AI-Powered Finance Automation Platform",
      description:
        "Try NashOS and experience AI-powered finance automation for planning, forecasting, financial analysis, reporting and smarter finance decisions.",
      path: "/try",
    }),
  component: Try,
});

// This form is the destination of the primary CTA in the header on every page.
// It used to submit to nothing — `onSubmit={(e) => e.preventDefault()}` with no
// field names — so every pilot request was discarded. It now posts to /api/lead
// and shows a real error if delivery fails.
function Try() {
  const [sent, setSent] = useState(false);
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
      source: "try",
      name: String(data.get("name") || ""),
      email: String(data.get("email") || ""),
      company: String(data.get("company") || ""),
      entities: String(data.get("entities") || ""),
      message: String(data.get("message") || ""),
      nash_hp: String(data.get("nash_hp") || ""),
      turnstileToken,
    });

    setSending(false);
    if (result.ok) setSent(true);
    else {
      setError(result.error);
      turnstile.reset();
    }
  }

  return (
    <div className="ns-home pg">
      <SiteHeader />
      <FormPage
        eyebrow="Pilot intake"
        title="See NashOS run on"
        highlight="your numbers."
        lede="Tell us about your finance stack. The pilot is free, on your own numbers, with no commitment."
        long
        lined
      >
        {sent ? (
          <FormDone>
            <h2>Got it, that's with us.</h2>
            <p>
              We'll come back within one business day to line up a walkthrough on your data. If it's
              urgent, write straight to <a href="mailto:admin@nashos.ai">admin@nashos.ai</a>.
            </p>
            <Link to="/" className="pg-form-back">
              <span aria-hidden="true">←</span> Back home
            </Link>
          </FormDone>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="ns-light pg-form"
            method="post"
            aria-busy={sending}
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                label="Full name"
                name="name"
                placeholder="Jane Doe"
                maxLength={LEAD_LIMITS.name}
                required
              />
              <Field
                label="Work email"
                name="email"
                type="email"
                placeholder="jane@company.com"
                maxLength={LEAD_LIMITS.email}
                required
              />
              <Field
                label="Company"
                name="company"
                placeholder="Acme Inc."
                maxLength={LEAD_LIMITS.company}
              />
              <Field
                label="Entities"
                name="entities"
                placeholder="e.g. 3"
                maxLength={LEAD_LIMITS.entities}
              />
            </div>
            <label className="pg-field">
              <span>What would you like Nash to model first?</span>
              <textarea
                name="message"
                rows={4}
                maxLength={LEAD_LIMITS.message}
                placeholder="Cash forecast, headcount plan, consolidation…"
              />
            </label>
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
            <div className="pg-form-foot">
              <SendButton sending={sending}>
                Request pilot <span aria-hidden="true">→</span>
              </SendButton>
              <Link to="/" className="pg-form-back">
                <span aria-hidden="true">←</span> Back home
              </Link>
            </div>
          </form>
        )}
      </FormPage>
      <SiteFooter closing={false} />
    </div>
  );
}
