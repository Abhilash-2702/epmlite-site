import "@/styles/pages/act.css";
import type { CSSProperties, ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { noBreak, noBreakDeep } from "./no-break";

type CssVars = CSSProperties & Record<`--${string}`, string | number>;

export type Plan = {
  name: string;
  price: string;
  blurb: string;
  features: string[];
  cta: string;
  to: string;
  /** How many lines run over the plan: its share of the hero's figure. */
  lines: number;
  /** The plan with a badge stands on navy. */
  badge?: string;
};

/**
 * Plans in one frame. The rows of the three columns share their lines (subgrid),
 * so names, prices and buttons stand level however long the texts are. Under
 * 760 px the plans stack in the same order.
 */
export function Plans({ items }: { items: Plan[] }) {
  return (
    <div className="pg-plans">
      {items.map((p, i) => {
        const vars: CssVars = { "--n": p.lines };
        const button = p.badge ? "pg-btn-bone" : i ? "hp-btn-ghost" : "hp-btn-primary";
        return (
          <article className={`pg-plan${p.badge ? " hp-navy pg-plan-on" : ""}`} key={p.name}>
            <div className="pg-plan-lines" style={vars} aria-hidden="true" />
            <div className="pg-plan-name">
              <h2>{p.name}</h2>
              {p.badge ? <span className="hp-badge">{p.badge}</span> : null}
            </div>
            <p className="pg-plan-blurb">{p.blurb}</p>
            <p className="pg-plan-price">{p.price}</p>
            <ul className="hp-checks" role="list">
              {p.features.map((f) => (
                <li key={f}>
                  <span>{noBreak(f)}</span>
                </li>
              ))}
            </ul>
            <Link to={p.to} className={`hp-btn ${button}`}>
              {p.cta} <span aria-hidden="true">→</span>
            </Link>
          </article>
        );
      })}
    </div>
  );
}

/** One sentence that carries a band, set large, with its drawing beside it. */
export function Statement({
  children,
  after,
  figure,
}: {
  children: ReactNode;
  after?: ReactNode;
  figure?: ReactNode;
}) {
  return (
    <div className="pg-say">
      <p className="pg-say-text">
        {noBreakDeep(children)}
        {after ? <span className="pg-say-after">{after}</span> : null}
      </p>
      {figure}
    </div>
  );
}
