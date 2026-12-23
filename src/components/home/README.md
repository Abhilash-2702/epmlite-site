# Pieces every page shares

This folder held the homepage of 2026-11. The homepage of 2026-12 is in
`src/components/front/`; what stays here is used by it, by the inner pages
(`src/components/page/`) and by the header and footer.

| Piece                                        | Use                                                                                                                                                                                          |
| -------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Band` (`band.tsx`)                          | `<Band id="..." tone="navy">...</Band>`: `<section class="hp-band hp-navy">` > `.hp-wrap` > the line down the page, then your children. `tone` is `"navy"` or `"light"`; the two take turns. |
| `SectionHead` (`band.tsx`)                   | `<SectionHead eyebrow="..." title={...} lede="..." side={...} />`: label on the line, headline, optional sentence and optional button or switch on the right.                                |
| `useSpineProgress` (`use-spine-progress.ts`) | Fills the line as far as the reader is (`--hp-p`, 0 to 1), with one scroll listener for all bands.                                                                                           |
| `HashLink` (`hash-link.tsx`)                 | A link to a section of the same page: smooth scroll, a jump under reduced motion.                                                                                                            |
| `nb` (`nb.tsx`)                              | Keeps words such as "Holt-Winters" on one line.                                                                                                                                              |
| `FaqBand`, `HOME_FAQ` (`faq*.ts*`)           | The homepage's questions. The answers stand once, for the page and for search engines.                                                                                                       |
| `SystemStepper` (`system*.ts*`)              | The three steps on `/system`.                                                                                                                                                                |
| `six-figures.tsx`                            | The six small drawings on `/inside-nash`.                                                                                                                                                    |

## Styles

`src/styles/home.css` loads on every page, because the header and footer need
it. Classes are `hp-*`, custom properties `--hp-*`. Use no Tailwind utility
inside a band: the rules here are unlayered and win over every Tailwind layer.

Tailwind's preflight is loaded before it. What differs from a browser's own
defaults: headings have no size or weight unless a rule gives one, lists have no
marks and no padding, buttons have no border and no background, borders are
`0 solid` in the site's border colour (always write the colour with the width),
and `svg` is set back to `inline` inside the three roots.

`position: sticky` needs every ancestor to be free of `overflow: hidden`. The
wrapper uses `overflow-x: clip`, which is safe.

## Header and footer

`src/components/site-header.tsx` and `site-footer.tsx`. The header is
`position: fixed`; a page's first band leaves room for it (`--hp-header-h`). The
closing block ("Run finance as one system.") is part of the footer; `/try` and
`/sign-in` leave it out.
