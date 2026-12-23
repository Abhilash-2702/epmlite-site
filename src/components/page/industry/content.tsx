import type { ReactNode } from "react";
import {
  ConsultingFigure,
  HardwareFigure,
  ManufacturingFigure,
  SaasFigure,
  ServicesFigure,
} from "../figures/industry";
import { Drawn, Drivers, Factors, Keep, Num, Request, type Metric } from "./blocks";
import {
  BoardToCube,
  Breakdown,
  CloseToPack,
  HiringYear,
  InvoiceToPeriods,
  MakersAndSkus,
  PlantToCube,
  PriceHike,
  PriceHikeInOneUnit,
  RankedMovers,
  Recorded,
  Regions,
  RevenueMix,
  SignedToRevenue,
  Streams,
  StressTest,
  TenFromOnePoint,
  TenInARow,
  Trail,
} from "./drawings";
import type { IndustryKey } from "./industries";
import { ArrPlan, MarginPlan, RunPlan, SkuPlan, type Plan } from "./plans";
import {
  BacklogAndBookings,
  BatchOnTheBench,
  BenchCost,
  BomBySupplier,
  BoxesOnHand,
  CashCycle,
  CashOfOneRun,
  CoverageAndBookToBill,
  MarginByChannel,
  MarginBySku,
  MarginThreeWays,
  MixByMonth,
  PartsToSuppliers,
  Payback,
  PeopleAndEquipment,
  Realization,
  RecurringRevenue,
  RetentionByCohort,
  RuleOfForty,
  RunwayUnderStress,
  StockTurns,
  UtilizationByPractice,
  WaterfallByPhase,
  WorkingCapital,
  YieldAndScrap,
} from "./plots";

// The words of the five industry pages, each with the drawing that shows it.

export type Content = {
  /** The name inside a sentence: "the saas buyers", "your saas numbers?". */
  inline: string;
  title: ReactNode;
  highlight: string;
  lede: ReactNode;
  figure: ReactNode;
  metrics: Metric[];
  reasons: ReactNode;
  scenario: ReactNode;
  scale: ReactNode;
};

const saas: Content = {
  inline: "saas",
  title: "Plan ARR cohorts, churn, and runway",
  highlight: "in the same view.",
  lede: "Most SaaS finance stacks split between an FP&A tool, a BI tool, and a Stripe export. NashOS collapses them: driver-based ARR projections, cohort retention curves, and a runway calculator that updates when you toggle hiring.",
  figure: <SaasFigure />,
  metrics: [
    { plot: <RecurringRevenue />, main: "MRR / ARR", note: "(committed, ramped, ending)" },
    { plot: <RetentionByCohort />, main: "Net + gross dollar retention", note: "by cohort" },
    {
      plot: <Payback />,
      main: (
        <>
          Magic Number, CAC payback, <Keep>LTV / CAC</Keep>
        </>
      ),
    },
    { plot: <RunwayUnderStress />, main: "Burn multiple, runway", note: "under stress" },
    { plot: <RuleOfForty />, main: "Rule of 40, ARR per FTE" },
  ],
  reasons: (
    <>
      <Drivers
        title="Drivers"
        drivers={[
          ["NEW_LOGOS", 64],
          ["ACV", 48],
          ["CHURN_RATE", 22],
          ["EXPANSION_RATE", 72],
        ]}
        plan={ArrPlan}
        text="recompute the plan when any of these moves."
      />
      <Request
        title="AI agent: ask it to model"
        quote="'extend runway by 6 months without slowing growth'"
        said=","
        drawing={<StressTest />}
        text="it stress-tests headcount + S&M + churn assumptions."
      />
      <Drawn
        drawing={<InvoiceToPeriods />}
        text="The Stripe connector (shown so far with a test account) loads invoices as monthly billing by product and customer country, with revenue recognised over each service period. CRM data, for example from HubSpot or Salesforce, loads as a CSV or Excel file."
      />
      <Drawn
        drawing={<Recorded />}
        text="Every figure saved is recorded with who saved it and when, every load is recorded as a run, and most edits committed from a Nash draft card carry before/after values."
      />
    </>
  ),
  scenario: (
    <>
      <Num>$15M</Num> ARR, <Num>60%</Num> growth,{" "}
      <Keep>
        <Num>11-day</Num> close.
      </Keep>{" "}
      Run the close as one close run, <Keep>re-forecast</Keep> weekly, and build the variance pack
      from the cube instead of <Keep>from slides.</Keep>
    </>
  ),
  scale: <CloseToPack />,
};

const services: Content = {
  inline: "services",
  // At 320 px the long word has to break: after "on-", not after "bill-". The
  // space at the end keeps the two halves of the h1 apart where <br> is dropped.
  title: (
    <>
      Recurring + project{" "}
      <Keep>
        <span className="pg-ind-nowrap">+ bill-on-</span>
        {"completion, "}
      </Keep>
    </>
  ),
  highlight: "in one plan.",
  lede: (
    <>
      If your revenue is half MSA, half project, and a long tail of <Keep>one-offs,</Keep> your
      spreadsheet is held together with named ranges and a prayer. NashOS handles the heterogeneity
      in one cube with proper <Keep>revenue-recognition</Keep> logic.
    </>
  ),
  figure: <ServicesFigure />,
  metrics: [
    { plot: <MixByMonth />, main: "Revenue mix:", note: "recurring vs project vs ad-hoc" },
    { plot: <BacklogAndBookings />, main: "Backlog and bookings" },
    { plot: <WaterfallByPhase />, main: "Project profitability", note: "(waterfall by phase)" },
    { plot: <PeopleAndEquipment />, main: "Capacity utilization", note: "(people + equipment)" },
    { plot: <CashCycle />, main: "Cash conversion cycle" },
  ],
  reasons: (
    <>
      <Drawn
        drawing={<Streams />}
        text="Multi-revenue-stream chart of accounts handled at the cube level: no parallel spreadsheets."
      />
      <Drawn
        drawing={<SignedToRevenue />}
        text="Backlog visibility tied to forward revenue: convert a signed MSA into a future-period revenue projection automatically."
      />
      <Factors
        title="What-if scenarios stack:"
        factors={[
          ["capacity change", 46, 60],
          ["pricing change", 60, 73],
          ["backlog conversion", 73, 100],
        ]}
        text="all in one view."
      />
      <Drawn
        drawing={<Trail />}
        text="When a client asks about a change, the audit trail shows who saved each plan and load, and when, with before/after values on most edits committed from a Nash draft card."
      />
    </>
  ),
  scenario: (
    <>
      <Keep>Marketing-services</Keep> firm,{" "}
      <Keep>
        <Num>50%</Num> retainer
      </Keep>{" "}
      /{" "}
      <Keep>
        <Num>40%</Num> project
      </Keep>{" "}
      /{" "}
      <Keep>
        <Num>10%</Num> one-off.
      </Keep>{" "}
      One close run across all three revenue streams, a weekly <Keep>cash-conversion</Keep>{" "}
      forecast, and <Keep>project-margin</Keep> questions answered from <Keep>the cube.</Keep>
    </>
  ),
  scale: <RevenueMix />,
};

const consulting: Content = {
  inline: "consulting",
  // The × always starts a line, so that the three read as a list.
  title: (
    <>
      <Keep>Project margin</Keep>{" "}
      <Keep>
        <span className="pg-ind-nowrap">× utilization</span> <Keep>{"× bench, "}</Keep>
      </Keep>
    </>
  ),
  highlight: "in one cube.",
  lede: "Consulting finance is two problems: forecasting utilization (which is people math) and forecasting project margin (which is ratio math). Most stacks give you one or the other. NashOS gives you both, with the agent computing realization and recovery on every project on demand.",
  figure: <ConsultingFigure />,
  metrics: [
    {
      plot: <UtilizationByPractice />,
      main: "Utilization %",
      note: "(target vs actual, by practice and by consultant)",
    },
    {
      plot: <Realization />,
      main: "Realization rate",
      note: "(billable / standard)",
      rest: "and recovery rate",
    },
    {
      plot: <MarginThreeWays />,
      main: "Project margin:",
      note: "gross by client, by practice, by partner",
    },
    { plot: <BenchCost />, main: "Bench cost", note: "as % of revenue" },
    {
      plot: <CoverageAndBookToBill />,
      main: (
        <>
          Pipeline coverage and <Keep>book-to-bill</Keep>
        </>
      ),
    },
  ],
  reasons: (
    <>
      <Drivers
        title="Drivers"
        drivers={[
          ["BILLABLE_HOURS", 74],
          ["BILL_RATE", 60],
          ["CONSULTANT_COUNT", 52],
          ["BENCH_DAYS", 18],
        ]}
        plan={MarginPlan}
        text="change the slider, see margin react."
      />
      <Request
        title="What-if:"
        quote="'hire 4 senior consultants in Q3'"
        drawing={<HiringYear />}
        text="shows utilization, gross margin, and cash impact across the year."
      />
      <Request
        title="Agent answers project-margin questions by name:"
        quote="'why is the Acme engagement under-margin?'"
        drawing={<Breakdown />}
        text="and pulls the breakdown."
      />
      <Drawn
        drawing={<Regions />}
        text="Multi-entity ready: collaborative billing across regions handled in the cube, not a workbook."
      />
    </>
  ),
  scenario: (
    <>
      <Keep>
        <Num>60</Num>-person
      </Keep>{" "}
      consultancy,{" "}
      <Keep>
        <Num>4</Num> practices,
      </Keep>{" "}
      mixed T&M and <Keep>fixed-fee.</Keep> Variance investigation starts from movers ranked by
      financial impact; weekly <Keep>re-forecast</Keep> on utilization that ties to gross{" "}
      <Keep>margin live.</Keep>
    </>
  ),
  scale: <RankedMovers />,
};

// Manufacturing and hardware say almost the same. What differs is the drawings:
// a plant drills down through one bar, a hardware company takes a product apart.
const made = ({
  name,
  company,
  plots,
  plan,
  hike,
  dimensions,
  loads,
  ...rest
}: {
  name: string;
  company: ReactNode;
  /** One for each of the five metrics. */
  plots: [ReactNode, ReactNode, ReactNode, ReactNode, ReactNode];
  plan: Plan;
  hike: ReactNode;
  dimensions: ReactNode;
  loads: ReactNode;
} & Pick<Content, "inline" | "figure" | "scale">): Content => ({
  ...rest,
  title: "Unit economics, BOM, COGS:",
  highlight: "drilled all the way down.",
  lede: `${name} finance lives at the intersection of unit economics, supply chain, and capacity planning. NashOS holds all three in one cube: BOM × supplier prices × yield × volume, with what-if at every layer.`,
  metrics: [
    { plot: plots[0], main: "Gross margin", note: "per unit, per SKU, per channel" },
    { plot: plots[1], main: "BOM cost trends and supplier concentration" },
    { plot: plots[2], main: "Inventory turns, days of inventory on hand" },
    { plot: plots[3], main: "Manufacturing yield and scrap rates" },
    { plot: plots[4], main: "Working capital, days payable outstanding" },
  ],
  reasons: (
    <>
      <Drivers
        title="Drivers per SKU"
        drivers={[
          ["BOM_COST", 58],
          ["SUPPLIER_PRICE_INDEX", 44],
          ["YIELD_PCT", 82],
          ["VOLUME", 66],
        ]}
        plan={plan}
        text="the plan is built on real unit economics."
      />
      <Drawn
        drawing={hike}
        text="What-if a 5% supplier price hike across the top 3 components: see the gross margin impact in seconds."
      />
      <Drawn
        drawing={dimensions}
        text="10-dim cube tracks Entity × Product × Period, perfect fit for SKU-level reporting."
      />
      <Drawn
        drawing={loads}
        text="Actual cost, yield, and volume load from your ERP or MES by CSV or Excel file, or through an ERP connector we set up with you; the cube handles the rest."
      />
    </>
  ),
  scenario: (
    <>
      {company}{" "}
      <Keep>
        <Num>14</Num> SKUs,
      </Keep>{" "}
      <Keep>
        <Num>3</Num> contract
      </Keep>{" "}
      manufacturers. <Keep>Per-SKU</Keep> gross margin <Keep>auto-computed;</Keep>{" "}
      <Keep>supplier-price-shock</Keep> scenarios run weekly during sourcing season.
    </>
  ),
});

export const CONTENT: Record<IndustryKey, Content> = {
  saas,
  services,
  consulting,
  manufacturing: made({
    name: "Manufacturing",
    inline: "manufacturing",
    figure: <ManufacturingFigure />,
    company: (
      <>
        <Keep>Mid-stage</Keep> manufacturer,
      </>
    ),
    plots: [
      <MarginBySku />,
      <BomBySupplier />,
      <StockTurns />,
      <YieldAndScrap />,
      <WorkingCapital />,
    ],
    plan: SkuPlan,
    hike: <PriceHike />,
    dimensions: <TenInARow />,
    loads: <PlantToCube />,
    scale: <MakersAndSkus />,
  }),
  hardware: made({
    name: "Hardware",
    inline: "hardware",
    figure: <HardwareFigure />,
    company: (
      <>
        <Keep>Mid-stage</Keep> hardware company,
      </>
    ),
    plots: [
      <MarginByChannel />,
      <PartsToSuppliers />,
      <BoxesOnHand />,
      <BatchOnTheBench />,
      <CashOfOneRun />,
    ],
    plan: RunPlan,
    hike: <PriceHikeInOneUnit />,
    dimensions: <TenFromOnePoint />,
    loads: <BoardToCube />,
    scale: <MakersAndSkus devices />,
  }),
};
