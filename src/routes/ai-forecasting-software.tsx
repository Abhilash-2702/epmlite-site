import { createFileRoute } from "@tanstack/react-router";
import { Band } from "@/components/base/band";
import { StickyCta } from "@/components/sticky-cta";
import { Page, PageHero } from "@/components/page/page";
import { CtaStrip, Head, Questions } from "@/components/page/blocks";
import { SaidRows, T, type Said } from "@/components/page/landing/parts";
import {
  Bakeoff,
  Formula,
  Grades,
  Opening,
  SeriesKinds,
  WholeGame,
  type Series,
  type Step,
} from "@/components/page/automation/forecasting";
import { ForecastingFigure } from "@/components/page/figures/ai-forecasting-software";
import { seo } from "@/lib/seo";

// Visible trail + BreadcrumbList schema. Same array to both so they can't drift.
const CRUMBS = [{ name: "AI forecasting", path: "/ai-forecasting-software" }];

// The explainer comes first on the page: the definition stands where answer
// engines look for it. Each entry is one paragraph, opened by its own claim.
const [BAKE_OFF, HOLDOUT, ...CLAIMS]: Said[] = [
  {
    lead: "Honest AI forecasting is a bake-off, not an oracle.",
    rest: (
      <>
        <T>
          {
            "Fit multiple algorithms to each series, hold back the most recent periods, score every model on data it never saw, and "
          }
        </T>
        <strong>ship the one that earned it.</strong>
        <T>
          {
            ' NashOS runs this as a workflow: 15 algorithms available, candidates compared side by side on holdout RMSE, MAE, and MAPE, with the best performer\'s forecast saved into a forecast scenario. No single "AI" makes the forecast. The scoreboard does.'
          }
        </T>
      </>
    ),
  },
  {
    lead: "The holdout window is the whole game.",
    rest: (
      <>
        <T>
          {
            "A model can trace your historical revenue perfectly and still know nothing about next quarter: that's overfitting, and training-fit metrics reward it. So judge models only on periods they never saw, and read MAPE as the headline: "
          }
        </T>
        <strong>
          <T>{"under 5% is excellent, "}</T>
          <span className="pg-nb">5–15%</span> good, <span className="pg-nb">15–30%</span>
          <T>{" workable, above 30% means the model isn't useful."}</T>
        </strong>
        <T>
          {
            ' Those bands are the honest answer to "how accurate is it": accuracy is a property of your series, not of the software.'
          }
        </T>
      </>
    ),
  },
  {
    lead: "The statistical-versus-ML debate mostly evaporates once you measure.",
    rest: "Short, noisy series favor simple methods (linear regression, moving averages) because heavier models memorize noise and call it signal. Long, clean, seasonal series are where ARIMA and SARIMA tend to win. You don't have to pick a camp: shortlist the candidates, compare them side by side, and read the holdout column. That's also the difference from the single fitted curve legacy planning suites bolt on: the side-by-side comparison at /vs/anaplan covers it.",
  },
  {
    lead: "Some series can't be forecast at all:",
    rest: (
      <>
        <T>
          {
            "a brand-new product line has no history, and no algorithm extrapolates from nothing. NashOS handles those with a driver-based hybrid: mark the inputs as drivers with a unit of measure (price, units, retention), write member formulas like "
          }
        </T>
        <Formula>SALARIES_ENG = HEADCOUNT_ENG × −10000,</Formula>
        <T>
          {
            " and let the math compose the line. When the new line accrues enough actuals, you can move it to the statistical bake-off like everything else."
          }
        </T>
      </>
    ),
  },
  {
    lead: "The agent runs the same comparison.",
    rest: "Forecasting is one of four tool categories (among the 45+ tools, the forecasting ones fit algorithms, compare metrics, name the most accurate algorithm, and run what-ifs), and every write lands as a draft a human must post, with the save recorded against who made it and when. Ask for a comparison in plain English, then save the winner's forecast yourself. How the whole agent platform works is at /agentic-fpa-platform.",
  },
];

const WORKFLOW: Step[] = [
  {
    title: "Fit",
    meta: "Step 1",
    body: "15 algorithms are available to fit the series, from linear regression and moving averages through Holt-Winters to ARIMA and SARIMA. The most recent periods are held back as the test the models never see.",
  },
  {
    title: "Compare",
    meta: "Step 2",
    body: "Side-by-side RMSE / MAE / MAPE, scored on the holdout window only. Training fit is ignored: it rewards overfitting. Lowest holdout MAPE is usually your winner.",
  },
  {
    title: "Save",
    meta: "Step 3",
    body: "Save the winner's forecast into a forecast scenario, recorded with who saved it and when. No quietly swapped methodology behind the board deck: the saved forecast is the one the reports read.",
  },
  {
    title: "Revisit",
    meta: "Step 4",
    body: "Keep the winning algorithm for the next cycle and revisit the choice on a cadence: a series that changes character, from new pricing or a new channel, deserves a re-run of the bake-off.",
  },
];

const SERIES: [Series, Series, Series] = [
  {
    title: "Short, noisy series",
    meta: "Under 18 months",
    body: "Stick with linear regression or moving averages: fancier models overfit thin data. Holt-Winters is the middle ground: it captures trend plus seasonality without needing much history.",
  },
  {
    title: "Long, seasonal series",
    meta: "24+ months",
    body: "ARIMA and SARIMA tend to win on clean monthly data with clear seasonality. They're slower to fit but accurate when the signal is there. This is where the heavier models earn their keep.",
  },
  {
    title: "Brand-new lines",
    meta: "No history",
    body: "No algorithm extrapolates from nothing. Model the inputs instead (price, units, retention) with drivers and member formulas, and let the math compose the revenue line. Graduate to statistical once actuals accrue.",
  },
];

const FAQ = [
  {
    question: "What is AI forecasting software?",
    answer:
      "AI forecasting software fits statistical and machine-learning models to your historical financials and projects them forward. Done honestly, it fits several algorithms per series, scores each on a holdout window the models never saw, and ships the best performer. NashOS makes 15 algorithms available, compares candidates on holdout RMSE / MAE / MAPE, and saves the winner's forecast into a forecast scenario.",
  },
  {
    question: "How accurate is AI forecasting?",
    answer:
      "It depends on the series: anyone quoting one accuracy number for all forecasting is selling something. The honest yardstick is MAPE on a holdout window: under 5% is excellent, 5–15% good, 15–30% workable, and above 30% means the model isn't useful. Stable, seasonal series often land in the good band; volatile or brand-new series may not, and the right response there is driver-based planning, not a fancier curve.",
  },
  {
    question: "How much historical data do I need?",
    answer:
      "Rules of thumb: with under 18 months of noisy data, stick to simple methods like linear regression or moving averages: anything fancier overfits. With 24+ months of clean monthly data and clear seasonality, ARIMA or SARIMA tends to win. Either way, hold back recent periods and let holdout MAPE make the call, not the calendar.",
  },
  {
    question: "Can you forecast a brand-new product line with no history?",
    answer:
      "Not with a fitted curve: no algorithm can extrapolate from zero data points, and software that claims otherwise is guessing. NashOS handles new lines with a driver-based plan: mark the inputs as drivers (price, units, retention), write member formulas, and let the math compose the revenue line. Once the line accrues real history, you switch it to the statistical bake-off like any other series.",
  },
  {
    question: "How does NashOS pick the winning algorithm?",
    answer:
      "It doesn't guess: it measures. 15 algorithms are available; each candidate is scored on RMSE / MAE / MAPE against a holdout window, and you compare candidates side by side: lowest holdout MAPE is usually the one to keep. You save the winner's forecast into a forecast scenario, and the agent can run the whole comparison, with every write gated by draft-before-commit.",
  },
  {
    question: "Do I need a data science team to run AI forecasting software?",
    answer:
      "No. The metrics that matter are readable in minutes: MAPE is the percentage miss, RMSE and MAE are the miss in dollars, and R² is historical fit. Our guide at /blog/picking-a-forecast-algorithm-without-a-data-science-team walks through the 15 algorithms and when each tends to win.",
  },
];

export const Route = createFileRoute("/ai-forecasting-software")({
  head: () =>
    seo({
      title: "AI Forecasting Software | 15 Algorithms – NashOS",
      description:
        "AI forecasting software from NashOS compares 15 algorithms on holdout data to select reliable forecasts for financial planning, reporting, and decision-making.",
      path: "/ai-forecasting-software",
      faq: import.meta.env.SSR ? FAQ : undefined,
      breadcrumbs: import.meta.env.SSR ? CRUMBS : undefined,
    }),
  component: AiForecastingPage,
});

function AiForecastingPage() {
  return (
    <Page>
      <PageHero
        crumbs={CRUMBS}
        eyebrow="AI forecasting"
        title="AI Forecasting Software"
        subtitle={"Shows its work: 15\u00a0algorithms, one honest scoreboard."}
        lede={
          "Most AI forecasting software asks you to trust a black box. NashOS fits 15\u00a0algorithms to your series, scores them on holdout MAPE / RMSE / MAE, and saves the winner's forecast: the forecast that ships is the one that earned it. For series with no history, a driver-based plan takes over."
        }
        primaryCta={{ label: "Try with your data", to: "/try" }}
        secondaryCta={{ label: "Book a walkthrough", to: "/demo" }}
        figure={<ForecastingFigure />}
      />

      <Band tone="light">
        <Head title="How AI forecasting actually works, when done honestly" />
        <Opening {...BAKE_OFF} />
        <WholeGame {...HOLDOUT} />
        <SaidRows items={CLAIMS} />
      </Band>

      <Band tone="navy">
        <Head
          title="The workflow: fit, compare, save, revisit"
          caption="Four steps, none of them magic. The winning model is chosen on evidence you can read, and it has to re-earn the job whenever you re-run the bake-off."
        />
        <Bakeoff steps={WORKFLOW} />
      </Band>

      <Band tone="light">
        <Head
          title="Match the method to the series"
          caption="There is no best algorithm, only the best algorithm for this series, this cycle. Start with the rules of thumb, then let the holdout decide."
        />
        <SeriesKinds items={SERIES} />
        <Grades
          title="Reading the metrics"
          meta="Rule of thumb"
          metric="MAPE"
          grades={[
            "under 5% is\u00a0excellent,",
            "5–15% good,",
            "15–30% workable,",
            "above 30% not useful.",
          ]}
          rest="R² near 1 means strong historical fit; RMSE and MAE state the typical miss in dollars. Always read MAPE, RMSE, and MAE on holdout."
        />
      </Band>

      <Band tone="navy">
        <Questions title="Common questions" items={FAQ} />
        <CtaStrip
          title="Run the bake-off on"
          highlight="your own series."
          lede={
            <span className="pg-ln">
              <T>
                A walkthrough on your data within one business day at /try: run the bake-off on your
                real numbers and read the holdout scoreboard yourself. Or size the payoff first at
                /calculator.
              </T>
            </span>
          }
          primaryCta={{ label: "Try with your data", to: "/try" }}
          secondaryCta={{ label: "Book a demo", to: "/demo" }}
        />
      </Band>

      <StickyCta label="Book a demo" to="/demo" />
    </Page>
  );
}
