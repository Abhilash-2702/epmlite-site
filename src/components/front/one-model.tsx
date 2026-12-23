import { Link } from "@tanstack/react-router";
import { Band, SectionHead } from "@/components/home/band";

// What stands behind the figure: where the numbers come from, what a close run does with them,
// what leaves the system and who may see what. Every sentence is one the product can back.

export function OneModelBand() {
  return (
    <Band id="system" tone="navy">
      <SectionHead
        eyebrow="With your numbers"
        title={<>One model behind every answer.</>}
        lede="Everything above comes from one small set of example figures. NashOS works the same way with yours: actuals, budget, forecast and what-ifs share one model, in every company and currency."
      />
      <div className="fr-four">
        <article>
          <h3>Bring your figures in</h3>
          <p>
            Upload Excel and CSV files, or read from a REST API or an SFTP server on a schedule. SAP
            S/4HANA, NetSuite and Oracle databases are connected together with you.
          </p>
          <Link to="/products">See the products</Link>
        </article>
        <article>
          <h3>Close the month in one run</h3>
          <p>
            A close run collects, reconciles, calculates, reviews and reports. A load that moves a
            figure beyond your limits waits until an administrator approves or rejects it.
          </p>
          <Link to="/financial-close-software">See the close</Link>
        </article>
        <article>
          <h3>Hand over the board pack</h3>
          <p>
            One Excel file holds the consolidated profit and loss and balance sheet, actual against
            budget, the intercompany reconciliation and the bridge between them.
          </p>
          <Link to="/for-leaders">For finance leaders</Link>
        </article>
        <article>
          <h3>Decide who sees what</h3>
          <p>
            Every customer gets a database, a backend and a web address of its own. Access follows
            roles and can stop at single companies, and a second sign-in step can be made a rule.
          </p>
          <Link to="/security">See the security page</Link>
        </article>
      </div>
      <div className="fr-pilot">
        <p>
          We run a free pilot on your own numbers,{" "}
          <span className="hp-em">with no commitment.</span>
        </p>
        <Link className="hp-btn hp-btn-primary" to="/try">
          Try with your data
        </Link>
      </div>
    </Band>
  );
}
