import type { ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { SubprocessorsFigure } from "@/components/page/figures/subprocessors";
import { Band } from "@/components/base/band";
import { Page, PageHero } from "@/components/page/page";
import { Note, Rows } from "@/components/page/blocks";
import { Facts } from "@/components/page/doc";
import { DataTable } from "@/components/page/tables";
import { seo, type Crumb } from "@/lib/seo";

const CRUMBS: Crumb[] = [
  { name: "Security", path: "/security" },
  { name: "Sub-processors", path: "/security/subprocessors" },
];

// Change this date, and public/sitemap.xml's <lastmod> for this URL, whenever
// a row below changes.
const LAST_UPDATED = "23 November 2026";

export const Route = createFileRoute("/security/subprocessors")({
  head: () =>
    seo({
      title: "Sub-processors | NashOS Security",
      description: `The third parties that process customer data for the NashOS application: what each one does and the data it receives. Updated ${LAST_UPDATED}.`,
      path: "/security/subprocessors",
      breadcrumbs: import.meta.env.SSR ? CRUMBS : undefined,
      webPage: true,
    }),
  component: SubprocessorsPage,
});

// RULES FOR THIS LIST
//
// - Source of truth: the vendor inventory and the per-vendor files under
//   docs/security/ in the product repository. A vendor appears here only once
//   it receives customer data in production, and is added on the day that starts.
// - State only what the vendor files record. Data locations are given on request.
// - Do not name customer-elected connectors (QuickBooks, Stripe, SAP and so on):
//   they are the customer's own data sources, not sub-processors, and the
//   connector story elsewhere on the site (llms.txt, /roadmap) must not be
//   contradicted.

type Row = {
  name: string;
  purpose: ReactNode;
  data: ReactNode;
  when: ReactNode;
  optIn?: boolean;
};

const ROWS: Row[] = [
  {
    name: "Railway",
    purpose:
      "Hosts the backend API and the database of each customer environment (a separate project per environment), and the onboarding wizard's backend and database.",
    data: "All customer data at rest, and each environment's configuration secrets.",
    when: "Always",
  },
  {
    name: "Vercel",
    purpose:
      "Hosts the web frontends (the application, the onboarding wizard and this website) and forwards the application's API traffic to the backend.",
    data: "Customer data in transit between the browser and the backend.",
    when: "Always",
  },
  {
    name: "Anthropic",
    purpose:
      "Provides the language model behind Nash, the in-app AI assistant, behind the summaries written for close runs, and behind the onboarding wizard's assistant and mapping suggestions.",
    data: (
      <>
        <p>
          <strong>From Nash:</strong> the user's messages and the conversation so far; the user's
          first and last name, username and role, and the Nash preferences they have saved; today's
          date and which years and months hold actual figures; and the results of the tools Nash
          calls, which carry the customer data it reads to answer (only what the asking user may
          see) and the draft cards it prepares, including the one-time password on a card that
          creates a user. Where conversation summaries are switched on for an environment, the older
          messages of a long saved conversation, with the summary so far, are sent to be summarised.
        </p>
        <p>
          <strong>From close runs, including scheduled ones that no user starts:</strong> when a run
          that carries the full close completes (every run a user starts, and a scheduled run set to
          run the full close), each step's result (row counts, totals, the largest variances and
          anomalies with their account names, any flagged figures with their account and entity, and
          the source's name); when any run is held, a scheduled sync included, the source's name,
          the hold policy, up to five flagged figures with their stored and loaded values, the
          statement totals before and after the load and the lines that moved most.
        </p>
        <p>
          <strong>From the onboarding wizard:</strong> the sheet name, header and up to four sample
          values of each column it cannot match; account codes, names, types and groups, and
          dimension member codes and names, while an upload is mapped; and, in wizard chat, each
          question with the workspace's name, industry, fiscal-year end and currency, its numbers of
          entities and accounts, its revenue, gross profit, EBITDA and net income for the latest
          year of actuals, and its most recent actuals month.
        </p>
      </>
    ),
    when: "Whenever Nash or a close run is used, and when the wizard maps an upload or its assistant is used",
  },
  {
    name: "Resend",
    purpose:
      "Delivers the email the application and the onboarding wizard send, for example task assignments, review and approval notices, and close-run updates.",
    data: "Recipients' email addresses and the content of each message.",
    when: "Always",
  },
  {
    name: "GitHub",
    purpose:
      "Runs the automated jobs that provision a new customer environment, back up the app.nashos.ai database every night and test-restore a backup every month.",
    data: (
      <>
        <p>
          When these jobs copy a customer's onboarding data into a new environment's database, that
          data, including user accounts, passes through a GitHub-hosted runner on the way, together
          with the provisioning request (customer name, subdomain and owner email address).
        </p>
        <p>
          The nightly backup and the monthly restore test pass the app.nashos.ai database through a
          GitHub-hosted runner; the backup is encrypted on the runner before it is stored.
        </p>
      </>
    ),
    when: "When an environment is provisioned; every night for the backup and every month for the restore test",
  },
  {
    name: "Sentry",
    purpose: "Records application errors so they can be fixed.",
    data: "Error reports from the application: the error message and stack trace, the page or API address involved, browser and device details, the environment's name, and the signed-in user's internal ID and role. No name, username, email or IP address is stored; cookies, sign-in tokens and request bodies are removed before a report is sent.",
    when: "When an error occurs in the app.nashos.ai environment",
  },
  {
    name: "Cloudflare",
    purpose: "Stores the nightly backups of the app.nashos.ai database (Cloudflare R2).",
    data: "The database backup, encrypted before it is uploaded. Cloudflare does not receive the key.",
    when: "Every night",
  },
];

const NOT_SUBPROCESSORS: { name: string; body: string }[] = [
  {
    name: "Google Workspace",
    body: "Our company email, including messages you send to us. The application sends it no customer data.",
  },
  {
    name: "Have I Been Pwned",
    body: "Checks a new password against known breaches. It receives only the first five characters of the password's SHA-1 hash, with no account details.",
  },
  {
    name: "Google Fonts",
    body: "The application's web frontend loads some of its fonts from Google Fonts, which receives the viewer's IP address and browser details but no customer data.",
  },
  {
    name: "The systems you connect",
    body: "Your ERP, accounting, payment or file-transfer systems are your own data sources, under your own agreements with their providers.",
  },
];

const HEADS = ["Sub-processor", "What it does for NashOS", "Customer data it receives", "When"];

function SubprocessorsPage() {
  return (
    <Page>
      <PageHero
        crumbs={CRUMBS}
        eyebrow="Security"
        title="Sub-processors"
        lede="The third parties that process customer data for the NashOS application, what each one does, and the data it receives."
        figure={<SubprocessorsFigure />}
      />

      <Band tone="light">
        <Note>
          Last updated: <strong>{LAST_UPDATED}</strong>
        </Note>
        <DataTable
          caption="Sub-processors of the NashOS application"
          heads={HEADS}
          widths={[12, 29, 41, 18]}
          rows={ROWS.map((r) => ({
            key: r.name,
            cells: [
              <>
                {r.name}
                {r.optIn ? <small> Opt-in</small> : null}
              </>,
              r.purpose,
              r.data,
              r.when,
            ],
          }))}
        />
      </Band>

      <Band tone="navy">
        <Rows
          as="h2"
          items={[
            {
              title: "Data locations",
              body: (
                <p>
                  Where each sub-processor stores or processes data is available on request: email{" "}
                  <Mail to="security@nashos.ai" />.
                </p>
              ),
            },
            {
              title: "Services that are not sub-processors",
              body: (
                <Facts
                  items={NOT_SUBPROCESSORS.map((n) => (
                    <>
                      <strong>{n.name}.</strong> {n.body}
                    </>
                  ))}
                />
              ),
            },
            {
              title: "What this list covers",
              body: (
                <p>
                  This list covers the NashOS application and the data customers put into it. It
                  does not cover this marketing website; for that, see our{" "}
                  <Link to="/privacy">privacy policy</Link>. How the application itself is secured
                  is on our <Link to="/security">security page</Link>.
                </p>
              ),
            },
            {
              title: "Changes to this list",
              body: (
                <p>
                  We update this page when the list changes, and the date at the top shows the
                  latest change. For questions about this list, or about being told of changes in
                  advance, email <Mail to="security@nashos.ai" />.
                </p>
              ),
            },
          ]}
        />
      </Band>
    </Page>
  );
}

function Mail({ to }: { to: string }) {
  return <a href={`mailto:${to}`}>{to}</a>;
}
