import { useRef, type ReactNode } from "react";
import { useSpineProgress } from "./use-spine-progress";

export type BandTone = "navy" | "light";

/**
 * One band of a page: <section class="ns-band ns-navy|ns-light"> with its
 * .ns-wrap and the left spine whose fill tracks scroll (--ns-p). Children go
 * inside .ns-wrap, after the spine.
 */
export function Band({
  id,
  tone,
  className,
  children,
}: {
  id?: string;
  tone: BandTone;
  className?: string;
  children: ReactNode;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  useSpineProgress(wrapRef);
  return (
    <section className={`ns-band ns-${tone}${className ? ` ${className}` : ""}`} id={id}>
      <div className="ns-wrap" ref={wrapRef}>
        <div className="ns-spine" aria-hidden="true">
          <i />
        </div>
        {children}
      </div>
    </section>
  );
}

/**
 * The section head: eyebrow, headline and optional sub-line (.ns-lede) on a
 * 12-column grid. `side` is the optional right-hand slot, for a button.
 */
export function SectionHead({
  eyebrow,
  title,
  lede,
  side,
  className,
}: {
  eyebrow: ReactNode;
  title: ReactNode;
  lede?: ReactNode;
  side?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`ns-sec-head${className ? ` ${className}` : ""}`}>
      <span className="ns-eyebrow">{eyebrow}</span>
      {side ? <div className="ns-side">{side}</div> : null}
      <h2>{title}</h2>
      {lede ? <p className="ns-lede">{lede}</p> : null}
    </div>
  );
}
