import type { InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from "react";

// Form parts of /try and /sign-in. The label wraps its field, so no ids are
// needed; the text inside a field is 16px, because iOS zooms the page in on
// anything smaller.

export function Field({
  label,
  ...rest
}: { label: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="pg-field">
      <span>{label}</span>
      <input {...rest} />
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

export function FormError({ children }: { children: ReactNode }) {
  return (
    <p className="pg-form-error" role="alert">
      {children}
    </p>
  );
}
