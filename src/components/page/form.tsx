import "@/styles/pages/act.css";
import { useEffect, useRef, useSyncExternalStore } from "react";
import type { InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from "react";
import { PageHero } from "./page";

// Form parts of /try and /sign-in. The label wraps its field, so no ids are
// needed; the text inside a field is 16px, because iOS zooms the page in on
// anything smaller.

// What a phone and a browser should know about a field, by its name: what they
// may fill in by themselves, which keyboard to show, what to leave alone. The
// email pattern is the rule of isStrictEmail() in api/lead.ts (pull request 7),
// so an address the server would refuse is caught here, while it is being typed.
const FIELD_HINTS: Record<string, InputHTMLAttributes<HTMLInputElement>> = {
  name: { autoComplete: "name", autoCapitalize: "words", enterKeyHint: "next" },
  email: {
    autoComplete: "email",
    inputMode: "email",
    autoCapitalize: "none",
    spellCheck: false,
    pattern:
      "[A-Za-z0-9_'+\\-]+(\\.[A-Za-z0-9_'+\\-]+)*@([A-Za-z0-9]([A-Za-z0-9\\-]{0,61}[A-Za-z0-9])?\\.)+[A-Za-z]{2,63}",
  },
  company: { autoComplete: "organization", enterKeyHint: "next" },
  entities: { inputMode: "numeric", enterKeyHint: "next" },
};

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
      <input {...(rest.name ? FIELD_HINTS[rest.name] : undefined)} {...rest} />
    </label>
  );
}

export function TextField({
  label,
  ...rest
}: { label: string } & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <label className="pg-field">
      <span>{label}</span>
      <textarea {...rest} />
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
      className="hp-btn hp-btn-primary"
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

/** A message from the server. An address in it is a link: on a phone nobody copies it. */
export function Message({ text }: { text: string }) {
  const [before, address, after] = text.split(/([\w.+-]+@[\w-]+(?:\.[\w-]+)+)/);
  return (
    <>
      {before}
      {address ? <a href={`mailto:${address}`}>{address}</a> : null}
      {after}
    </>
  );
}

/**
 * Takes the place of a form that was sent. It takes the focus too: the button
 * that had it is gone, and a screen reader then reads the message out.
 */
export function FormDone({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => ref.current?.focus(), []);
  return (
    <div className="hp-light pg-form pg-form-done" ref={ref} tabIndex={-1} role="status">
      {children}
    </div>
  );
}
