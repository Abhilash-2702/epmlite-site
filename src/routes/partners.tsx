import { createFileRoute } from "@tanstack/react-router";
import { Band } from "@/components/home/band";
import { Page, PageHero } from "@/components/page/page";
import { CtaStrip, Head } from "@/components/page/blocks";
import { TRACK_DRAWINGS, Tracks, Vacant } from "@/components/page/company";
import { PartnersFigure } from "@/components/page/figures/partners";
import { seo } from "@/lib/seo";

// Visible trail + BreadcrumbList schema. Same array to both so they can't drift.
const CRUMBS = [{ name: "Partners", path: "/partners" }];

export const Route = createFileRoute("/partners")({
  head: () =>
    seo({
      title: "NashOS Partners | Finance Technology & AI Partnerships",
      description:
        "Partner with NashOS to deliver AI-powered finance automation, planning, forecasting and agentic finance solutions to modern finance teams.",
      breadcrumbs: import.meta.env.SSR ? CRUMBS : undefined,
      path: "/partners",
    }),
  component: PartnersPage,
});

// Each track says who runs on it, then what it carries.
const tracks = [
  {
    title: "Implementation partners",
    drawing: TRACK_DRAWINGS.rollout,
    who: "FP&A and finance-transformation consultants who help teams roll out NashOS.",
    what: "Revenue-share on referred deals, co-marketing, joint case studies.",
  },
  {
    title: "Platform & data partners",
    drawing: TRACK_DRAWINGS.layer,
    who: "ERPs (NetSuite, Oracle, SAP, QuickBooks), data warehouses, and BI tools that need a thin EPM layer on top.",
    what: "Connector co-development welcome.",
  },
  {
    title: "Resellers & MSPs",
    drawing: TRACK_DRAWINGS.label,
    who: "Managed service providers in finance and accounting.",
    what: "White-label option available on the Enterprise tier; volume pricing on request.",
  },
];

const MAIL = "mailto:admin@nashos.ai?subject=Partnership%20inquiry";

function PartnersPage() {
  return (
    <Page>
      <PageHero
        crumbs={CRUMBS}
        eyebrow="Partners"
        title="Building integrations"
        highlight="and partnerships."
        lede="We're early, but already opening doors with implementation consultants and platform partners. If your customers ask you for FP&A or AI-driven planning, we should talk."
        figure={<PartnersFigure />}
      />

      <Band tone="light">
        <Head title="Three tracks" />
        <Tracks items={tracks} />
      </Band>

      <Band tone="navy">
        <Head
          title="Partner logos coming soon"
          caption={
            <>
              We're onboarding the first wave now. If you want to be on this strip,{" "}
              <a className="pg-link" href={MAIL}>
                write to us
              </a>
              .
            </>
          }
        />
        <Vacant label="Your logo" n={6} />
        <CtaStrip
          title="Become a"
          highlight="partner."
          lede="Tell us about your practice, your customers, and what you'd need from us."
          primaryCta={{ label: "Write to us", href: MAIL }}
        />
      </Band>
    </Page>
  );
}
