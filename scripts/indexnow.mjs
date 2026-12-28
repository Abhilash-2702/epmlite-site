#!/usr/bin/env node
// Tells Bing (and the other IndexNow search engines) which pages of nashos.ai are new or changed,
// so they are crawled within minutes instead of whenever the crawler next comes by. Bing's index
// is also what ChatGPT's search and Copilot read, which is why this is worth one command.
//
//   node scripts/indexnow.mjs                  every URL in public/sitemap.xml
//   node scripts/indexnow.mjs /pricing /try    only these pages
//   node scripts/indexnow.mjs --dry-run        print what would be sent, send nothing
//
// Run it AFTER the change is live: the search engine fetches the key file from the live site to
// check that the sender owns the domain. The key is public by design (public/<key>.txt).
// Google does not take part in IndexNow: use Search Console's URL inspection for Google.

import { readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HOST = "nashos.ai";
const ENDPOINT = "https://api.indexnow.org/indexnow";
const PUBLIC_DIR = join(dirname(fileURLToPath(import.meta.url)), "..", "public");

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const paths = args.filter((a) => a !== "--dry-run");

const keyFile = readdirSync(PUBLIC_DIR).find((f) => /^[0-9a-f]{32}\.txt$/.test(f));
if (!keyFile) {
  console.error("No IndexNow key file (32 hex characters + .txt) in public/.");
  process.exit(1);
}
const key = readFileSync(join(PUBLIC_DIR, keyFile), "utf8").trim();
if (`${key}.txt` !== keyFile) {
  console.error(`public/${keyFile} must contain its own name without ".txt".`);
  process.exit(1);
}
const keyLocation = `https://${HOST}/${keyFile}`;

const urlList = paths.length
  ? paths.map((p) =>
      p.startsWith("http") ? p : `https://${HOST}${p.startsWith("/") ? p : `/${p}`}`,
    )
  : [...readFileSync(join(PUBLIC_DIR, "sitemap.xml"), "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map(
      (m) => m[1].trim(),
    );

const foreign = urlList.filter((u) => new URL(u).host !== HOST);
if (foreign.length || !urlList.length) {
  console.error(urlList.length ? `Not on ${HOST}: ${foreign.join(", ")}` : "No URLs to send.");
  process.exit(1);
}

console.log(`${urlList.length} URL(s), key file ${keyLocation}`);
if (dryRun) {
  console.log(urlList.join("\n"));
  process.exit(0);
}

// The engines fetch this file themselves. If the live site does not serve it yet, they answer 403
// and remember the failure, so check first.
const live = await fetch(keyLocation).catch((e) => ({ ok: false, statusText: String(e) }));
const body = live.ok ? (await live.text()).trim() : "";
if (body !== key) {
  console.error(
    `The live site does not serve the key file yet (${live.status ?? ""} ${live.statusText ?? ""}).` +
      " Deploy first, then run this again. Nothing was sent.",
  );
  process.exit(1);
}

const res = await fetch(ENDPOINT, {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key, keyLocation, urlList }),
});
// 200 and 202 both mean "received". 202 says the key is still being checked.
console.log(`IndexNow answered ${res.status} ${res.statusText}`);
process.exit(res.status === 200 || res.status === 202 ? 0 : 1);
