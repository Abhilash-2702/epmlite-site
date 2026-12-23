# The inner-page kit

Every page except the homepage is built from the parts in this folder. They stand on the shared base
(`src/components/base`, `src/styles/base.css`): colours, fonts, header, footer, bands, buttons and the
line that runs down the left side of the page. Styles are in `src/styles/pages.css`.

## The idea

The homepage has one picture: many lines merge into one, and that line runs down the page. Inner
pages speak the same language at every size:

| What the page says      | How it is shown                                                                                    | Part                                   |
| ----------------------- | -------------------------------------------------------------------------------------------------- | -------------------------------------- |
| The page's main fact    | A line drawing in the hero; its last line becomes the spine                                        | `Figure` + `figures/`                  |
| A number                | On a ruler with as many marks; a statement has a small drawing in that place                       | `Tallies`, `Ruler`                     |
| A range                 | A bar on a common scale                                                                            | `ScaleTable`                           |
| Us against one other    | The side that is ahead gets the filled cell, whichever it is                                       | `VerdictTable`, `TwoEnds` (`compare/`) |
| One thing after another | Nodes on a line                                                                                    | `Sequence`                             |
| A statement and why     | Headline left, explanation right, a hairline between                                               | `Rows`                                 |
| A group of equals       | One shared frame with hairlines inside                                                             | `Frame`                                |
| Places to go            | Rows; the title is the link                                                                        | `LinkRows`                             |
| Something to be read    | Contents on the left (on a phone a bar at the lower edge, from six sections on), text on the right | `Doc`, `ArticleBody`                   |
| Things you can try      | One frame, a small drawing at the end of each row                                                  | `DrawnRows`                            |
| A few short answers     | All of them in sight, nothing to open                                                              | `Answers`                              |
| What happens next       | Words and buttons left, the path drawn on the right                                                | `Outro`                                |

Pick the part that matches what the text already says. Do not use the same part twice in a row.
The first eleven and `Outro`, `Answers`, `DrawnRows` (`act.tsx`) serve any page. Parts written for one
page or one group are in a file or folder of that name (`company.tsx`, `plans.tsx`, `roi.tsx`, ...).

## A page

```tsx
<Page>
  <PageHero crumbs={CRUMBS} eyebrow="…" title="…" lede="…" primaryCta={…} figure={<CloseFigure />} />
  <Band tone="light">…</Band>
  <Band tone="navy">…</Band>
  <Band tone="navy">
    <Questions title="Common questions" items={FAQ} />
    <CtaStrip title="…" highlight="…" primaryCta={…} />
  </Band>
</Page>
```

- The band after the hero is light; after that navy and light alternate. The last band is navy when
  it can be, and the page's own call to action is a `CtaStrip` at its end, not a band of its own:
  the footer opens with a large closing block and the two must not compete.
- Blocks inside a band space themselves. No spacer elements, no inline margins.
- `crumbs` and `seo({ breadcrumbs })` get the same array; `Questions` and `seo({ faq })` get the same
  array. Search engines compare them.
- `Page` ends with "More like this": up to three related pages, chosen in `src/lib/pages.ts`. That file
  is the one list of public pages. A new page goes in there, in `public/sitemap.xml` and in
  `src/lib/og-pictures.ts`, and is then in the site map, in the automatic links and in the related row.
- `title` and `highlight` are the h1. If a page's h1 has to stay an exact phrase, put the brand line
  in `subtitle`.

## A figure

Read the header of `figure.tsx`. In short: draw in a 480 × 360 box with `Line`, `Dot`, `Ring`,
`Ticks`; put words in `FigLabel`; end every `Pulse` at the bottom left corner `(0, 360)`, where the
hero's line picks it up. A figure shows the page's main fact with words and numbers that already
stand on that page. It has to be complete without motion.

Another height is fine (`<Figure h={420}>`, then everything ends at `(0, 420)`); keep the width.

`Sheet` is a filled box, so that sheets can lie on each other. `Line` and `Ring` can be `dashed` (not
yet: planned, a draft, an open place), a `Line` can be `dotted` (only a direction). A `Beat` is a pulse
that runs once, in step with the figure's other Beats: for an order of events. The same parts work in
a small drawing on a light band: the strokes take the band's blue.

## An article

`src/lib/post-bodies.ts` holds the text. Marks give it structure, none of them adds a word: `Step 1: ...`,
`[[A heading.]]`, `[Tools first.] An agent is ...` (the phrase hangs in the margin), `>` a paragraph to
remember, `-` a line of a list, `**bold**`, `~HEADCOUNT_ENG~`, `{under 5% is excellent, ...}` (grades on one
scale) and an indented formula. A mark never stands alone between two spaces, because the words are counted
for search engines. The header of `article.tsx` explains them.

`DataTable` takes `widths`, a share in percent for each column, where one column holds most of the text.

## The line down the page

`Band` draws it. Where it runs is set once, in `.pg` in `pages.css`: `--pg-out` is how far left of the
text it is, `--pg-node` how big a node on it is, `--pg-tick` how long the short line from the node to
the text is. On a phone it runs in the page's margin, from 768 px in a column of its own. A head hangs
on it by itself; anything else that should (a step, a date) uses these three.

## Motion

- `usePlayOnce()` (`play-once.ts`) runs a small sequence once, when it comes into view.
- Things that go on moving are allowed in figures only. The pause button in the top bar stops them
  (`src/lib/motion.ts`): CSS animations by themselves; script asks `still()` and listens with
  `onStillChange()`.

## Rules

- Words are the owner's. Layout may split a paragraph at a sentence end when it lists things; it may
  not change, add or reorder words.
- No em dashes, no sparkle marks, no pills, no glow, no gradient text, no floating cards.
- Colours only through the `--ns-*` tokens, so every part works on navy and on light.
- Styles used by several pages stay in `src/styles/pages.css`. What belongs to one group of pages is in
  `src/styles/pages/<group>.css` and is imported by the component that needs it. Never import it in a
  route file or in `styles.css`: then every page on the site has to load it.
- Two texts next to each other in a headline (`title` and `highlight`) get their space inside the first
  string. A space of its own is dropped from the name that screen readers get.
- Classes start with `pg-`. No Tailwind utilities on these pages: the rules here are unlayered and
  win over them anyway.
- Phones first: nothing scrolls sideways at 320 px, targets are at least 44 px high, and a table
  becomes blocks instead of shrinking.
