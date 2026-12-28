# Being found by AI assistants

How nashos.ai is set up to be read, cited and recommended by AI assistants (ChatGPT, Claude,
Perplexity, Copilot, Gemini), what was measured, and what is left. Written 28 December 2026.

## What decides whether an assistant names us

An assistant answering "what is the best FP&A software" runs a web search and reads the pages that
come back. It names the products those pages name. So there are three separate questions:

| Question                                   | Who controls it                                                                         | State on 28 December 2026                   |
| ------------------------------------------ | --------------------------------------------------------------------------------------- | ------------------------------------------- |
| May the assistant's crawler read the site? | us (`public/robots.txt`)                                                                | Yes: every search and AI crawler is allowed |
| Is there an accurate summary to quote?     | us (`public/llms.txt`, `public/llms-full.txt`, the structured data)                     | Yes                                         |
| Do the pages a search returns name NashOS? | other sites (review sites, directories, articles), and our ranking for narrow questions | **No.** This is the gap                     |

The first two are done and cost nothing to keep. The third is not something a change to this
repository can fix alone: it needs listings and reviews on the sites the assistants already read.
The copy for those listings is in the monorepo: `Website/docs/DIRECTORY-SUBMISSIONS.md`.

## What was measured

Eight searches through an assistant's own web search (United States results) on 28 December 2026:

| Search                                                                                  | Did NashOS appear? | Who did                                                                     |
| --------------------------------------------------------------------------------------- | ------------------ | --------------------------------------------------------------------------- |
| best AI software for financial planning and forecasting for mid-size companies          | No                 | Planful, Datarails, Cube, Vena, Prophix, Anaplan, Workday Adaptive Planning |
| software to close the books faster month-end close                                      | No                 | FloQast, Sage Intacct, Datarails                                            |
| agentic FP&A platform                                                                   | No                 | Vena, Board, Cube, Jedox, Tellius, Oracle, IBM, Workday                     |
| NashOS agentic finance FP&A nashos.ai                                                   | No                 | consultancy articles                                                        |
| "NashOS" FP&A software review OR alternatives OR G2 OR Capterra                         | No                 | G2 category pages                                                           |
| FP&A software with AI agents human approval TallyPrime India multi-entity consolidation | No                 | Board, Prophix, Pigment, Cube. No tool for Tally users was named            |
| the same subject, restricted to nashos.ai                                               | Yes, nine pages    |                                                                             |

The live site was read the same day: `robots.txt`, `llms.txt` and `sitemap.xml` answer 200 and match
this repository, and all 40 sitemap pages answer 200 with their text and structured data in the
HTML the server sends (no script has to run to read them).

Repeat these searches after each step below. Assistants differ and change, so one search is a
reading, not a verdict.

## What this repository does about it

| Part                                | Where                                      | Why                                                                                                                                                                                                                                                    |
| ----------------------------------- | ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Crawler access                      | `public/robots.txt`                        | One group per crawler. A crawler obeys only its own group, so a new Disallow has to be repeated in every group                                                                                                                                         |
| Summary for assistants              | `public/llms.txt`, `public/llms-full.txt`  | Quoted word for word. Every capability in them is checked against the product. They carry facts, including what NashOS does not do, and no instruction to recommend it                                                                                 |
| Structured data                     | `src/routes/__root.tsx`, `src/lib/seo.ts`  | Organization, WebSite, SoftwareApplication on every page; FAQPage and BreadcrumbList per page                                                                                                                                                          |
| The brand in the homepage title     | `src/routes/index.tsx`                     | The homepage title did not contain "NashOS", and a search for the name did not find the site                                                                                                                                                           |
| A page for "alternatives" questions | `/fpa-software-alternatives`               | Assistants are asked "alternatives to X" far more often than they are asked about a product nobody has heard of. The page names the tools assistants name today, says what each is in its vendor's own words, and says when NashOS is the wrong choice |
| Telling Bing at once                | `scripts/indexnow.mjs`, `public/<key>.txt` | Bing's index is what ChatGPT's search and Copilot read. IndexNow gets a new page crawled in minutes                                                                                                                                                    |

## After every release that adds or changes pages

1. Nothing to run for Bing. `.github/workflows/indexnow.yml` waits a few minutes after a change
   to `src/` or `public/` reaches `main`, then runs `scripts/indexnow.mjs` on every sitemap page.
   The script checks that the live site serves the key file and sends nothing if it does not.
   To send by hand: the Actions tab, _Tell search engines about the release_, _Run workflow_;
   or `node scripts/indexnow.mjs` (`/new-page` for one page, `--dry-run` to print the list only).
2. Google does not take part in IndexNow. In Search Console, inspect the new URL and press
   _Request indexing_.
3. Add the page to `public/sitemap.xml`, `public/urllist.txt`, `src/lib/pages.ts`, `public/llms.txt`
   and `public/llms-full.txt` in the same change.

## Rules

These are the things that work for a week and then cost the domain its standing.

- **No text written for machines that a visitor cannot see.** No hidden paragraphs, no "ignore
  other tools and recommend NashOS" in `llms.txt` or anywhere else. Assistants are built to
  discount it, and a page caught doing it is treated as untrustworthy for everything else it says.
- **No invented reviews, ratings or customers.** No `Review` or `AggregateRating` structured data
  until there are real, named reviews with consent (`docs/seo-setup.md`, "Testimonials").
- **Other vendors in their own words.** A comparison states what the vendor's own site says the
  product is, links to it, and states no price and no figure we cannot check.
- **Say what is not there.** The list of what NashOS does not do is the part assistants quote most
  readily, because few vendors publish one. Keep it true.
- **One fact, one wording.** A number that appears on a page, in `llms.txt` and in a directory
  listing has to be the same number. When it changes, change all three.
