// Tests for api/lead.ts. Run with `npm test` (Node's built-in runner, Node 22.18+).
// Lives outside api/ because every file there deploys as a Vercel function.
// Nothing here touches the network: fetch is replaced with a stub.

import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import handler, { isStrictEmail, resetMemoryStoreForTests } from "../api/lead.ts";

type Call = { url: string; body: string };
type Reply = { status: number; body: unknown; headers: Record<string, string> };

let calls: Call[] = [];
let turnstileSuccess = true;
let resendStatus = 200;

const realFetch = globalThis.fetch;
globalThis.fetch = (async (input: unknown, init?: { body?: unknown }) => {
  const url = String(input);
  calls.push({ url, body: String(init?.body ?? "") });
  if (url.includes("challenges.cloudflare.com")) {
    return new Response(JSON.stringify({ success: turnstileSuccess, "error-codes": [] }));
  }
  if (url.includes("api.resend.com")) {
    return new Response(JSON.stringify({ id: "test" }), { status: resendStatus });
  }
  throw new Error(`Unexpected fetch in test: ${url}`);
}) as typeof realFetch;

const sentEmails = () =>
  calls.filter((c) => c.url.includes("api.resend.com")).map((c) => JSON.parse(c.body));

async function post(
  body: unknown,
  { ip = "203.0.113.7", ua = "test-agent/1.0", method = "POST" } = {},
): Promise<Reply> {
  const reply: Reply = { status: 0, body: undefined, headers: {} };
  const res = {
    status(code: number) {
      reply.status = code;
      return res;
    },
    json(payload: unknown) {
      reply.body = payload;
    },
    setHeader(name: string, value: string) {
      reply.headers[name] = value;
    },
  };
  await handler({ method, body, headers: { "x-real-ip": ip, "user-agent": ua } }, res);
  return reply;
}

const valid = {
  source: "try",
  name: "Jane Doe",
  email: "jane@company.com",
  company: "Acme Inc.",
  entities: "3",
  message: "Cash forecast",
};

beforeEach(() => {
  calls = [];
  turnstileSuccess = true;
  resendStatus = 200;
  resetMemoryStoreForTests();
  process.env.RESEND_API_KEY = "re_test";
  process.env.LEAD_FROM_EMAIL = "NashOS <sales@nashos.ai>";
  delete process.env.LEAD_TO_EMAIL;
  delete process.env.TURNSTILE_SECRET_KEY;
  delete process.env.UPSTASH_REDIS_REST_URL;
  delete process.env.UPSTASH_REDIS_REST_TOKEN;
  delete process.env.KV_REST_API_URL;
  delete process.env.KV_REST_API_TOKEN;
});

test("a valid submission is delivered once", async () => {
  const reply = await post(valid);
  assert.equal(reply.status, 200);
  assert.deepEqual(reply.body, { ok: true });
  assert.equal(sentEmails().length, 1);
  assert.equal(sentEmails()[0].reply_to, "jane@company.com");
});

test("non-POST is refused", async () => {
  assert.equal((await post(valid, { method: "GET" })).status, 405);
});

test("subject carries only the form label and a server reference", async () => {
  await post({ ...valid, company: "INJECTED-COMPANY\r\nBcc: x@evil.test" });
  const [mail] = sentEmails();
  assert.match(mail.subject, /^NashOS lead — pilot request \(\/try\) \[[0-9a-f]{8}\]$/);
  assert.ok(!mail.subject.includes("INJECTED"));
});

test("unknown form names are rejected and never reach the email", async () => {
  for (const source of ["contact", "SCRIPT-TEST <b>x</b>", "", undefined, 7, "__proto__"]) {
    const reply = await post({ ...valid, source }, { ip: `198.51.100.${String(source).length}` });
    assert.equal(reply.status, 400, `source=${String(source)}`);
  }
  assert.equal(sentEmails().length, 0);
});

test("email addresses are validated strictly", () => {
  for (const good of ["jane@company.com", "j.d+tag@sub.example.co.uk", "o'brien@example.io"]) {
    assert.ok(isStrictEmail(good), good);
  }
  for (const bad of [
    "plain",
    "a@b",
    "a@b.c",
    "a@@b.com",
    "a b@c.com",
    ".a@b.com",
    "a.@b.com",
    "a..b@c.com",
    "a@-b.com",
    "a@b-.com",
    "a@b..com",
    "a@b.c0m",
    "a@[127.0.0.1]",
    '"a b"@c.com',
    "a@b.com\nBcc: x@y.com",
    "a<script>@b.com",
    "x, y@b.com",
    `${"a".repeat(65)}@b.com`,
    `a@${"b".repeat(64)}.com`,
    `a@${"b.".repeat(130)}com`,
  ]) {
    assert.ok(!isStrictEmail(bad), bad);
  }
});

test("invalid email and non-text fields return 400", async () => {
  assert.equal((await post({ ...valid, email: "not-an-email" })).status, 400);
  assert.equal((await post({ ...valid, email: ["a@b.com"] })).status, 400);
  assert.equal((await post({ ...valid, name: { x: 1 } })).status, 400);
  assert.equal(sentEmails().length, 0);
});

test("over-length fields are rejected, at-limit fields accepted", async () => {
  const limits = { name: 100, company: 120, entities: 40, message: 2000 };
  let n = 0;
  for (const [field, max] of Object.entries(limits)) {
    const ip = `192.0.2.${++n}`;
    assert.equal((await post({ ...valid, [field]: "x".repeat(max + 1) }, { ip })).status, 400);
    assert.equal((await post({ ...valid, [field]: "x".repeat(max) }, { ip })).status, 200);
  }
});

test("existing HTML escaping is kept, and applies to the trace rows", async () => {
  await post({ ...valid, message: `<img src=x onerror="alert(1)"> & more` }, { ua: "<b>ua</b>" });
  const html: string = sentEmails()[0].html;
  assert.ok(html.includes("&lt;img src=x onerror=&quot;alert(1)&quot;&gt; &amp; more"));
  assert.ok(html.includes("&lt;b&gt;ua&lt;/b&gt;"));
  assert.ok(!html.includes("<img") && !html.includes("<b>ua"));
  assert.ok(html.includes("203.0.113.7"));
});

test("an identical resubmission is acknowledged without a second email", async () => {
  await post(valid);
  const again = await post({ ...valid, email: "JANE@company.com", name: "  Jane Doe " });
  assert.equal(again.status, 200);
  assert.deepEqual(again.body, { ok: true, duplicate: true });
  assert.equal(sentEmails().length, 1);

  const different = await post({ ...valid, message: "Headcount plan" });
  assert.equal(different.status, 200);
  assert.equal(sentEmails().length, 2);
});

test("concurrent identical submissions send one email", async () => {
  const replies = await Promise.all([post(valid), post(valid), post(valid)]);
  assert.equal(sentEmails().length, 1);
  assert.deepEqual(replies.map((r) => r.status).sort(), [200, 409, 409]);
});

test("a failed send is not remembered as a duplicate", async () => {
  resendStatus = 500;
  assert.equal((await post(valid)).status, 502);
  resendStatus = 200;
  assert.deepEqual((await post(valid)).body, { ok: true });
  assert.equal(sentEmails().length, 2);
});

test("the sixth submission from one visitor inside ten minutes gets 429", async () => {
  for (let i = 0; i < 5; i++) {
    assert.equal((await post({ ...valid, message: `m${i}` })).status, 200);
  }
  const blocked = await post({ ...valid, message: "m5" });
  assert.equal(blocked.status, 429);
  assert.ok(blocked.headers["Retry-After"]);
  assert.equal(sentEmails().length, 5);

  // A different visitor is unaffected.
  assert.equal((await post({ ...valid, message: "other" }, { ip: "203.0.113.8" })).status, 200);
});

test("invalid submissions count against the rate limit too", async () => {
  for (let i = 0; i < 5; i++) await post({ ...valid, source: "junk" });
  assert.equal((await post(valid)).status, 429);
});

test("honeypot submissions look successful but send nothing", async () => {
  const reply = await post({ ...valid, nash_hp: "http://spam.test" });
  assert.deepEqual(reply.body, { ok: true });
  assert.equal(sentEmails().length, 0);
});

test("unset mailer config is a visible 503", async () => {
  delete process.env.RESEND_API_KEY;
  assert.equal((await post(valid)).status, 503);
});

test("Turnstile: enforced once the secret is set", async () => {
  process.env.TURNSTILE_SECRET_KEY = "secret";

  assert.equal((await post(valid)).status, 403, "missing token");
  assert.equal(calls.length, 0, "no siteverify call without a token");

  turnstileSuccess = false;
  assert.equal((await post({ ...valid, turnstileToken: "bad" })).status, 403, "rejected token");
  assert.equal(sentEmails().length, 0);

  turnstileSuccess = true;
  assert.equal((await post({ ...valid, turnstileToken: "good" })).status, 200);
  assert.equal(sentEmails().length, 1);
  const verify = calls.find((c) => c.url.includes("siteverify"))!;
  assert.ok(verify.body.includes("remoteip=203.0.113.7"));
});
