import { Children, isValidElement, type ReactElement, type ReactNode } from "react";
import { Band } from "@/components/base/band";
import { Page, PageHero } from "@/components/page/page";
import { Doc, DocSection, Notice } from "@/components/page/doc";
import type { Crumb } from "@/lib/seo";

// Shared chrome for /privacy and /terms. (/security has its own layout in
// routes/security.index.tsx: it describes live product controls rather than
// legal text awaiting counsel, so it carries no draft notice and is indexed.)
//
// The footer used to point all three at /contact, which is a weak trust signal
// and a dead end for anyone checking before they hand over data. These routes
// give each its own URL and structure.
//
// The copy in them is interim. Until counsel signs it off, each page renders a
// visible draft notice and its route sets `noindex` — publishing draft legal
// text that a visitor might rely on is worse than saying it isn't ready. Once
// the real text lands: delete <DraftNotice>, and remove `noindex: true` from
// the route's seo() call.

export function DraftNotice() {
  return (
    <Notice tone="alarm">
      <p>
        <strong>Draft, not in force.</strong> This page is being finalised with counsel. For
        anything you need in writing today, email{" "}
        <a href="mailto:admin@nashos.ai">admin@nashos.ai</a> and we'll respond directly.
      </p>
    </Notice>
  );
}

type SectionProps = { heading: string; children: ReactNode };

const slug = (heading: string) =>
  heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export function LegalSection({ heading, children }: SectionProps) {
  return (
    <DocSection id={slug(heading)} heading={heading}>
      {children}
    </DocSection>
  );
}

export function LegalPage({
  title,
  highlight,
  lede,
  crumbs,
  figure,
  children,
}: {
  title: string;
  highlight?: string;
  lede: string;
  crumbs: Crumb[];
  /** The page's line figure. */
  figure?: ReactNode;
  /** <LegalSection>s: the contents list is made from their headings. */
  children: ReactNode;
}) {
  const entries = Children.toArray(children)
    .filter((c): c is ReactElement<SectionProps> => isValidElement(c) && c.type === LegalSection)
    .map((c) => ({ id: slug(c.props.heading), label: c.props.heading }));
  return (
    <Page>
      <PageHero
        crumbs={crumbs}
        eyebrow="Legal"
        title={title}
        highlight={highlight}
        lede={lede}
        figure={figure}
      />
      <Band tone="light">
        <Doc entries={entries}>
          <DraftNotice />
          {children}
        </Doc>
      </Band>
    </Page>
  );
}
