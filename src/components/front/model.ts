// The small finance model the homepage runs on.
//
// A sample group: three companies, books in three currencies, 35 months of actuals and a budget
// for the last month. Every figure on the homepage is worked out from it, on the server for the
// first view and in the browser from then on. Nothing on the page is a typed-in number, so the
// statement, the reasons, the forecast and the record cannot disagree.
//
// Amounts are thousands of US dollars. Costs are negative. A positive difference is good news.
// All companies, rates and figures are invented.

export type CompanyId = "retail" | "dist" | "serv";
export type Account = "rev" | "cogs" | "staff" | "rent" | "other";
export type LineId = Account | "gp" | "ebitda";
export type Currency = "USD" | "AED" | "SAR" | "INR";

export const COMPANIES: { id: CompanyId; name: string; city: string; books: Currency }[] = [
  { id: "retail", name: "Retail", city: "Dubai", books: "AED" },
  { id: "dist", name: "Distribution", city: "Riyadh", books: "SAR" },
  { id: "serv", name: "Services", city: "Mumbai", books: "INR" },
];
export const companyName = (id: CompanyId) => COMPANIES.find((c) => c.id === id)!.name;

/** Units of the currency for one US dollar, the month's average. */
export const RATE: Record<Currency, number> = { USD: 1, AED: 3.6725, SAR: 3.75, INR: 90 };

export const LINES: {
  id: LineId;
  name: string;
  /** In the middle of a sentence. */
  word: string;
  plural?: boolean;
  total?: boolean;
  parts: Account[];
}[] = [
  { id: "rev", name: "Revenue", word: "revenue", parts: ["rev"] },
  { id: "cogs", name: "Cost of sales", word: "cost of sales", parts: ["cogs"] },
  { id: "gp", name: "Gross profit", word: "gross profit", total: true, parts: ["rev", "cogs"] },
  { id: "staff", name: "Staff costs", word: "staff costs", plural: true, parts: ["staff"] },
  { id: "rent", name: "Rent", word: "rent", parts: ["rent"] },
  { id: "other", name: "Other costs", word: "other costs", plural: true, parts: ["other"] },
  {
    id: "ebitda",
    name: "EBITDA",
    word: "EBITDA",
    total: true,
    parts: ["rev", "cogs", "staff", "rent", "other"],
  },
];
export const lineOf = (id: LineId) => LINES.find((l) => l.id === id)!;
/** A cost line is spent, not earned: more of it is worse. */
export const isCost = (id: LineId) => id !== "rev" && id !== "gp" && id !== "ebitda";

export const MONTHS = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");
/** Months of history. Month 0 is a January, the last one is November. */
export const LENGTH = 35;
export const NOW = LENGTH - 1;

type ByAccount = Record<Account, number>;
const set = (rev: number, cogs: number, staff: number, rent: number, other: number): ByAccount => ({
  rev,
  cogs,
  staff,
  rent,
  other,
});

// November, with customers and suppliers outside the group.
const ACTUAL: Record<CompanyId, ByAccount> = {
  retail: set(5197, -2154, -618, -412, -377),
  dist: set(2405, -2142, -291, -96, -206),
  serv: set(903, -329, -522, -40, -109),
};
const BUDGET: Record<CompanyId, ByAccount> = {
  retail: set(5340, -2190, -610, -380, -372),
  dist: set(2360, -2060, -284, -96, -198),
  serv: set(880, -318, -500, -40, -112),
};

/** What the companies sold to each other in November: what each side has in its books. */
export const PAIRS: {
  id: string;
  seller: CompanyId;
  buyer: CompanyId;
  what: string;
  sold: number;
  booked: number;
  budget: number;
  /** The buyer's account. The seller's is always revenue. */
  into: Account;
}[] = [
  {
    id: "goods",
    seller: "dist",
    buyer: "retail",
    what: "Goods",
    sold: 901,
    booked: 897,
    budget: 920,
    into: "cogs",
  },
  {
    id: "fees-retail",
    seller: "serv",
    buyer: "retail",
    what: "Service fees",
    sold: 181,
    booked: 181,
    budget: 181,
    into: "other",
  },
  {
    id: "fees-dist",
    seller: "serv",
    buyer: "dist",
    what: "Service fees",
    sold: 119,
    booked: 119,
    budget: 119,
    into: "other",
  },
];

// ---- History -------------------------------------------------------------------------------

// Share of a normal month, January to December. Shops live from the end of the year.
const SEASON: Record<CompanyId, number[]> = {
  retail: [0.95, 0.91, 1.0, 0.98, 0.97, 0.93, 0.89, 0.92, 0.96, 1.01, 1.09, 1.23],
  dist: [0.96, 0.95, 1.0, 1.0, 0.99, 0.96, 0.93, 0.95, 1.0, 1.04, 1.1, 1.07],
  serv: [0.98, 0.98, 1.0, 0.99, 1.0, 1.0, 1.0, 1.0, 1.01, 1.01, 1.02, 1.03],
};
const GROWTH: Record<Account, Record<CompanyId, number>> = {
  rev: { retail: 0.07, dist: 0.05, serv: 0.14 },
  cogs: { retail: 0.075, dist: 0.055, serv: 0.13 },
  staff: { retail: 0.05, dist: 0.04, serv: 0.12 },
  rent: { retail: 0.02, dist: 0.03, serv: 0.05 },
  other: { retail: 0.04, dist: 0.03, serv: 0.06 },
};
// Real months are never smooth. One list, read from a different place for every series.
const BUMPS = [6, -9, 4, 11, -7, 2, -12, 8, -3, 9, -5, 1, 7, -10, 5, -2, 12, -8, 3];
const bump = (t: number, at: number) => (t === NOW ? 0 : BUMPS[(t * 7 + at) % BUMPS.length] / 850);

function month(c: CompanyId, a: Account, t: number): number {
  const own = COMPANIES.findIndex((x) => x.id === c) * 7;
  const at = own + ["rev", "cogs", "staff", "rent", "other"].indexOf(a);
  const base = ACTUAL[c][a];
  const years = (t - NOW) / 12;
  if (a === "rent") {
    // A lease is a step, not a slope. Retail opened a store in September.
    const steps = Math.pow(1 + GROWTH.rent[c], Math.floor(t / 12) - 2);
    return Math.round((c === "retail" && t < 32 ? -380 : base) * steps);
  }
  const grown = base * Math.pow(1 + GROWTH[a][c], years);
  if (a !== "rev" && a !== "cogs") return Math.round(grown * (1 + bump(t, at)));
  // Cost of sales goes up and down with the sales of the month.
  const wave = bump(t, own) + (a === "cogs" ? bump(t, at) / 4 : 0);
  return Math.round(((grown * SEASON[c][t % 12]) / SEASON[c][10]) * (1 + wave));
}

const HISTORY = {} as Record<CompanyId, Record<Account, number[]>>;
for (const c of COMPANIES) {
  HISTORY[c.id] = {} as Record<Account, number[]>;
  for (const a of ["rev", "cogs", "staff", "rent", "other"] as Account[])
    HISTORY[c.id][a] = Array.from({ length: LENGTH }, (_, t) => month(c.id, a, t));
}

/** What a pair traded in month `t`: the two sides agree in every month but the last. */
function traded(p: (typeof PAIRS)[number], t: number): [number, number] {
  if (t === NOW) return [p.sold, p.booked];
  const like = HISTORY[p.buyer][p.into];
  const v = Math.round((p.sold * like[t]) / like[NOW]);
  return [v, v];
}

// ---- Corrections the visitor posts ---------------------------------------------------------

export type Draft = {
  company: CompanyId;
  account: Account;
  /** Thousands of the company's own currency, as it is booked. */
  local: number;
  /** What the person types. */
  ask: string;
};

/** The correction that is offered for each line. */
export const DRAFTS: Record<LineId, Draft> = (() => {
  const other: Draft = {
    company: "retail",
    account: "other",
    local: -88,
    ask: "Retail has no electricity bill in November. Book AED 88,000 in other costs.",
  };
  const cogs: Draft = {
    company: "dist",
    account: "cogs",
    local: -60,
    ask: "Freight of SAR 60,000 for Distribution belongs in November. Book it in cost of sales.",
  };
  return {
    ebitda: other,
    other,
    cogs,
    gp: cogs,
    rev: {
      company: "dist",
      account: "rev",
      local: -75,
      ask: "Take the credit note of SAR 75,000 off Distribution's November revenue.",
    },
    staff: {
      company: "serv",
      account: "staff",
      local: -1080,
      ask: "Book INR 1,080,000 of overtime for Services in November, staff costs.",
    },
    rent: {
      company: "retail",
      account: "rent",
      local: -66,
      ask: "Rent for Retail's storage unit is missing in November. Book AED 66,000.",
    },
  };
})();
export const draftKey = (d: Draft) => `${d.company}.${d.account}`;
export const draftAmount = (d: Draft) =>
  Math.round(d.local / RATE[COMPANIES.find((c) => c.id === d.company)!.books]);

/** The keys of the posted drafts. */
export type Posted = readonly string[];
function correction(posted: Posted, c: CompanyId, a: Account): number {
  if (!posted.includes(`${c}.${a}`)) return 0;
  const d = Object.values(DRAFTS).find((x) => x.company === c && x.account === a);
  return d ? draftAmount(d) : 0;
}

// ---- Reading the model ---------------------------------------------------------------------

const add = (n: number[]) => n.reduce((s, v) => s + v, 0);

/** One company's own figure, without what it traded inside the group. */
export function outside(c: CompanyId, line: LineId, t: number, posted: Posted): number {
  return add(
    lineOf(line).parts.map((a) => HISTORY[c][a][t] + (t === NOW ? correction(posted, c, a) : 0)),
  );
}

/** What one company traded inside the group, on one line. */
export function inside(c: CompanyId, line: LineId, t: number): number {
  const parts = lineOf(line).parts;
  return add(
    PAIRS.map((p) => {
      const [sold, booked] = traded(p, t);
      return (
        (p.seller === c && parts.includes("rev") ? sold : 0) -
        (p.buyer === c && parts.includes(p.into) ? booked : 0)
      );
    }),
  );
}

/** One company's statement, as it reported it. */
export const reported = (c: CompanyId, line: LineId, t: number, posted: Posted) =>
  outside(c, line, t, posted) + inside(c, line, t);

export type View = "reported" | "consolidated";
export function group(line: LineId, t: number, posted: Posted, view: View = "consolidated") {
  return add(
    COMPANIES.map((c) =>
      view === "reported" ? reported(c.id, line, t, posted) : outside(c.id, line, t, posted),
    ),
  );
}
/** What the consolidation takes out. */
export const eliminated = (line: LineId, t = NOW) =>
  -add(COMPANIES.map((c) => inside(c.id, line, t)));

function budgetInside(c: CompanyId, line: LineId) {
  const parts = lineOf(line).parts;
  return add(
    PAIRS.map(
      (p) =>
        (p.seller === c && parts.includes("rev") ? p.budget : 0) -
        (p.buyer === c && parts.includes(p.into) ? p.budget : 0),
    ),
  );
}
export function budget(line: LineId, view: View = "consolidated", c?: CompanyId) {
  const of = (id: CompanyId) =>
    add(lineOf(line).parts.map((a) => BUDGET[id][a])) +
    (view === "reported" ? budgetInside(id, line) : 0);
  return c ? of(c) : add(COMPANIES.map((x) => of(x.id)));
}

export const series = (line: LineId, posted: Posted) =>
  Array.from({ length: LENGTH }, (_, t) => group(line, t, posted));

// ---- Why it moved --------------------------------------------------------------------------

export type Mover = { company: CompanyId; account: Account; value: number };

/**
 * The difference to budget, company by company and line by line, the largest first. Trade inside
 * the group is out on both sides, so the movers add up to the difference exactly.
 */
export function movers(line: LineId, posted: Posted): Mover[] {
  return COMPANIES.flatMap((c) =>
    lineOf(line).parts.map((a) => ({
      company: c.id,
      account: a,
      value: outside(c.id, a, NOW, posted) - BUDGET[c.id][a],
    })),
  )
    .filter((m) => m.value !== 0)
    .sort((x, y) => Math.abs(y.value) - Math.abs(x.value));
}
/** The month since which a line stands at a new level, or null when it moves every month. */
export function stepped(c: CompanyId, a: Account): string | null {
  const h = HISTORY[c][a];
  let t = NOW;
  while (t > 0 && h[t - 1] === h[NOW]) t--;
  return t < NOW && t > NOW - 9 ? MONTHS[t % 12] : null;
}

// ---- What comes next: six methods, tested on the past ---------------------------------------

export type MethodId = "year-trend" | "year" | "avg3" | "avg12" | "trend" | "hw";
/** null: every line with the method that missed least on it, as the product starts out. */
export type Choice = MethodId | null;

export const AHEAD = 12;
const LAGS = 6;
const ORIGINS = 6;
const mean = (n: number[]) => add(n) / n.length;

export const METHODS: {
  id: MethodId;
  name: string;
  how: string;
  run: (s: number[], steps: number) => number[];
}[] = [
  {
    id: "year-trend",
    name: "Same month last year, with trend",
    how: "Last year's month, scaled by how the last six months compare with the same six a year ago.",
    run: (s, steps) => {
      const n = s.length;
      const g = add(s.slice(-6)) / add(s.slice(n - 18, n - 12));
      const k = g > 0 ? Math.min(1.15, Math.max(0.85, g)) : 1;
      const out: number[] = [];
      for (let i = 0; i < steps; i++) out.push((i < 12 ? s[n + i - 12] : out[i - 12]) * k);
      return out;
    },
  },
  {
    id: "year",
    name: "Same month last year",
    how: "The figure of the same month, one year ago.",
    run: (s, steps) => Array.from({ length: steps }, (_, i) => s[s.length + (i % 12) - 12]),
  },
  {
    id: "avg3",
    name: "Average of 3 months",
    how: "The mean of the last three months, held flat.",
    run: (s, steps) => Array(steps).fill(mean(s.slice(-3))),
  },
  {
    id: "avg12",
    name: "Average of 12 months",
    how: "The mean of the last twelve months, held flat.",
    run: (s, steps) => Array(steps).fill(mean(s.slice(-12))),
  },
  {
    id: "trend",
    name: "Straight-line trend",
    how: "A straight line through the whole history, carried on.",
    run: (s, steps) => {
      const n = s.length;
      const mx = (n - 1) / 2;
      const my = mean(s);
      const slope = add(s.map((y, x) => (x - mx) * (y - my))) / add(s.map((_, x) => (x - mx) ** 2));
      return Array.from({ length: steps }, (_, i) => my + slope * (n + i - mx));
    },
  },
  {
    id: "hw",
    name: "Holt-Winters",
    how: "Level, trend and season, each updated month by month, with recent months counting more.",
    run: (s, steps) => {
      const P = 12;
      let level = mean(s.slice(0, P));
      let trend = (mean(s.slice(P, 2 * P)) - level) / P;
      const season = s.slice(0, P).map((v) => v - level);
      s.forEach((v, t) => {
        const was = level;
        level = 0.3 * (v - season[t % P]) + 0.7 * (level + trend);
        trend = 0.1 * (level - was) + 0.9 * trend;
        season[t % P] = 0.3 * (v - level) + 0.7 * season[t % P];
      });
      return Array.from(
        { length: steps },
        (_, i) => level + (i + 1) * trend + season[(s.length + i) % P],
      );
    },
  },
];

type Run = (s: number[], steps: number) => number[];
const runOf = (id: MethodId) => METHODS.find((m) => m.id === id)!.run;
const runs = (line: LineId, posted: Posted, choice: Choice): { s: number[]; run: Run }[] =>
  lineOf(line).parts.map((a) => ({
    s: series(a, posted),
    run: runOf(choice ?? bestFor(a, posted)),
  }));
const sum = (lists: number[][]) => lists[0].map((_, i) => add(lists.map((l) => l[i])));

/**
 * The test: six times the method stands at an earlier month and forecasts the next six, which have
 * happened since. A total is the sum of its lines, each forecast on its own.
 */
export function trials(line: LineId, posted: Posted, choice: Choice) {
  const parts = runs(line, posted, choice);
  return Array.from({ length: ORIGINS }, (_, k) => {
    const from = LENGTH - LAGS - k;
    return { from, values: sum(parts.map((p) => p.run(p.s.slice(0, from), LAGS))) };
  });
}
/** How far the test runs were off, in percent of what happened. */
export function miss(line: LineId, posted: Posted, choice: Choice): number {
  const real = series(line, posted);
  let off = 0;
  let all = 0;
  for (const t of trials(line, posted, choice))
    t.values.forEach((v, i) => {
      off += Math.abs(v - real[t.from + i]);
      all += Math.abs(real[t.from + i]);
    });
  return (100 * off) / all;
}

const BEST: Record<string, MethodId> = {};
/** The method with the smallest miss on one line. */
export function bestFor(a: Account, posted: Posted): MethodId {
  return (BEST[`${a}|${posted.join()}`] ??= METHODS.map((m) => m.id).reduce((x, y) =>
    miss(a, posted, y) < miss(a, posted, x) ? y : x,
  ));
}

/** The next twelve months. */
export function forecast(line: LineId, posted: Posted, choice: Choice): number[] {
  return sum(runs(line, posted, choice).map((p) => p.run(p.s, AHEAD).map(Math.round)));
}

// ---- What if -------------------------------------------------------------------------------

export type Change = { sales: number; costs: number };
/** The next twelve months of every line, as forecast. */
export function nextYear(posted: Posted, choice: Choice): ByAccount {
  return Object.fromEntries(
    (["rev", "cogs", "staff", "rent", "other"] as Account[]).map((a) => [
      a,
      add(forecast(a, posted, choice)),
    ]),
  ) as ByAccount;
}
/** Cost of sales moves with sales, the other costs with the second change. */
export function changed(base: ByAccount, line: LineId, by: Change): number {
  return add(
    lineOf(line).parts.map((a) =>
      Math.round(base[a] * (1 + (a === "rev" || a === "cogs" ? by.sales : by.costs) / 100)),
    ),
  );
}

// ---- Writing figures -----------------------------------------------------------------------

const grouped = (n: number, digits = 0) =>
  n.toFixed(digits).replace(/\B(?=(\d{3})+(?!\d))/g, digits ? "" : ",");

/** The unit under a statement. Rupees are read in crores. */
export const UNIT: Record<Currency, string> = {
  USD: "USD thousand",
  AED: "AED thousand",
  SAR: "SAR thousand",
  INR: "INR crore",
};
/** A cell of a statement: costs and bad differences in brackets. */
export function cell(v: number, cur: Currency): string {
  const n = Math.abs(v) * RATE[cur];
  const text = cur === "INR" ? grouped(n / 10000, 2) : grouped(n);
  if (!Number(text.replace(/,/g, ""))) return "0";
  return v < 0 ? `(${text})` : text;
}
/** An amount in a sentence, without its sign: $1.21M, AED 775k, INR 10.9 crore. */
export function money(v: number, cur: Currency): string {
  const n = Math.abs(v) * RATE[cur];
  if (cur === "INR")
    return n >= 10000
      ? `INR\u00a0${three(n / 10000)}\u00a0crore`
      : `INR\u00a0${three(n / 100)}\u00a0lakh`;
  const sign = cur === "USD" ? "$" : `${cur}\u00a0`;
  return n >= 999.5 ? `${sign}${three(n / 1000)}M` : `${sign}${Math.round(n)}k`;
}
/** The same inside a drawing, where there is no room to repeat the currency: $119k, 437k, 1.07 cr. */
export const brief = (v: number, cur: Currency) =>
  money(v, cur)
    .replace(/^[A-Z]{3}\u00a0/, "")
    .replace("crore", "cr");
/** A round amount on an axis: $1.5M where brief() says $1.50M. */
export const round = (v: number, cur: Currency) =>
  brief(v, cur)
    .replace(/(\.\d*?)0+(?=\D|$)/, "$1")
    .replace(/\.(?=\D|$)/, "");
/** Three figures that count. */
function three(n: number): string {
  return n >= 100 ? grouped(n) : n.toFixed(n >= 10 ? 1 : 2);
}
export const percent = (n: number, digits = 1) => `${Math.abs(n).toFixed(digits)}%`;
