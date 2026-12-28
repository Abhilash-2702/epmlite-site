import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { Linkedin } from "lucide-react";
import { nb } from "@/components/base/nb";
import { useSpineProgress } from "@/components/base/use-spine-progress";
import { NashLockup, NashMonogram } from "@/components/nash-marks";
import { XMark } from "@/components/social-links";
import { SOCIAL_PROFILES } from "@/lib/social";
import { ORG_ADDRESS_LINES } from "@/lib/org";

// The footer of every page except the homepage, which keeps its own
// (src/components/site-footer.tsx): a link that changes here changes there too.
// Styled by src/styles/base.css, self-contained under the .ns-site-footer root.
//
// It lists the pages that are not in the header. Add new ones to COLUMNS.

// A section of the homepage; the other pages of the product have a column below.
const productHashLinks = [{ hash: "from-q-to-d", label: "From Q to D" }];

const COLUMNS: { heading: string; links: { to: string; label: string }[] }[] = [
  {
    heading: "Product",
    links: [
      { to: "/system", label: "System" },
      { to: "/inside-nash", label: "Inside Nash" },
      { to: "/for-leaders", label: "For Leaders" },
      { to: "/products", label: "Products" },
      { to: "/pricing", label: "Pricing" },
      { to: "/demo", label: "Book a demo" },
      { to: "/calculator", label: "ROI calculator" },
      { to: "/roadmap", label: "Roadmap" },
      { to: "/changelog", label: "Changelog" },
    ],
  },
  {
    heading: "Compare",
    links: [
      { to: "/vs/anaplan", label: "vs Anaplan" },
      { to: "/vs/adaptive", label: "vs Adaptive" },
      { to: "/vs/excel", label: "vs Excel" },
      { to: "/financial-close-software", label: "Close software" },
      { to: "/fpa-software-alternatives", label: "Alternatives" },
    ],
  },
  {
    heading: "Solutions",
    links: [
      { to: "/agentic-fpa-platform", label: "Agentic FP&A platform" },
      { to: "/ai-agents-for-finance", label: "AI agents for finance" },
      { to: "/finance-automation-software", label: "Finance automation" },
      { to: "/ai-forecasting-software", label: "AI forecasting" },
      { to: "/cfo-ai-tools", label: "CFO AI tools" },
      { to: "/continuous-finance", label: "Continuous finance" },
    ],
  },
  {
    heading: "By industry",
    links: [
      { to: "/for/saas", label: "For SaaS" },
      { to: "/for/services", label: "For services" },
      { to: "/for/consulting", label: "For consulting" },
      { to: "/for/manufacturing", label: "For manufacturing" },
      { to: "/for/hardware", label: "For hardware" },
    ],
  },
  {
    heading: "Company",
    links: [
      { to: "/about", label: "About" },
      { to: "/careers", label: "Careers" },
      { to: "/partners", label: "Partners" },
      { to: "/contact", label: "Contact" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { to: "/blog", label: "Blog" },
      { to: "/resources", label: "Resources" },
      { to: "/sitemap", label: "Site map" },
      { to: "/sign-in", label: "Sign in" },
      { to: "/try", label: "Try with your data" },
    ],
  },
];

/**
 * `closing={false}` leaves out the closing block, for the page it points to:
 * the spine then ends at the logo.
 */
export function SiteFooter({ closing = true }: { closing?: boolean }) {
  const year = new Date().getFullYear();

  // The columns belong to the closing block. Without it they stand on their own.
  const ColumnHead = closing ? "h3" : "h2";

  const wrapRef = useRef<HTMLDivElement>(null);
  useSpineProgress(wrapRef);

  return (
    <footer className={`ns-site-footer ns-navy${closing ? "" : " ns-foot-short"}`}>
      {/* Outline N watermark */}
      <div className="ns-watermark" aria-hidden="true">
        <NashMonogram />
      </div>

      <div className="ns-wrap" ref={wrapRef}>
        {/* The curved end of the left spine that runs through every page. */}
        <div
          className="ns-foot-spine"
          data-with-line={closing ? "" : undefined}
          aria-hidden="true"
        />

        {/* CTA band */}
        {closing ? (
          <div className="ns-closing">
            <div>
              <h2>
                Run finance as <span className="ns-em">one system.</span>
              </h2>
              <p>See NashOS plan, forecast and decide on your own data.</p>
            </div>
            <div className="ns-closing-cta">
              <Link to="/try" className="ns-btn ns-btn-primary">
                Try with your data <span aria-hidden="true">→</span>
              </Link>
              <Link to="/pricing" className="ns-btn ns-btn-ghost">
                See pricing
              </Link>
            </div>
          </div>
        ) : null}

        {/* Brand + link grid */}
        <div className="ns-foot-grid">
          <div className="ns-foot-brand">
            <Link to="/" className="ns-logo" aria-label="NashOS Agentic Finance">
              <NashLockup />
            </Link>
            <p>
              {nb(
                "Agentic Finance for planning, forecasting and decisions: multi-entity, multi-currency, with an audit trail.",
              )}
            </p>
            {/* NAP: Name, Address, Phone. The address is lib/org.ts, the same
                constant ORG_JSON_LD in routes/__root.tsx emits, so the two cannot
                drift. It is the registered office, so it is labelled as one.
                TODO(NAP): telephone still pending a real, answered number. */}
            <address>
              <a href="mailto:admin@nashos.ai">admin@nashos.ai</a>
              <span>
                <small>Registered office</small>
                <br />
                {ORG_ADDRESS_LINES[0]}
                <br />
                {ORG_ADDRESS_LINES[1]}
              </span>
            </address>
            {/* Official profiles from lib/social.ts, the same list the
                Organization sameAs emits and /contact renders. */}
            <ul className="ns-social" role="list">
              {SOCIAL_PROFILES.map((p) => (
                <li key={p.url}>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer me"
                    aria-label={`NashOS on ${p.name} (opens in a new tab)`}
                    title={`NashOS on ${p.name}`}
                  >
                    {p.icon === "linkedin" ? (
                      <Linkedin className="ns-ic" aria-hidden="true" />
                    ) : (
                      <XMark />
                    )}
                  </a>
                </li>
              ))}
            </ul>
            <ColumnHead className="ns-foot-head">On the home page</ColumnHead>
            <ul className="ns-links" role="list">
              {productHashLinks.map((l) => (
                <li key={l.hash}>
                  <Link to="/" hash={l.hash}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Link columns: long-tail routes */}
          <nav className="ns-foot-cols" aria-label="Footer">
            {COLUMNS.map((col) => (
              <div key={col.heading}>
                <ColumnHead className="ns-foot-head">{col.heading}</ColumnHead>
                <ul className="ns-links" role="list">
                  {col.links.map((link) => (
                    <li key={link.to}>
                      <Link to={link.to as string}>{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* Bottom bar */}
        <div className="ns-foot-bottom">
          {/* Pages are built ahead of time, so in January the year in the page's HTML can be last
              year's: the browser must not take that for a fault of the page. */}
          <p suppressHydrationWarning>© {year} NashOS. All rights reserved.</p>
          <div>
            <Link to="/privacy">Privacy</Link>
            <Link to="/terms">Terms</Link>
            <Link to="/security">Security</Link>
            <Link to="/security/subprocessors">Sub-processors</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
