// Copy and timing for the System band. The layout comes from the approved
// mock-up (Website/redesign-2026-11/index.html in the NashOS monorepo, the
// "System section" block of its script). The time figures that mock-up carried
// (11 days to 1 day, 40 hours to 90 min, 14 days to 1 min) and the line "Real
// outcomes from teams running Nash." were removed on 2026-12-23 (owner
// decision): the site states no time saving. Do not put a time figure back
// without a measured customer result behind it.

export const LEGACY = [
  "Planning",
  "Close",
  "Reporting",
  "Scenarios",
  "Data",
  "Governance",
  "Consolidation",
  "Allocations",
];

export const NASH = [
  "Decision System",
  "Continuous Planning",
  "Data Foundation",
  "Audit & Control",
  "Agentic Execution",
];

export const BEFORE = ["Build", "Model", "Scenario", "Export", "Rework"];

export const NOW = [
  { n: "1", t: "Ask", s: "In chat" },
  { n: "2", t: "System executes", s: "Recomputed" },
  { n: "3", t: "Draft → Commit", s: "You confirm" },
];

export const BEFORE_STATS: [string, string][] = [
  ["Steps", "5"],
  ["Handoffs", "3+"],
  ["Tools", "4–6"],
];

export const NOW_STATS: [string, string][] = [
  ["Steps", "3"],
  ["Handoffs", "0"],
  ["Tools", "1"],
];

export const IMPACT = [
  {
    k: "Close cycle",
    from: "Month-end sprint",
    to: "One run",
    note: "Collect, reconcile, calculate, review, report.",
  },
  {
    k: "Variance analysis",
    from: "Rebuilt each period",
    to: "Computed",
    note: "Actual against budget and last year, from one model.",
  },
  {
    k: "Forecasting",
    from: "Periodic",
    to: "Continuous",
    note: "Instant recompute across drivers.",
  },
  { k: "Decisions", from: "Manual", to: "System", note: "Drafted, reviewed, recorded." },
];

export const SSTEPS = [
  { n: "01", label: "Collapse", tag: "8 modules → 5 systems" },
  { n: "02", label: "Compression", tag: "Driver change → recomputed" },
  { n: "03", label: "Impact", tag: "Cycles → continuous" },
];

/** One step's share of the auto-advance (the connector fills over this time). */
export const AUTO_MS = 7000;
