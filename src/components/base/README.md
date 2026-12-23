# What every page except the homepage shares

It began as a copy of the homepage of 2026-11 and was refined for the other pages in 2026-12. The
homepage keeps its own files (`src/components/home/`, `src/components/site-header.tsx`,
`src/components/site-footer.tsx`, `src/styles/home.css`), so a change here never moves anything there.
The price: a link or an address in the header or footer has to be changed in both.

| Piece                                        | Use                                                                                                                                                                                          |
| -------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Band` (`band.tsx`)                          | `<Band id="..." tone="navy">...</Band>`: `<section class="ns-band ns-navy">` > `.ns-wrap` > the line down the page, then your children. `tone` is `"navy"` or `"light"`; the two take turns. |
| `SectionHead` (`band.tsx`)                   | `<SectionHead eyebrow="..." title={...} lede="..." side={...} />`: label on the line, headline, optional sentence and optional button on the right.                                          |
| `useSpineProgress` (`use-spine-progress.ts`) | Fills the line as far as the reader is (`--ns-p`, 0 to 1), with one scroll listener for all bands.                                                                                           |
| `HashLink` (`hash-link.tsx`)                 | A link to a section of the same page: smooth scroll, a jump under reduced motion.                                                                                                            |
| `nb` (`nb.tsx`)                              | Keeps words such as "Holt-Winters" on one line.                                                                                                                                              |
| `SystemStepper` (`system*.ts*`)              | The three steps on `/system`.                                                                                                                                                                |
| `six-figures.tsx`                            | The six small drawings on `/inside-nash`.                                                                                                                                                    |
| `SiteHeader`, `SiteFooter` (`site-*.tsx`)    | The frame of every page (`src/components/page/page.tsx`). `/try` and `/sign-in` leave out the footer's closing block.                                                                        |

## Styles

`src/styles/base.css`. Classes are `ns-*`, custom properties `--ns-*`. Use no Tailwind utility inside a
band: the rules here are unlayered and win over every Tailwind layer.

Tailwind's preflight is loaded before it. What differs from a browser's own defaults: headings have no
size or weight unless a rule gives one, lists have no marks and no padding, buttons have no border and
no background, borders are `0 solid` in the site's border colour (always write the colour with the
width), and `svg` is set back to `inline` inside the three roots.

`position: sticky` needs every ancestor to be free of `overflow: hidden`. The wrapper uses
`overflow-x: clip`, which is safe. The header is `position: fixed`; a page's first band leaves room for
it (`--ns-header-h`).

## Speed

`src/lib/waiting.ts`: on a fresh visit the bands below the first wait until the words at the top are
drawn, and endless motion rests while it is out of sight. It covers the homepage too.
