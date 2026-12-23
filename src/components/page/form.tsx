import "@/styles/pages/act.css";
import { useEffect, useRef, useSyncExternalStore } from "react";
import type { InputHTMLAttributes, KeyboardEvent, ReactNode } from "react";
import { PageHero } from "./page";

// Form parts of /try and /sign-in. The label wraps its field, so no ids are
// needed; the text inside a field is 16px, because iOS zooms the page in on
// anything smaller.

// What a phone and a browser should know about a field, by its name: what they
// may fill in by themselves, which keyboard to show, what to leave alone. The
// email pattern is the rule of isStrictEmail() in api/lead.ts, so an address the
// server would refuse is caught here, while it is being typed.
const FIELD_HINTS: Record<string, InputHTMLAttributes<HTMLInputElement>> = {
  name: { autoComplete: "name", autoCapitalize: "words", enterKeyHint: "next" },
  email: {
    autoComplete: "email",
    inputMode: "email",
    autoCapitalize: "none",
    spellCheck: false,
    pattern:
      "(?=[^@]{1,64}@)[A-Za-z0-9_'+\\-]+(\\.[A-Za-z0-9_'+\\-]+)*@([A-Za-z0-9]([A-Za-z0-9\\-]{0,61}[A-Za-z0-9])?\\.)+[A-Za-z]{2,63}",
  },
  company: { autoComplete: "organization", enterKeyHint: "next" },
  entities: { inputMode: "numeric", enterKeyHint: "next" },
};

/**
 * The key of a phone's keyboard that says "next" goes to the next field. Left to
 * itself an iPhone sends the form with it, half filled. With a mouse and a real
 * keyboard Enter still sends.
 */
function toNext(e: KeyboardEvent<HTMLInputElement>) {
  const field = e.currentTarget;
  if (e.key !== "Enter" || field.enterKeyHint !== "next" || !field.form) return;
  if (!window.matchMedia("(pointer: coarse)").matches) return;
  e.preventDefault();
  const all = [...field.form.elements] as HTMLElement[];
  all[all.indexOf(field) + 1]?.focus();
}

export function Field({
  label,
  ...rest
}: { label: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="pg-field">
      <span>
        {label}
        {/* The input's own `required` says it to a screen reader. */}
        {rest.required ? <small aria-hidden="true"> required</small> : null}
      </span>
      <input onKeyDown={toNext} {...(rest.name ? FIELD_HINTS[rest.name] : undefined)} {...rest} />
    </label>
  );
}

/**
 * A page whose subject is its form.
 *
 * Without a `figure` the form stands in the figure's place, right of the words,
 * and `lined` puts it on the page's line: every field is a node, a filled field
 * lights its node, and the line runs on into the page once the form is complete.
 * With a `figure` the form stands under the words.
 */
export function FormPage({
  eyebrow,
  title,
  highlight,
  lede,
  long,
  lined = false,
  figure,
  children,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  highlight?: ReactNode;
  lede?: ReactNode;
  long?: boolean;
  lined?: boolean;
  figure?: ReactNode;
  children: ReactNode;
}) {
  const words = { eyebrow, title, highlight, lede, long };
  return (
    <main id="main" tabIndex={-1}>
      {figure ? (
        <PageHero {...words} figure={figure}>
          <div className="pg-form-under">{children}</div>
        </PageHero>
      ) : (
        <PageHero
          {...words}
          panel={lined ? <div className="pg-lined">{children}</div> : children}
        />
      )}
    </main>
  );
}

const never = () => () => {};
/** False on the server and until React has taken the page over. */
const useReady = () =>
  useSyncExternalStore(
    never,
    () => true,
    () => false,
  );

/**
 * The button that sends a form.
 *
 * Until the page's script runs, a press would make the browser send the form by
 * itself: the lead is lost and what was typed lands in the address bar. So the
 * button starts disabled. While sending it is only aria-disabled: a disabled
 * button drops the focus, and a keyboard or screen reader user with it.
 */
export function SendButton({ sending, children }: { sending: boolean; children: ReactNode }) {
  const ready = useReady();
  return (
    <button
      className="ns-btn ns-btn-primary"
      type="submit"
      disabled={!ready}
      aria-disabled={sending || undefined}
      onClick={(e) => {
        if (sending) e.preventDefault();
      }}
    >
      {sending ? "Sending…" : children}
    </button>
  );
}

/**
 * Why a form was not sent. An address in the text is a link: on a phone nobody copies
 * it. There it can also come up under the edge of the screen, so it shows itself.
 */
export function FormError({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    // In braces: newer browsers return a promise here, and React would call it as a clean-up.
    ref.current?.scrollIntoView({ block: "nearest" });
  }, []);
  const [before, address, after] = text.split(/([\w.+-]+@[\w-]+(?:\.[\w-]+)+)/);
  return (
    <p className="pg-form-error" role="alert" ref={ref}>
      {before}
      {address ? <a href={`mailto:${address}`}>{address}</a> : null}
      {after}
    </p>
  );
}

/**
 * Takes the place of a form that was sent. It takes the focus too: the button
 * that had it is gone, and a screen reader then reads the message out.
 */
export function FormDone({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.focus();
    // On /sign-in the message goes on from the headline above it. A phone's keyboard may
    // have scrolled that away, so the whole column comes back into view.
    ref.current?.closest(".pg-hero-text")?.scrollIntoView({ block: "nearest" });
  }, []);
  return (
    <div className="ns-light pg-form pg-form-done" ref={ref} tabIndex={-1} role="status">
      {children}
    </div>
  );
}
