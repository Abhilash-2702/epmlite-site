import { useId, useState, type CSSProperties, type ReactNode } from "react";
import { budget, group, isCost, lineOf, NOW, type LineId, type Posted } from "./model";

export type Vars = CSSProperties & Record<`--${string}`, string | number>;

/** A figure that comes from the model. When it changes it lights up once. */
export function N({ children, className }: { children: string; className?: string }) {
  const [first] = useState(children);
  const name = `fr-n${first === children ? "" : " fr-new"}${className ? ` ${className}` : ""}`;
  return (
    <span key={children} className={name}>
      {children}
    </span>
  );
}

/** Two or three views of the same thing, one at a time. */
export function Seg<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly (readonly [T, string])[];
  value: T;
  onChange: (v: T) => void;
}) {
  const name = useId();
  return (
    <fieldset className="fr-seg">
      <legend className="sr-only">{label}</legend>
      {options.map(([id, text]) => (
        <label key={id}>
          <input
            type="radio"
            name={name}
            checked={value === id}
            onChange={() => onChange(id)}
            className="sr-only"
          />
          <span>{text}</span>
        </label>
      ))}
    </fieldset>
  );
}

/** Under or over budget, in the words of the line: a cost above budget is "over". */
export function gap(line: LineId, posted: Posted) {
  const now = group(line, NOW, posted);
  const plan = budget(line);
  const diff = now - plan;
  const way =
    diff === 0
      ? "on"
      : diff > 0 === isCost(line)
        ? "under"
        : isCost(line)
          ? "over"
          : diff > 0
            ? "above"
            : "under";
  return { now, plan, diff, way };
}

/** "is" or "are", with the line's name in the middle of a sentence. */
export const being = (line: LineId) => (lineOf(line).plural ? "are" : "is");
export const upper = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export function Note({ children }: { children: ReactNode }) {
  return <p className="fr-note">{children}</p>;
}
