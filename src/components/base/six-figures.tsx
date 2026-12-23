import type { ReactNode } from "react";

// Six small line drawings, one per system, each drawing the first sentence of
// its card in the page's own language: lines that merge, fan out, stop at a
// check or are recorded. 72 x 40, 1.5px strokes, the card's accent colour.

function Fig({ children }: { children: ReactNode }) {
  return (
    <svg
      className="ns-fig"
      viewBox="0 0 72 40"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}
const Dot = ({ x, y, r = 3 }: { x: number; y: number; r?: number }) => (
  <circle cx={x} cy={y} r={r} fill="currentColor" stroke="none" />
);

/** P&L, Balance Sheet, Cash Flow as one model: three lines, one line. */
export const DecisionFig = () => (
  <Fig>
    <path d="M1 6H12C30 6 28 20 44 20M1 20H44M1 34H12C30 34 28 20 44 20" />
    <path d="M44 20H71" strokeWidth="2.5" />
    <Dot x={44} y={20} />
  </Fig>
);

/** Scenarios and what-ifs: from today, one line and the ones beside it. */
export const PlanningFig = () => (
  <Fig>
    <path d="M1 20H24" strokeWidth="2.5" />
    <path d="M24 20H71" />
    <path d="M24 20C42 20 44 6 60 6H71M24 20C42 20 44 34 60 34H71" strokeDasharray="3 3.5" />
    <Dot x={24} y={20} />
  </Fig>
);

/** The system drafts, you confirm and commit: the line stops at your check. */
export const ExecutionFig = () => (
  <Fig>
    <path d="M1 20H29" strokeDasharray="3 3.5" />
    <circle cx="36" cy="20" r="7" />
    <path d="M32.8 20.2 35.2 22.6 39.4 17.8" />
    <path d="M43 20H71" strokeWidth="2.5" />
  </Fig>
);

/** Every figure saved is recorded: a mark on the line for every save. */
export const AuditFig = () => (
  <Fig>
    <path d="M1 12H71" strokeWidth="2.5" />
    <path d="M8 12V32M22 12V32M36 12V32M50 12V32M64 12V32" />
    <path d="M4 32H12M18 32H26M32 32H40M46 32H54M60 32H68" />
  </Fig>
);

/** Shared dimensions: every entity stands on one base. */
export const FoundationFig = () => (
  <Fig>
    <path d="M1 34H71" strokeWidth="2.5" />
    <path d="M12 34V18M28 34V6M44 34V14M60 34V22" />
    <Dot x={12} y={18} r={2.5} />
    <Dot x={28} y={6} r={2.5} />
    <Dot x={44} y={14} r={2.5} />
    <Dot x={60} y={22} r={2.5} />
  </Fig>
);

/** APIs, SFTP, CSV, Excel, validated on every run: four in, a check, one out. */
export const IntegrationsFig = () => (
  <Fig>
    <path d="M1 5H36M1 15H36M1 25H36M1 35H36" />
    <path d="M36 1V39" strokeWidth="2.5" />
    <path d="M36 20H71" strokeWidth="2.5" />
  </Fig>
);
