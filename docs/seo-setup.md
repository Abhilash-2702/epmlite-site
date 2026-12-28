# SEO, analytics & lead delivery

Operational state of the search, analytics and lead-capture layer for nashos.ai.

**Last verified: 1 August 2026.** Everything below was checked against the live site or the
relevant dashboard on that date — not inferred from the code.

| Area | State |
|---|---|
| Search Console | ✅ Verified, sitemap submitted, indexing requested |
| Google Analytics 4 | ✅ Live, receiving data |
| Lead delivery | ✅ Live from the verified domain |
| Address / phone (NAP) | ❌ Not supplied |
| Legal pages | ❌ Draft, held out of search |
| Testimonials | ❌ Not built (deliberately) |

---

## Environment variables

Set in **Vercel → epmlite-site → Settings → Environment Variables**. `VITE_*` values are inlined
at build time, so **a change to them requires a redeploy** — updating the variable alone does
nothing to the running site.

| Variable | Purpose | State |
|---|---|---|
| `VITE_GA4_ID` | GA4 measurement ID | ✅ `G-T4X0ZET299` |
| `RESEND_API_KEY` | Sending lead emails | ✅ set (Sensitive) |
| `LEAD_FROM_EMAIL` | `From:` on lead emails | ✅ `NashOS <sales@nashos.ai>` (was `hello@` — a mailbox that never existed; changed 6 Aug 2026) |
| `LEAD_TO_EMAIL` | Where leads land | ✅ `admin@nashos.ai` |
| `VITE_TURNSTILE_SITE_KEY` | Cloudflare Turnstile site key (public, build-time) | ❌ **Not set — bot check off.** See [Abuse controls](#abuse-controls-added-december-2026) |
| `TURNSTILE_SECRET_KEY` | Cloudflare Turnstile secret, read by `api/lead.ts` | ❌ **Not set.** Mark Sensitive |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | Shared store for the lead form's rate limit and duplicate check (`KV_REST_API_URL` / `KV_REST_API_TOKEN` are read too) | ❌ **Not set — both run on per-instance memory.** |
| `VITE_GSC_TOKEN` | Search Console meta tag | **Unused.** Verification happened via the GA4 tag instead. Kept in code as a fallback. |

> **The `From:` address must be a real mailbox.** Resend only verifies the
> *domain*, so it will happily send as any `@nashos.ai` address — including one
> that was never created. `hello@nashos.ai` was configured here and does not
> exist in Google Workspace, so anything sent to it bounced. Replies to leads
> were unaffected (the endpoint sets `reply_to` to the prospect), but the
> sender identity was a dead address.
>
> Aliases that DO exist (alternate addresses on the admin user, all delivering
> to one inbox): `admin`, `murali`, `sooryah`, `support`, `security`, `sales`,
> `billing` — all `@nashos.ai`.

Two stale variables, `NEXT_PUBLIC_GA_ID` and `NEXT_PUBLIC_CLARITY_ID`, survive from the Next.js
era. Vite only exposes `VITE_*`, so they are dead config and can be deleted.

---

## 1. Google Search Console — done

Property: **`https://nashos.ai/`** (URL-prefix).

Ownership was **auto-verified via the Google Analytics tag** — no DNS record and no meta tag were
needed, because GA4 was installed first under the same Google account.

> ⚠️ Verification therefore **depends on the GA4 tag staying on the site**. If GA4 is ever removed,
> add a second method under *Settings → Ownership verification* first, or the property lapses.

The tag also has to stand there **unchanged**. Google's rule: "Use the Google Analytics code exactly as
provided; do not modify it. If you modify it, verification will fail", and it must be in the homepage's
`<head>`. That is why `analytics()` in `src/routes/__root.tsx` treats the homepage differently from every
other page (December 2026): the homepage carries Google's snippet as it is, the other pages load Google's
file (181 KB) one second after the page.

**To make the homepage as light as the other pages**, and ownership independent of analytics, use the
`VITE_GSC_TOKEN` that is in the code already:

1. Search Console → *Settings → Ownership verification → HTML tag*: copy the `content="…"` value.
2. Vercel → Environment Variables: add it as `VITE_GSC_TOKEN`, then redeploy.
3. Back in Search Console, press **Verify** on the HTML tag method, on the same day. From step 2 on, the
   homepage loads the analytics tag later too, and the old method no longer holds.

Done on 1 Aug 2026:
- `sitemap.xml` submitted and accepted (30 URLs)
- Indexing requested for `/system`, `/inside-nash`, `/for-leaders` — all three reported
  *"Discovered — currently not indexed"*, which is the normal pre-indexing state

An earlier Domain-property attempt (DNS verification via GoDaddy) was abandoned and deleted. If
subdomain-wide coverage is ever wanted — e.g. to include `app.nashos.ai` — add a Domain property
and verify it with the TXT record Google supplies.

**Reports take a day or two to populate.** *Performance* and *Indexing → Pages* both show
"Processing data" until then.

## 2. Google Analytics 4 — done

Property **`nashos.ai`** under account **NashOS**, measurement ID **`G-T4X0ZET299`**,
stream *"NashOS marketing site"*. Verified live: the tag renders in production HTML and Realtime
registered a session.

Configuration chosen at setup, all editable in Admin:

- Reporting time zone **India (GMT+5:30)**; currency **USD** (matches how the site prices)
- Industry **Finance**; business size 1–10
- Objectives: *Generate leads* + *Understand web traffic*
- Data sharing: **"Google products & services" and "Recommendations for your business" turned OFF**
  — they exist for Google's benefit. *Technical support* and *Modeling contributions* left on
  because they affect features you use.
- Google marketing emails declined
- ToS accepted for region **India**, plus the **GDPR Data Processing Terms** — relevant if any EU
  visitor reaches the site

Realtime works immediately; all other reports need ~24–48 hours.

**Moving from page to page inside the site is counted once.** The set-up line `gtag('config', …)` runs again
on every in-site click, but the stream is set to ignore repeated set-up calls and to count page changes from
the browser's history (*Enhanced measurement → Page views*). Both can be read in the public tag file
(`vtp_ignoreDupeGtagConfigCalls` and `vtp_historyEvents`, checked 23 December 2026). Switching either off
in Admin would lose or double those page views.

**Trying out a build on your own computer**: build with a made-up ID (`VITE_GA4_ID=G-LOCALTEST00`). A build
with the real one reports your test visits to the live property, with the host name `localhost`.

## 3. Lead delivery (Resend)

`api/lead.ts` posts submissions from `/try` and `/sign-in` to Resend.

**The rule this endpoint exists to enforce: it never returns `ok: true` unless the mail was
actually delivered.** Before it existed, both forms called `e.preventDefault()` and nothing else —
every lead was discarded, and `/sign-in` showed a success message anyway.

Failure modes are deliberately visible:

| Condition | Response | Visitor sees |
|---|---|---|
| `RESEND_API_KEY` / `LEAD_FROM_EMAIL` unset | `503` | "Please email admin@nashos.ai" |
| Resend rejects the send | `502` | same |
| Delivered | `200` | confirmation panel |
| Form name not `try` / `sign-in`, invalid email, non-text or over-length field | `400` | the specific reason |
| Turnstile token missing or rejected (only once `TURNSTILE_SECRET_KEY` is set) | `403` | "Press the button again, or email admin@nashos.ai" |
| Turnstile unreachable or its secret is wrong | `503` | "Please email admin@nashos.ai" |
| Same submission still being sent | `409` | "That is already being sent" |
| Too many submissions from one IP address | `429` | "Please try again later, or email admin@nashos.ai" |
| Identical submission already delivered in the last 24 hours | `200` + `duplicate: true` | confirmation panel, no second email |
| Honeypot field filled | `200` | confirmation panel, nothing sent |

Two more messages come from the page itself, before anything is sent, and only once Turnstile is on
(`src/lib/turnstile.ts`): "One step is missing: confirm in the box above that you are human …" while
Cloudflare's box waits for the visitor, and "We couldn't run our spam check in your browser …" when
the check failed or was blocked. Both name admin@nashos.ai, so nobody is left without a way to write.

The exact Resend rejection is written to `console.error`, so Vercel's runtime logs give the real
reason rather than a generic failure.

### Abuse controls (added December 2026)

Added after scripted test submissions reached the inbox on 13 and 16 December 2026. All of it lives
in `api/lead.ts`; `npm test` exercises each control without touching the network.

- **Rate limit.** Per IP address: 5 submissions in 10 minutes and 20 in 24 hours (`RATE_LIMITS`).
  Invalid submissions count too.
- **Duplicates.** A submission identical to one delivered in the last 24 hours is acknowledged but
  not emailed again.
- **Form names.** Only `try` and `sign-in` are accepted. The email subject is now
  `NashOS lead — <form label> [<reference>]`, built entirely on the server. The company name no
  longer appears in the subject; it is still in the body.
- **Validation.** Strict email syntax; caps of 100 (name), 254 (email), 120 (company),
  40 (entities) and 2,000 (message) characters. The inputs carry the same `maxLength`.
- **Tracing.** Every log line and every alert email carries a reference, the sender's IP address
  and user agent. Search Vercel → Logs for `[lead]` or for the reference in an email's subject.
- **Turnstile.** Off until its two keys are set (below).

#### ⚠️ Two things to set up before these are at full strength

**1. Cloudflare Turnstile (the bot check is OFF until this is done).**

1. Cloudflare dashboard → **Turnstile** → **Add widget**. A free Cloudflare account is enough; the
   domain does not need to use Cloudflare DNS.
2. Hostnames: `nashos.ai` (add `www.nashos.ai` and any preview hostname you want to test on).
   Widget mode: **Managed** (or Invisible).
3. In Vercel, add `VITE_TURNSTILE_SITE_KEY` (the site key) and `TURNSTILE_SECRET_KEY` (the secret
   key, Sensitive), **both in the same change**, then redeploy.

The check normally runs unseen. Only when Cloudflare is not sure does a box appear above the button,
and the form then asks the visitor to confirm there first.

Set both or neither. The secret alone rejects every submission (the page sends no token); the site
key alone runs the check in the browser but nothing verifies it. To rehearse on a preview deployment first, use
Cloudflare's test keys: site key `1x00000000000000000000AA` with secret
`1x0000000000000000000000000000000AA` always passes; secret `2x0000000000000000000000000000000AA`
always fails. To see the box, use site key `3x00000000000000000000FF`, which always asks.

Turnstile sends the visitor's IP address and browser signals to Cloudflare. `/privacy` says so.

**2. A shared store for the rate limit and duplicate check.**

Without one, both counters live in the memory of a single function instance. Vercel starts and
discards instances freely, so a patient script can get past them. To make them hold: Vercel →
Storage (Marketplace) → **Upstash for Redis** → connect to this project (the free tier is ample).
That sets `KV_REST_API_URL` and `KV_REST_API_TOKEN`, which the endpoint reads; redeploy afterwards.
If Redis is ever unreachable the endpoint logs it and falls back to memory rather than refusing
leads.

### Current state — verified ✅

`nashos.ai` is **Verified** in Resend (region **Tokyo, ap-northeast-1**, domain id
`1ab1510f-4d36-43e5-9b11-504ff590c3f7`). Verification took roughly 30 minutes after the DNS
records went in — AWS SES polls on its own schedule and there is no way to hurry it.

```
LEAD_FROM_EMAIL = NashOS <sales@nashos.ai>
LEAD_TO_EMAIL   = admin@nashos.ai
```

Confirmed on 1 Aug by posting to the live endpoint and receiving `{"ok":true}` — which, given the
never-fake-success rule above, means the mail was genuinely accepted for delivery.

While the domain was still pending, the site ran on Resend's shared sender
(`onboarding@resend.dev` → `mabhi2702@gmail.com`), because an unverified domain may only send to
the account owner's own address. That stopgap is no longer in use, but it is the fallback if the
domain ever loses verification.

### DNS records

Added in GoDaddy, verified live via `dns.google`:

| Type | Name | Value | Priority |
|---|---|---|---|
| `TXT` | `resend._domainkey` | `p=MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQDcqBYFcf0q5W8eXrP5N46PbRVSXX6X4nTmTKjOF27qnZWdyT54eua6P/0/HSnJL8tXIV25ZD8yuTAYM2zqJdplhX9wwjELNljIjyHC8XMAL+Yff8D8FSsnrXrtgYpUMxBU4JmUddj4t79uZ+PVCBb6AXh6ipjwXv9yZWQBaVYX1wIDAQAB` | — |
| `MX` | `send` | `feedback-smtp.ap-northeast-1.amazonses.com` | `10` |
| `TXT` | `send` | `v=spf1 include:amazonses.com ~all` | — |

> ### ⛔ Never add Resend's fourth record
>
> Resend also lists `MX @ → inbound-smtp.ap-northeast-1.amazonaws.com`. That is for **receiving**
> mail and is not needed to send.
>
> **nashos.ai runs Google Workspace** (`MX @ → alt2.aspmx.l.google.com`). Adding Resend's root MX
> would redirect all mail for the domain to Amazon and break `admin@nashos.ai` — the address on the
> website, in Search Console, and on every legal page.

Two GoDaddy gotchas, both of which cost time on 1 Aug:

- **GoDaddy appends the domain automatically.** Enter `send`, not `send.nashos.ai`, or you create
  `send.nashos.ai.nashos.ai` and verification silently never passes.
- Resend's UI shows the DKIM key with a `[…]` in the middle. That is display truncation, not part
  of the value. Use the copy button, or the full string above.

---

## Verifying a deploy

```bash
curl -s https://nashos.ai/system | grep -oE '<title>[^<]*|rel="canonical" href="[^"]*|"@type":"[^"]*'
```

```bash
curl -s -X POST https://nashos.ai/api/lead -H "Content-Type: application/json" \
  -d '{"source":"try","name":"test","email":"you@example.com","message":"delivery check"}'
```

`{"ok":true}` means an email was genuinely sent. Anything else is a real failure — read the reason
in Vercel → Logs.

Once Turnstile is switched on this `curl` returns `403`, which is the point: it carries no token.
Verify delivery through the form on `/try` instead. Repeating the same `curl` inside 24 hours
returns `{"ok":true,"duplicate":true}` and sends nothing, so change the message to send again.

Structured data:
- <https://search.google.com/test/rich-results> — FAQPage and BreadcrumbList
- <https://validator.schema.org> — Organization / WebSite / SoftwareApplication

Rules that keep the layer coherent:

- Every indexable route appears **exactly once** in `public/sitemap.xml`
- A route with `noindex: true` must **not** appear in the sitemap
- `seo({ path })` must match the real URL, or the canonical points somewhere wrong — worse than
  having none
- Anything passed to `seo({ faq })` must also be rendered on the page. Schema that describes
  invisible content breaches Google's structured-data policy.

---

## Still outstanding

Each needs information only the business can supply.

1. **Phone number.** The address is in `src/lib/org.ts`. The number has three prepared slots: the
   `<address>` block of the footer, `PHONE_DISPLAY`/`PHONE_E164` in the header, and `ORG_JSON_LD` in
   `src/routes/__root.tsx`. All must match each other and the Google Business Profile exactly.
   Nothing renders until they are set. Header and footer exist twice: `src/components/` has those of
   the homepage, `src/components/base/` those of every other page. Change both.
2. **Legal copy.** `/privacy` and `/terms` render a visible draft notice and are `noindex`. When
   counsel signs off: delete `<DraftNotice>`, remove `noindex: true` from each route's `seo()`
   call, and add the two URLs to `public/sitemap.xml`. `/security` and `/security/subprocessors`
   are indexed (2026-10-24): they state only controls live on app.nashos.ai and vendors that
   receive customer data today, so update them the day either changes. Security reports go to
   `security@nashos.ai`, matching `public/.well-known/security.txt` (renew its `Expires` before
   2027-10-16) and the app's and wizard's own copies.
3. **Testimonials.** Not built. Needs real named quotes with written consent. Do not add
   `Review` or `AggregateRating` schema without them — fabricated review markup is both dishonest
   and a search penalty.
4. **`package-lock.json`** is untracked and not gitignored. `main` has never carried a lockfile,
   and `vercel.json` installs with `npm install --legacy-peer-deps`, so committing it would change
   production dependency resolution. Decide deliberately: commit it, or add it to `.gitignore`.
