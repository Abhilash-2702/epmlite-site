// The blog's posts, without MDX or a CMS. To add one, append its record here and
// its text, under the same slug, in post-bodies.ts.

import type { TeamMemberId } from "./team";

export type PostCategory = "process" | "forecasting" | "concepts" | "playbooks";

export type Post = {
  slug: string;
  title: string;
  description: string;
  /** <title> / meta description overrides from the SEO agency's meta-tag sheet.
   *  The H1 stays `title` (exact keyword); these only change the head tags. */
  seoTitle?: string;
  seoDescription?: string;
  /** Published (ISO date). */
  date: string;
  /** Last substantive edit (ISO date) — emitted as BlogPosting.dateModified. */
  updated?: string;
  /** The words of the article at 230 a minute, rounded up. */
  readingTimeMin: number;
  category: PostCategory;
  /** Byline + BlogPosting.author; resolves against lib/team.ts. */
  author: TeamMemberId;
};

export const CATEGORY_LABEL: Record<string, string> = {
  process: "Process",
  forecasting: "Forecasting",
  concepts: "Concepts",
  playbooks: "Playbooks",
};

export const POSTS: Post[] = [
  {
    slug: "cut-your-close-cycle-from-11-days-to-4",
    title: "Cut your close cycle from 11 days to 4",
    description:
      "What the median 11-day close actually breaks down into, and the three layers most teams can collapse without changing software.",
    date: "2026-04-30",
    readingTimeMin: 2,
    category: "process",
    author: "sooryah-pokkali",
  },
  {
    slug: "picking-a-forecast-algorithm-without-a-data-science-team",
    title: "Picking a forecast algorithm without a data science team",
    description:
      "A practical guide to the 15 algorithms NashOS ships with: when to use each, and how to read R² / RMSE / MAPE without a stats degree.",
    date: "2026-04-22",
    readingTimeMin: 2,
    category: "forecasting",
    author: "murali-reddy",
  },
  {
    slug: "what-driver-based-planning-actually-means",
    title: "What driver-based planning actually means",
    description:
      "Beyond the buzzword: a worked example of why marking HEADCOUNT_ENG as a driver and writing one formula turns a model rework into a single edit.",
    date: "2026-04-15",
    readingTimeMin: 2,
    category: "concepts",
    author: "murali-reddy",
  },
  {
    slug: "agentic-ai-in-finance-explained",
    title: "Agentic AI in Finance",
    seoTitle: "Agentic AI in Finance: Tools, Workflows & Safety – NashOS",
    seoDescription:
      "Learn what agentic AI in finance means, how tools and multi-step workflows work, and the permissions, human approvals and audit controls finance teams need.",
    description:
      "What agentic AI in finance actually means (tool use, multi-step loops, permissions), plus the safety primitives and a realistic adoption path.",
    date: "2026-09-12",
    updated: "2026-10-19",
    readingTimeMin: 6,
    category: "concepts",
    author: "murali-reddy",
  },
  {
    slug: "how-to-improve-forecast-accuracy",
    title: "How to Improve Forecast Accuracy",
    seoTitle: "How to Improve Forecast Accuracy | FP&A Guide – NashOS",
    seoDescription:
      "Learn how to improve forecast accuracy with a six-step FP&A playbook covering data quality, driver-based planning, algorithm selection, reforecasting and error analysis.",
    description:
      "How to improve forecast accuracy: measure holdout MAPE, fix the data, decompose to drivers, pick algorithms empirically, reforecast on cadence.",
    date: "2026-09-10",
    updated: "2026-09-26",
    readingTimeMin: 5,
    category: "forecasting",
    author: "sooryah-pokkali",
  },
];
