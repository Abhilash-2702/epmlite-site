// The arithmetic of /calculator, apart from the page so that it can be checked alone.
//
//   hourly rate   salary / 2,080 hours (52 weeks of 40)
//   close         (days - 4) x 8 hours x people x 12 months x rate
//   pack          (hours - 1.5) x 12 months x rate
//
// NashOS is quoted per engagement across Pilot / Operate / Enterprise: there is
// no list price, so the model does not assume one. It shows gross recoverable
// effort; the quote gets subtracted in the conversation. No setting of the four
// sliders gives a negative figure.

export type RoiInput = {
  headcount: number;
  closeDays: number;
  packHours: number;
  salary: number;
};

export type RoiFigures = { close: number; pack: number; total: number };

export function roi({ headcount, closeDays, packHours, salary }: RoiInput): RoiFigures {
  const rate = salary / (52 * 40);
  const close = Math.max(0, closeDays - 4) * 8 * headcount * 12 * rate;
  const pack = Math.max(0, packHours - 1.5) * 12 * rate;
  return { close, pack, total: close + pack };
}

/**
 * The figures as they are printed. The total is rounded from the exact total;
 * the smaller row is rounded too, and the larger row is what is left, so the two
 * rows always add up to the total under them. (Rounding all three apart from
 * each other printed "$3k + $1k = $5k", on one setting in five.)
 *
 * Under $10,000 in whole dollars, from there in thousands. Only the headline
 * changes to millions: "$2.75M" over a ledger of "$2,650k + $100k = $2,750k".
 */
export function printed({ close, pack, total }: RoiFigures) {
  const unit = total < 10_000 ? 1 : 1_000;
  const t = Math.round(total / unit);
  const small = Math.round(Math.min(close, pack) / unit);
  const [c, p] = close < pack ? [small, t - small] : [t - small, small];
  const write = (n: number) => `$${n.toLocaleString("en-US")}${unit === 1 ? "" : "k"}`;
  return {
    close: write(c),
    pack: write(p),
    total: write(t),
    headline: t * unit >= 1_000_000 ? `$${((t * unit) / 1_000_000).toFixed(2)}M` : write(t),
    /** How much of the total the close is, 0 to 1: the split bar. */
    share: t ? c / t : 0,
  };
}
