import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronRight } from "lucide-react";
import { SiteHeader } from "@/components/base/site-header";
import { SiteFooter } from "@/components/base/site-footer";
import type { Crumb } from "@/lib/seo";
import { noBreak } from "./no-break";
import { Related } from "./related";

/**
 * The outer frame of every inner page: header, main and footer as separate
 * landmarks. `ns-home` switches on the shared design system (tokens, element
 * rules) from styles/base.css; `pg` switches on styles/pages.css.
 */
export function Page({ children }: { children: ReactNode }) {
  return (
    <div className="ns-home pg">
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        {children}
        <Related />
      </main>
      <SiteFooter />
    </div>
  );
}

export type CtaLink = { label: string; to?: string; href?: string };

/** The site's button. Only the primary one carries an arrow, as in the homepage hero. */
export function Cta({
  label,
  to,
  href,
  variant = "primary",
}: CtaLink & { variant?: "primary" | "ghost" }) {
  const className = `ns-btn ns-btn-${variant}`;
  const body = (
    <>
      {label}
      {variant === "primary" ? <ArrowRight className="ns-ic" aria-hidden="true" /> : null}
    </>
  );
  return href ? (
    <a href={href} className={className}>
      {body}
    </a>
  ) : (
    <Link to={to as string} className={className}>
      {body}
    </Link>
  );
}

/**
 * The visible trail. The matching BreadcrumbList schema comes from
 * seo({ breadcrumbs }) in the route's head(): give both the same array so they
 * cannot drift. Home is prepended here exactly as it is in the schema.
 */
function Crumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="pg-crumbs">
      <ol role="list">
        <li>
          <Link to="/">Home</Link>
        </li>
        {items.map((c, i) => (
          <li key={c.name}>
            <ChevronRight className="ns-ic" aria-hidden="true" />
            {i === items.length - 1 ? (
              <span aria-current="page">{c.name}</span>
            ) : c.path ? (
              <Link to={c.path}>{c.name}</Link>
            ) : (
              <span>{c.name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/**
 * The top of every inner page.
 *
 * `figure` is the page's own line figure (components/page/figures). It sits at
 * the right on wide screens and under the buttons on a phone, and its line
 * leaves through `.pg-hero-line` into the spine.
 *
 * `title` + `highlight` are the h1. `subtitle` is a second line OUTSIDE the h1:
 * pages whose h1 must stay an exact keyword phrase use it for their brand line.
 */
export function PageHero({
  crumbs,
  eyebrow,
  title,
  highlight,
  subtitle,
  lede,
  primaryCta,
  secondaryCta,
  figure,
  panel,
  long = false,
  children,
}: {
  crumbs?: Crumb[];
  eyebrow?: ReactNode;
  title: ReactNode;
  highlight?: ReactNode;
  subtitle?: ReactNode;
  lede?: ReactNode;
  primaryCta?: CtaLink;
  secondaryCta?: CtaLink;
  figure?: ReactNode;
  /** Something to use, instead of a figure: a form, a calculator. The line starts at its side. */
  panel?: ReactNode;
  /** A long sentence as the h1: one size smaller. */
  long?: boolean;
  /** Anything that belongs under the buttons (a note, a small form). */
  children?: ReactNode;
}) {
  return (
    <section
      className={`pg-hero ns-navy${panel ? " pg-hero-with" : figure ? "" : " pg-hero-plain"}`}
    >
      <div className="ns-hero-grid" aria-hidden="true" />
      <div className="ns-wrap pg-hero-in">
        <div className="pg-hero-text">
          {crumbs?.length ? <Crumbs items={crumbs} /> : null}
          {eyebrow ? <span className="ns-eyebrow">{eyebrow}</span> : null}
          <h1 className={long ? "pg-h1-long" : undefined}>
            {/* The space keeps the two parts apart where line breaks are dropped: search results,
                screen readers, copied text. It has to be inside the string: a space of its own
                between two elements is left out of the name that screen readers get. */}
            {noBreak(typeof title === "string" && highlight ? `${title} ` : title)}
            {typeof title !== "string" && highlight ? " " : null}
            {highlight ? (
              <>
                {typeof title === "string" &&
                typeof highlight === "string" &&
                title.length + highlight.length < 20 ? (
                  // "Terms of Service.", "Privacy Policy.": one line, not two.
                  <span className="ns-em pg-em-in">{highlight}</span>
                ) : (
                  <>
                    <br />
                    <span className="ns-em">{noBreak(highlight)}</span>
                  </>
                )}
              </>
            ) : null}
          </h1>
          {subtitle ? <p className="pg-hero-sub">{noBreak(subtitle)}</p> : null}
          {lede ? <p className="pg-hero-lede">{noBreak(lede)}</p> : null}
          {primaryCta || secondaryCta ? (
            <div className="ns-hero-cta">
              {primaryCta ? <Cta {...primaryCta} /> : null}
              {secondaryCta ? <Cta {...secondaryCta} variant="ghost" /> : null}
            </div>
          ) : null}
          {children}
        </div>
        {figure ? <div className="pg-hero-fig">{figure}</div> : null}
        {panel ? <div className="pg-hero-panel">{panel}</div> : null}
        <div className="pg-hero-line" aria-hidden="true" />
      </div>
    </section>
  );
}
