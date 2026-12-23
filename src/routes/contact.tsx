import { createFileRoute } from "@tanstack/react-router";
import { Band } from "@/components/base/band";
import { Page, PageHero } from "@/components/page/page";
import { Ruler } from "@/components/page/blocks";
import { Answers } from "@/components/page/act";
import { ReplyFigure } from "@/components/page/figures/reply";
import { SocialLinks } from "@/components/social-links";
import { ORG_ADDRESS_LINES } from "@/lib/org";
import { seo } from "@/lib/seo";

// Visible trail + BreadcrumbList schema. Same array to both so they can't drift.
const CRUMBS = [{ name: "Contact", path: "/contact" }];

export const Route = createFileRoute("/contact")({
  head: () =>
    seo({
      title: "Contact NashOS | AI Finance & Automation Platform",
      description:
        "Contact NashOS to learn how AI-powered finance automation, planning, forecasting and agentic AI can transform your finance operations.",
      breadcrumbs: import.meta.env.SSR ? CRUMBS : undefined,
      path: "/contact",
    }),
  component: ContactPage,
});

const FAQ = [
  { question: "How quickly do you respond?", answer: "Within one business day. Usually faster." },
  {
    question: "Do you offer free trials?",
    answer:
      "We offer a free pilot on your own numbers, with no commitment. Mention it in your note and we'll set you up.",
  },
  {
    question: "Can I see a live demo first?",
    answer: "Absolutely. 15 minutes on your data, no slides, no sales script.",
  },
];

function ContactPage() {
  return (
    <Page>
      <PageHero
        crumbs={CRUMBS}
        eyebrow="Contact"
        title="Tell us what you're"
        highlight="trying to do."
        lede={
          <>
            Drop your email: we'll send a <span className="pg-nb">15-minute</span> walkthrough
            invite within one business day. Or skip the form and write directly to{" "}
            <a href="mailto:admin@nashos.ai">admin@nashos.ai</a>.
          </>
        }
        figure={
          <ReplyFigure
            you={["Drop your", "email"]}
            answer={["walkthrough", "invite"]}
            span="one business day"
          />
        }
      />

      <Band tone="light">
        <div className="pg-write">
          <a className="pg-write-mail" href="mailto:admin@nashos.ai">
            <h2>Email us directly</h2> <p className="pg-write-addr">admin@nashos.ai</p>{" "}
            <p>Response in one business day.</p>
          </a>
          {/* There is no scheduler yet: this opens a demo request addressed for the
              visitor, and its words say so. Swap in the scheduler link when one exists. */}
          <a className="pg-write-demo" href="mailto:admin@nashos.ai?subject=Demo%20request">
            <h2>Book a 15-min demo</h2> <Ruler of={15} />
            <p>We'll line up a walkthrough on your data.</p>{" "}
            <p>Tell us your timezone and we'll send times that suit.</p>
          </a>
        </div>
      </Band>

      <Band tone="navy">
        <div className="pg-pair">
          <div>
            <h2>Follow along</h2>
            <p>Product updates, FP&amp;A patterns, and what we ship each week.</p>
            <SocialLinks />
          </div>
          <div>
            <h2>Registered office</h2>
            <address>
              {ORG_ADDRESS_LINES[0]}
              <br />
              {ORG_ADDRESS_LINES[1]}
            </address>
            <p>
              Registered agent address, not a staffed office. For anything that needs a reply, email
              is fastest.
            </p>
          </div>
        </div>
      </Band>

      <Band tone="light">
        <Answers title="Quick FAQ" items={FAQ} />
      </Band>
    </Page>
  );
}
