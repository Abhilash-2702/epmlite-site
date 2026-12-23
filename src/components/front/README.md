# The homepage

A small working model of the product. The visitor picks one line of a group
statement, and the page follows that figure through the questions a board asks:
where it comes from, why it differs from the budget, what comes next, what if,
and who changed it. The last band says what stands behind it and how to try it
with one's own numbers.

| Band                          | File            | What it shows of the product                                   |
| ----------------------------- | --------------- | -------------------------------------------------------------- |
| First screen and statement    | `hero.tsx`      | Profit and loss, actual against budget and last year           |
| Where does it come from       | `companies.tsx` | Consolidation, as reported and consolidated, intercompany      |
| Why is it off budget          | `reasons.tsx`   | An answer from Nash, with the movements behind it              |
| What comes next               | `ahead.tsx`     | Forecast, the methods tested on past months                    |
| What if                       | `whatif.tsx`    | Two drivers and the result, as a scenario of its own           |
| Who changed it                | `changes.tsx`   | Draft, posting, revert and the audit log                       |
| The bar at the lower edge     | `follow.tsx`    | Changes the line and the currency from anywhere on the page    |
| One model behind every answer | `one-model.tsx` | Loading, close, board pack, access, and the free pilot         |
| FAQ                           | `home/faq.tsx`  | Same source as the FAQ for search engines (`home/faq-data.ts`) |

`page.tsx` puts them together, `state.tsx` holds what the visitor has chosen,
`parts.tsx` has the small shared pieces. Styles: `src/styles/front.css` (`fr-*`)
on top of the shared base `src/styles/home.css` (`hp-*`).

## Rules

- **Every figure comes from `model.ts`.** Nothing is typed into a sentence or a
  drawing. The companies add up to the group, the movements to the difference,
  the methods are really run and really tested. Change a number there and the
  whole page follows.
- **It says what the product does, no more.** No time saved, no customers, no
  certificate, no feature that is planned. A sentence about the product must be
  true in the application today.
- The company is an example and is called one. So are the earlier audit entries.
- Amounts are kept in USD thousand; the three companies keep AED, SAR and INR
  books at one fixed rate each.
- A figure that changes is an `<N>`: it lights up once.
- Everything is complete without motion and without JavaScript: the server draws
  the page with EBITDA picked.
- The drawings are `aria-hidden`; what they show stands in a table, a list or a
  sentence next to them, and every control is a native button, select, radio or
  slider.
