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
  Breakdown,
  ElevenDaysToOne,
  HiringYear,
  InvoiceToPeriods,
  Log,
  MakersAndSkus,
  PlantToCube,
  PriceHike,
  PriceHikeInOneUnit,
  Regions,
  RevenueMix,
  SignedToRevenue,
  Streams,
  StressTest,
  TenFromOnePoint,
  TenInARow,
  TwoDaysToHalfAnHour,
} from "./drawings";
import type { IndustryKey } from "./industries";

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
    { main: "MRR / ARR", note: "(committed, ramped, ending)" },
    { main: "Net + gross dollar retention", note: "by cohort" },
    {
      main: (
        <>
          Magic Number, CAC payback, <Keep>LTV / CAC</Keep>
        </>
      ),
    },
    { main: "Burn multiple, runway", note: "under stress" },
    { main: "Rule of 40, ARR per FTE" },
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
        text="The Stripe connector loads invoices as monthly billing by product and customer country, with revenue recognised over each service period. CRM data, for example from HubSpot or Salesforce, loads as a CSV or Excel file."
      />
      <Drawn
        drawing={<Log lines={["save", "scenario", "fact", "rate"]} />}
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
      Move to a{" "}
      <Keep>
        <Num>1-day</Num> close,
      </Keep>{" "}
      run weekly <Keep>re-forecasts,</Keep> and surface <Keep>board-ready</Keep> variance commentary
      in{" "}
      <Keep>
        <Num>90</Num> minutes
      </Keep>{" "}
      <Keep>per cycle.</Keep>
    </>
  ),
  scale: <ElevenDaysToOne />,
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
    { main: "Revenue mix:", note: "recurring vs project vs ad-hoc" },
    { main: "Backlog and bookings" },
    { main: "Project profitability", note: "(waterfall by phase)" },
    { main: "Capacity utilization", note: "(people + equipment)" },
    { main: "Cash conversion cycle" },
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
        factors={["capacity change", "pricing change", "backlog conversion"]}
        text="all in one view."
      />
      <Drawn
        drawing={<Log lines={["save", "account", "scenario", "fact"]} />}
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
      Close in{" "}
      <Keep>
        <Num>1</Num> day,
      </Keep>{" "}
      weekly <Keep>cash-conversion</Keep> forecast, and <Keep>project-margin</Keep> investigation{" "}
      <Keep>in seconds.</Keep>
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
    { main: "Utilization %", note: "(target vs actual, by practice and by consultant)" },
    { main: "Realization rate", note: "(billable / standard)", rest: "and recovery rate" },
    { main: "Project margin:", note: "gross by client, by practice, by partner" },
    { main: "Bench cost", note: "as % of revenue" },
    {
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
      mixed T&M and <Keep>fixed-fee.</Keep> Cut variance investigation from{" "}
      <Keep>
        <Num>2</Num> days
      </Keep>{" "}
      to{" "}
      <Keep>
        <Num>30</Num> minutes;
      </Keep>{" "}
      weekly <Keep>re-forecast</Keep> on utilization that ties to gross <Keep>margin live.</Keep>
    </>
  ),
  scale: <TwoDaysToHalfAnHour />,
};

// Manufacturing and hardware say almost the same. What differs is the drawings:
// a plant drills down through one bar, a hardware company takes a product apart.
const made = ({
  name,
  company,
  hike,
  dimensions,
  ...rest
}: {
  name: string;
  company: ReactNode;
  hike: ReactNode;
  dimensions: ReactNode;
} & Pick<Content, "inline" | "figure">): Content => ({
  ...rest,
  title: "Unit economics, BOM, COGS:",
  highlight: "drilled all the way down.",
  lede: `${name} finance lives at the intersection of unit economics, supply chain, and capacity planning. NashOS holds all three in one cube: BOM × supplier prices × yield × volume, with what-if at every layer.`,
  metrics: [
    { main: "Gross margin", note: "per unit, per SKU, per channel" },
    { main: "BOM cost trends and supplier concentration" },
    { main: "Inventory turns, days of inventory on hand" },
    { main: "Manufacturing yield and scrap rates" },
    { main: "Working capital, days payable outstanding" },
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
        drawing={<PlantToCube />}
        text="Connector to your ERP / MES pulls actual cost, yield, and volume; the cube handles the rest."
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
  scale: <MakersAndSkus />,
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
    hike: <PriceHike />,
    dimensions: <TenInARow />,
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
    hike: <PriceHikeInOneUnit />,
    dimensions: <TenFromOnePoint />,
  }),
};
