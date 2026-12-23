import { Link } from "@tanstack/react-router";
import { Band, SectionHead } from "./band";
import { nb } from "./nb";
import {
  AuditFig,
  DecisionFig,
  ExecutionFig,
  FoundationFig,
  IntegrationsFig,
  PlanningFig,
} from "./six-figures";

// Inside Nash band (light): the six-systems frame and the footer line. The
// band's own line turns off the spine into the frame and passes all six; its
// fill follows the scroll, like the spine's (.hp-six in home.css).
export function InsideNashBand() {
  return (
    <Band id="inside-nash" tone="light">
      <SectionHead
        eyebrow="Inside Nash"
        side={
          <Link className="hp-btn hp-btn-ghost hp-btn-sm" to="/inside-nash" hash="how-they-fit">
            See how it works <span aria-hidden="true">→</span>
          </Link>
        }
        title={
          <>
            Six systems.
            <br />
            <span className="hp-em">One operating model.</span>
          </>
        }
      />
      <div className="hp-six" data-with-line="">
        <article>
          <DecisionFig />
          <h3>Decision System</h3>
          <p>
            {nb(
              "Understands the business: P&L, Balance Sheet, Cash Flow as one model with variance, drivers, and drill-down to source of truth.",
            )}
          </p>
        </article>
        <article>
          <PlanningFig />
          <h3>Continuous Planning</h3>
          <p>
            {nb(
              "Keeps it current: driver-based planning, scenarios, what-ifs and continuous recomputation across the model.",
            )}
          </p>
        </article>
        <article>
          <ExecutionFig />
          <h3>Agentic Execution</h3>
          <p>
            Turns intent into action. Ask in plain English; the system plans and drafts, and you
            confirm and commit.
          </p>
        </article>
        <article>
          <AuditFig />
          <h3>Audit &amp; Control</h3>
          <p>
            {nb(
              "Every figure saved is recorded, attributed to its user, with before/after kept on most committed drafts, and role-based control.",
            )}
          </p>
        </article>
        <article>
          <FoundationFig />
          <h3>Data Foundation</h3>
          <p>
            {nb(
              "Holds it together: multi-entity, multi-currency, shared dimensions, consistent computation everywhere.",
            )}
          </p>
        </article>
        <article>
          <IntegrationsFig />
          <h3>Integrations</h3>
          <p>
            Connects Nash to your data: APIs, SFTP, CSV, Excel, validated on every run with full run
            history.
          </p>
        </article>
      </div>
      <div className="hp-inside-foot">
        <p>
          {nb(
            "Together, these systems operate as one: multi-entity, continuously computed, every saved figure recorded.",
          )}{" "}
          <strong>
            <span className="hp-nb">No handoffs.</span>{" "}
            <span className="hp-nb">No sync issues.</span>{" "}
            <span className="hp-nb">No rebuilds.</span>
          </strong>
        </p>
        <Link className="hp-btn hp-btn-primary" to="/try">
          Try with your data <span aria-hidden="true">→</span>
        </Link>
      </div>
    </Band>
  );
}
