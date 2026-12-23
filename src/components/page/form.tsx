import { useEffect, useRef } from "react";
import type { InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from "react";
import { PageHero } from "./page";

// Form parts of /try and /sign-in. The label wraps its field, so no ids are
// needed; the text inside a field is 16px, because iOS zooms the page in on
// anything smaller.

// What a browser may fill in by itself, by field name.
const AUTOFILL: Record<string, string> = {
  name: "name",
  email: "email",
  company: "organization",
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
      <input autoComplete={rest.name ? AUTOFILL[rest.name] : undefined} {...rest} />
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
 * A page whose subject is its form: the words on the left, the form (children)
 * on the right, under the words on a phone.
 */
export function FormPage({
  eyebrow,
  title,
  highlight,
  lede,
  children,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  highlight?: ReactNode;
  lede?: ReactNode;
  children: ReactNode;
}) {
  return (
    <main id="main" tabIndex={-1}>
      <PageHero
        eyebrow={eyebrow}
        title={title}
        highlight={highlight}
        lede={lede}
        panel={children}
      />
    </main>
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
