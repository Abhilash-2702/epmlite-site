// Lead capture endpoint for the /try and /sign-in forms.
//
// Before this existed, both forms had `onSubmit={(e) => e.preventDefault()}`
// and nothing else — no fetch, no action, no input names. Every submission was
// silently discarded, and /sign-in showed the user a success message anyway.
//
// The rule this file exists to enforce: NEVER return a success status unless
// the lead was actually delivered. A visible error the user can act on (write
// to admin@nashos.ai) beats a green tick that lost their details.
//
// Abuse controls, in the order a request meets them (added after scripted test
// submissions on 13 and 16 Dec 2026):
//   1. Honeypot field            — silently dropped
//   2. Per-visitor rate limit    — 429
//   3. Form-name allowlist, strict email check, field length caps — 400
//   4. Cloudflare Turnstile      — 403 (only enforced once its secret is set)
//   5. Duplicate suppression     — 200 without a second email
//
// Env vars (Vercel → Project → Settings → Environment Variables):
//   RESEND_API_KEY            required — https://resend.com/api-keys
//   LEAD_FROM_EMAIL           required — a sender on a domain verified in Resend
//   LEAD_TO_EMAIL             optional — defaults to admin@nashos.ai
//   TURNSTILE_SECRET_KEY      optional — turns the bot check on. Pair it with
//                             VITE_TURNSTILE_SITE_KEY (build-time, public).
//   UPSTASH_REDIS_REST_URL    optional — a shared store for the rate limit and
//   UPSTASH_REDIS_REST_TOKEN  duplicate check. KV_REST_API_URL / KV_REST_API_TOKEN
//                             (the names Vercel's Upstash integration sets) are
//                             read too. Without one, both fall back to
//                             per-instance memory, which a serverless platform
//                             resets often and does not share between instances.
//
// The /api/ prefix is excluded from the SSR rewrite in vercel.json, so this
// deploys as its own function rather than being swallowed by the app handler.
//
// Kept as a single file with no imports beyond node:crypto: every file under
// api/ becomes its own Vercel function, so helpers cannot live beside it.

import { createHash, randomBytes } from "node:crypto";

// The forms that exist on the site. Anything else is rejected, so the form name
// in the alert email's subject and heading is always one of these labels and
// never text the sender chose. Keep in step with LeadSource in src/lib/lead.ts.
const SOURCE_LABELS = {
  try: "pilot request (/try)",
  "sign-in": "access request (/sign-in)",
} as const;

type LeadSource = keyof typeof SOURCE_LABELS;

// Keep in step with LEAD_LIMITS in src/lib/lead.ts, which sets the inputs'
// maxLength so a real visitor never reaches these.
const FIELD_LIMITS = {
  name: 100,
  email: 254,
  company: 120,
  entities: 40,
  message: 2000,
} as const;

type LeadField = keyof typeof FIELD_LIMITS;

const FIELD_ORDER: LeadField[] = ["name", "email", "company", "entities", "message"];

const FIELD_LABELS: Record<LeadField, string> = {
  name: "Name",
  email: "Email",
  company: "Company",
  entities: "Entities",
  message: "Message",
};

// Per visitor (IP address), counted before validation so malformed scripted
// posts use up the allowance too.
const RATE_LIMITS = [
  { name: "10m", windowSec: 10 * 60, max: 5 },
  { name: "24h", windowSec: 24 * 60 * 60, max: 20 },
] as const;

// An identical submission (same form, same field values) inside this window is
// acknowledged without sending a second email.
const DUPLICATE_WINDOW_SEC = 24 * 60 * 60;
// How long a submission may sit "in flight" before a retry is allowed again.
const PENDING_WINDOW_SEC = 60;

const TURNSTILE_VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const MAX_TURNSTILE_TOKEN_LENGTH = 2048;
const MAX_USER_AGENT_LENGTH = 300;

const CONTACT_FALLBACK = "Please email admin@nashos.ai.";

// Minimal structural types for the Vercel Node request/response. Declared here
// rather than pulling in @vercel/node, which isn't a dependency of this project.
type LeadRequest = {
  method?: string;
  body?: unknown;
  headers?: Record<string, string | string[] | undefined>;
};

type LeadResponse = {
  status: (code: number) => LeadResponse;
  json: (body: unknown) => void;
  setHeader: (name: string, value: string) => void;
};

/** Collapse newlines and cap length so untrusted input can't shape a mail header. */
function headerSafe(value: string): string {
  return value
    .replace(/[\r\n]+/g, " ")
    .trim()
    .slice(0, 120);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// ---------------------------------------------------------------------------
// Validation
// ---------------------------------------------------------------------------

// Local part: letters, digits and the punctuation real mailboxes use; no
// leading, trailing or doubled dots. Domain: dot-separated labels that neither
// start nor end with a hyphen, ending in an alphabetic TLD. Deliberately
// narrower than RFC 5322 (no quoted local parts, no IP literals, no non-ASCII):
// this address becomes the alert email's reply_to.
const EMAIL_LOCAL = /^[A-Za-z0-9_'+-]+(\.[A-Za-z0-9_'+-]+)*$/;
const EMAIL_DOMAIN_LABEL = /^[A-Za-z0-9]([A-Za-z0-9-]{0,61}[A-Za-z0-9])?$/;
const EMAIL_TLD = /^[A-Za-z]{2,63}$/;

export function isStrictEmail(value: string): boolean {
  if (value.length > FIELD_LIMITS.email) return false;
  const at = value.lastIndexOf("@");
  if (at < 1 || value.indexOf("@") !== at) return false;
  const local = value.slice(0, at);
  const domain = value.slice(at + 1);
  if (local.length > 64 || !EMAIL_LOCAL.test(local)) return false;
  const labels = domain.split(".");
  if (labels.length < 2 || !labels.every((label) => EMAIL_DOMAIN_LABEL.test(label))) return false;
  return EMAIL_TLD.test(labels[labels.length - 1]);
}

/* eslint-disable no-control-regex -- stripping control characters is the point */
const CONTROL = /[\u0000-\u001f\u007f]+/g;
/** As CONTROL, but leaves tab, line feed and carriage return in place. */
const CONTROL_EXCEPT_BREAKS = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g;
/* eslint-enable no-control-regex */

type CleanLead = { source: LeadSource } & Record<LeadField, string>;

type Validation = { ok: true; lead: CleanLead } | { ok: false; error: string };

function validate(body: Record<string, unknown>): Validation {
  const source = body.source;
  if (typeof source !== "string" || !Object.hasOwn(SOURCE_LABELS, source)) {
    return { ok: false, error: "Unknown form." };
  }

  const lead = { source: source as LeadSource } as CleanLead;
  for (const field of FIELD_ORDER) {
    const raw = body[field];
    if (raw === undefined || raw === null) {
      lead[field] = "";
      continue;
    }
    if (typeof raw !== "string") {
      return { ok: false, error: `${FIELD_LABELS[field]} must be text.` };
    }
    // Control characters never belong in these fields; the message keeps its
    // line breaks and tabs, everything else is single-line.
    const cleaned =
      field === "message" ? raw.replace(CONTROL_EXCEPT_BREAKS, "") : raw.replace(CONTROL, " ");
    const value = cleaned.trim();
    if (value.length > FIELD_LIMITS[field]) {
      return {
        ok: false,
        error: `${FIELD_LABELS[field]} is too long (limit ${FIELD_LIMITS[field]} characters).`,
      };
    }
    lead[field] = value;
  }

  if (!isStrictEmail(lead.email)) {
    return { ok: false, error: "A valid work email is required." };
  }
  return { ok: true, lead };
}

// ---------------------------------------------------------------------------
// Counter / key store: Upstash Redis over REST when configured, else memory
// ---------------------------------------------------------------------------

type MemoryEntry = { value: string; count: number; expiresAt: number };

const memory = new Map<string, MemoryEntry>();
const MEMORY_MAX_KEYS = 5000;

function memoryGet(key: string): MemoryEntry | undefined {
  const entry = memory.get(key);
  if (entry && entry.expiresAt <= Date.now()) {
    memory.delete(key);
    return undefined;
  }
  return entry;
}

function memorySet(key: string, entry: MemoryEntry) {
  if (memory.size >= MEMORY_MAX_KEYS) {
    const now = Date.now();
    for (const [k, e] of memory) if (e.expiresAt <= now) memory.delete(k);
    // Still full of live keys: drop the oldest insertions.
    for (const k of memory.keys()) {
      if (memory.size < MEMORY_MAX_KEYS) break;
      memory.delete(k);
    }
  }
  memory.set(key, entry);
}

/** Test hook: clears the in-memory fallback store. */
export function resetMemoryStoreForTests() {
  memory.clear();
  warned.clear();
}

const warned = new Set<string>();
function warnOnce(id: string, message: string) {
  if (warned.has(id)) return;
  warned.add(id);
  console.warn(message);
}

function redisConfig(): { url: string; token: string } | null {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  if (!url || !token) return null;
  return { url: url.replace(/\/+$/, ""), token };
}

/** Runs Redis commands in one round trip. Returns null if Redis is not set up or fails. */
async function redis(commands: (string | number)[][]): Promise<unknown[] | null> {
  const config = redisConfig();
  if (!config) {
    warnOnce(
      "no-redis",
      "[lead] No UPSTASH_REDIS_REST_URL/TOKEN set: the rate limit and duplicate check are " +
        "per-instance memory only and reset whenever the function cold-starts.",
    );
    return null;
  }
  try {
    const res = await fetch(`${config.url}/pipeline`, {
      method: "POST",
      headers: { Authorization: `Bearer ${config.token}`, "Content-Type": "application/json" },
      body: JSON.stringify(commands),
      signal: AbortSignal.timeout(2500),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const out = (await res.json()) as { result?: unknown; error?: string }[];
    if (!Array.isArray(out) || out.length !== commands.length || out.some((r) => r.error)) {
      throw new Error("unexpected pipeline reply");
    }
    return out.map((r) => r.result);
  } catch (err) {
    // A store outage must not take the form down: fall back to memory.
    console.error("[lead] Redis unavailable, using in-memory fallback:", err);
    return null;
  }
}

/** Counts one hit against a fixed window and returns the running total. */
async function countHit(key: string, windowSec: number): Promise<number> {
  const out = await redis([
    ["INCR", key],
    ["EXPIRE", key, windowSec, "NX"],
  ]);
  if (out && typeof out[0] === "number") return out[0];

  const entry = memoryGet(key);
  if (entry) {
    entry.count += 1;
    return entry.count;
  }
  memorySet(key, { value: "", count: 1, expiresAt: Date.now() + windowSec * 1000 });
  return 1;
}

/**
 * Claims a duplicate-check key. Returns null if this request now owns it, or
 * the state left by whoever holds it: "pending" (still sending) or "sent".
 */
async function claim(key: string): Promise<null | "pending" | "sent"> {
  const out = await redis([
    ["SET", key, "pending", "NX", "EX", PENDING_WINDOW_SEC],
    ["GET", key],
  ]);
  if (out) {
    if (out[0] === "OK") return null;
    return out[1] === "sent" ? "sent" : "pending";
  }
  const entry = memoryGet(key);
  if (entry) return entry.value === "sent" ? "sent" : "pending";
  memorySet(key, {
    value: "pending",
    count: 0,
    expiresAt: Date.now() + PENDING_WINDOW_SEC * 1000,
  });
  return null;
}

async function markSent(key: string) {
  const out = await redis([["SET", key, "sent", "EX", DUPLICATE_WINDOW_SEC]]);
  if (!out) {
    memorySet(key, {
      value: "sent",
      count: 0,
      expiresAt: Date.now() + DUPLICATE_WINDOW_SEC * 1000,
    });
  }
}

async function release(key: string) {
  await redis([["DEL", key]]);
  memory.delete(key);
}

function sha256(value: string): string {
  return createHash("sha256").update(value).digest("hex");
}

// ---------------------------------------------------------------------------
// Request metadata
// ---------------------------------------------------------------------------

function header(req: LeadRequest, name: string): string {
  const value = req.headers?.[name];
  return (Array.isArray(value) ? value[0] : value) || "";
}

/**
 * Vercel sets x-real-ip and overwrites x-forwarded-for at its edge, so on the
 * deployed site neither can be forged by the sender.
 */
function clientIp(req: LeadRequest): string {
  const ip = header(req, "x-real-ip") || header(req, "x-forwarded-for").split(",")[0];
  const cleaned = ip.trim();
  return /^[0-9A-Fa-f:.]{2,45}$/.test(cleaned) ? cleaned : "unknown";
}

function userAgent(req: LeadRequest): string {
  return header(req, "user-agent").replace(CONTROL, " ").trim().slice(0, MAX_USER_AGENT_LENGTH);
}

// ---------------------------------------------------------------------------
// Turnstile
// ---------------------------------------------------------------------------

type TurnstileOutcome = "skipped" | "passed" | "failed" | "unavailable";

async function verifyTurnstile(token: unknown, ip: string): Promise<TurnstileOutcome> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    warnOnce(
      "no-turnstile",
      "[lead] TURNSTILE_SECRET_KEY is not set: the Turnstile bot check is OFF.",
    );
    return "skipped";
  }
  if (typeof token !== "string" || !token || token.length > MAX_TURNSTILE_TOKEN_LENGTH) {
    return "failed";
  }
  try {
    const form = new URLSearchParams({ secret, response: token });
    if (ip !== "unknown") form.set("remoteip", ip);
    const res = await fetch(TURNSTILE_VERIFY_URL, {
      method: "POST",
      body: form,
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const result = (await res.json()) as { success?: boolean; "error-codes"?: string[] };
    if (result.success === true) return "passed";
    const codes = result["error-codes"] || [];
    // A wrong or missing secret is our misconfiguration, not a failed visitor.
    if (codes.some((c) => c.includes("input-secret") || c === "internal-error")) {
      console.error("[lead] Turnstile could not verify, check TURNSTILE_SECRET_KEY:", codes);
      return "unavailable";
    }
    return "failed";
  } catch (err) {
    console.error("[lead] Turnstile siteverify unreachable:", err);
    return "unavailable";
  }
}

// ---------------------------------------------------------------------------
// Handler
// ---------------------------------------------------------------------------

export default async function handler(req: LeadRequest, res: LeadResponse) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  let parsed: unknown;
  try {
    parsed = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
  } catch {
    return res.status(400).json({ ok: false, error: "Malformed request body" });
  }

  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    return res.status(400).json({ ok: false, error: "Missing request body" });
  }
  const body = parsed as Record<string, unknown>;

  // Traced on every log line and in the alert email, so a submission can be
  // tied back to the visitor that sent it. `ref` is generated here, never
  // taken from the request.
  const ref = randomBytes(4).toString("hex");
  const ip = clientIp(req);
  const trace = { ref, ip, userAgent: userAgent(req) };

  // Honeypot: the response must look like success so bots don't learn they were
  // caught, but log it — a browser autofill that populates the trap field would
  // otherwise lose a real lead with no record, which is the exact failure this
  // endpoint exists to prevent. The field is named to miss autofill heuristics
  // (never "website"/"url"/"company-url", which password managers do fill).
  if (body.nash_hp) {
    console.warn("[lead] Honeypot triggered — submission dropped.", {
      ...trace,
      source: String(body.source).slice(0, 40),
      email: String(body.email).slice(0, FIELD_LIMITS.email),
    });
    return res.status(200).json({ ok: true });
  }

  // Rate limit per visitor. The address is hashed so the store holds no raw IPs.
  const visitor = sha256(ip).slice(0, 32);
  for (const limit of RATE_LIMITS) {
    const hits = await countHit(`lead:rl:${limit.name}:${visitor}`, limit.windowSec);
    if (hits > limit.max) {
      console.warn("[lead] Rate limit hit — submission rejected.", {
        ...trace,
        window: limit.name,
        hits,
      });
      res.setHeader("Retry-After", String(limit.windowSec));
      return res.status(429).json({
        ok: false,
        error: `Too many submissions from your network. Please try again later, or email admin@nashos.ai.`,
      });
    }
  }

  const validation = validate(body);
  if (!validation.ok) {
    console.warn("[lead] Invalid submission rejected.", { ...trace, reason: validation.error });
    return res.status(400).json({ ok: false, error: validation.error });
  }
  const lead = validation.lead;

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.LEAD_FROM_EMAIL;
  const to = process.env.LEAD_TO_EMAIL || "admin@nashos.ai";

  // Loud failure. If the mailer is not configured we must NOT tell the browser
  // everything is fine — that is exactly the bug this endpoint replaces.
  if (!apiKey || !from) {
    console.error(
      "[lead] Dropping submission: RESEND_API_KEY and/or LEAD_FROM_EMAIL are not set.",
      { ...trace, source: lead.source, email: lead.email },
    );
    return res.status(503).json({
      ok: false,
      error: `Our form isn't accepting submissions right now. ${CONTACT_FALLBACK}`,
    });
  }

  // Bot check. Fails closed: if Cloudflare can't be reached the visitor gets a
  // visible error with the email fallback rather than an unchecked submission.
  const turnstile = await verifyTurnstile(body.turnstileToken, ip);
  if (turnstile === "failed") {
    console.warn("[lead] Turnstile check failed — submission rejected.", {
      ...trace,
      source: lead.source,
    });
    return res.status(403).json({
      ok: false,
      error: `We couldn't confirm this came from a browser. Reload the page and try again, or email admin@nashos.ai.`,
    });
  }
  if (turnstile === "unavailable") {
    return res.status(503).json({
      ok: false,
      error: `We couldn't run our spam check just now. ${CONTACT_FALLBACK}`,
    });
  }

  // Duplicate check on the cleaned field values (email case-insensitively).
  const fingerprint = sha256(
    JSON.stringify([
      lead.source,
      lead.email.toLowerCase(),
      lead.name,
      lead.company,
      lead.entities,
      lead.message,
    ]),
  );
  const duplicateKey = `lead:dup:${fingerprint}`;
  const held = await claim(duplicateKey);
  if (held === "sent") {
    // Truthful success: this exact lead was already delivered.
    console.info("[lead] Duplicate submission ignored.", { ...trace, source: lead.source });
    return res.status(200).json({ ok: true, duplicate: true });
  }
  if (held === "pending") {
    // The first copy is still being sent and could yet fail, so don't claim success.
    console.info("[lead] Duplicate of an in-flight submission.", { ...trace, source: lead.source });
    res.setHeader("Retry-After", "5");
    return res.status(409).json({
      ok: false,
      error: "That is already being sent. Give it a few seconds before trying again.",
    });
  }

  const rows = FIELD_ORDER.filter((k) => lead[k])
    .map(
      (k) => `<tr><td><strong>${FIELD_LABELS[k]}</strong></td><td>${escapeHtml(lead[k])}</td></tr>`,
    )
    .join("");

  const traceRows = [
    ["Reference", ref],
    ["IP address", ip],
    ["User agent", trace.userAgent || "(none sent)"],
    ["Bot check", turnstile === "passed" ? "Turnstile passed" : "not configured"],
  ]
    .map(([label, value]) => `<tr><td>${label}</td><td>${escapeHtml(value)}</td></tr>`)
    .join("");

  const label = SOURCE_LABELS[lead.source];

  try {
    const resend = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: lead.email,
        // Built only from the allowlisted form label and the server-generated
        // reference: nothing the sender typed reaches this header. headerSafe
        // stays as a second line of defence.
        subject: headerSafe(`NashOS lead — ${label} [${ref}]`),
        html:
          `<h2>New lead: ${escapeHtml(label)}</h2><table>${rows}</table>` +
          `<h3>Submission details</h3><table>${traceRows}</table>`,
      }),
    });

    if (!resend.ok) {
      const detail = await resend.text();
      console.error("[lead] Resend rejected the send:", resend.status, detail, trace);
      await release(duplicateKey);
      return res.status(502).json({
        ok: false,
        error: `We couldn't send that just now. ${CONTACT_FALLBACK}`,
      });
    }
  } catch (err) {
    console.error("[lead] Network error contacting Resend:", err, trace);
    await release(duplicateKey);
    return res.status(502).json({
      ok: false,
      error: `We couldn't send that just now. ${CONTACT_FALLBACK}`,
    });
  }

  await markSent(duplicateKey);
  console.info("[lead] Delivered.", { ...trace, source: lead.source, turnstile });
  return res.status(200).json({ ok: true });
}
