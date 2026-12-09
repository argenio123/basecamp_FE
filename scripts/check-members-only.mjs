#!/usr/bin/env node
// Members-only check (9 Dec 2026): logged out, a visitor may receive the membership tier prices (shown on /membership),
// the founding offer (/membership/founding, and the home page's founding section), and whatever the booking and
// launch-promotion pages show (both public, owner). Every other price, the timetable and the events are behind a
// log-in (src/components/members/MembersOnly.tsx). Run after `next build`: it reads every prerendered page in every
// language, both the visible HTML and the data embedded in it (what a logged-out visitor's browser receives), and
// exits 1 if a price turns up anywhere else.
//   node scripts/check-members-only.mjs          summary; exit 1 on any leak
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const ROOT = join(process.cwd(), ".next", "server", "app");
const walk = (dir) => readdirSync(dir).flatMap((e) => { const p = join(dir, e); return statSync(p).isDirectory() ? walk(p) : [p]; });
// Members' own pages, checkout and staff pages are behind a log-in already.
const SKIP = /^\/(?:(?:bcl|ceb|es|fil|ja|ko|pt|ru|zh)\/)?(?:admin|login|account|pay|_global-error|_not-found)(?:\/|$)/;
// Public pricing pages (owner, 9 Dec 2026): booking, the founding offer and the launch promotions.
const PUBLIC = /^\/(?:(?:bcl|ceb|es|fil|ja|ko|pt|ru|zh)\/)?(?:schedule\/book|membership\/founding|membership\/launch-promotions)(?:\.|\/|$)/;

// A price in visible text ("Php 450", "₱450", "1,900 Php", "US$43"), allowing tags between the number and "Php".
const VISIBLE = /(?:₱|\bPHP?\s?|\bPhp\s?)(\d[\d,.  ]*)|(\d[\d,. ]*)\s?(?:<[^>]+>\s*)*(?:Php|PHP)\b|US\$\s?(\d[\d,.]*)/g;
// A price in embedded page data: {"price":{"min":1900}} and the like, or a pre-formatted "Php 1,900" string.
const DATA = /\\?"(?:price|amount|standard|founding|perDay|dayStandard|dayWeekend)\\?":\s*\{?\\?"?(?:min\\?"?:\s*)?(\d{3,6})|(?:₱|Php\s?|PHP\s?)(\d[\d,.]*)/g;
const toNumber = (s) => Number(String(s).replace(/[^\d]/g, ""));

const pages = walk(ROOT)
  .filter((p) => p.endsWith(".html") || p.endsWith(".rsc"))
  .map((file) => ({ file, url: "/" + relative(ROOT, file).split(sep).join("/").replace(/\.(html|rsc)$/, "").replace(/(^|\/)index$/, "") }))
  .filter(({ url }) => !SKIP.test(url) && !PUBLIC.test(url));

// The tier prices themselves (read from the tier cards on /membership): public, so they may appear on any page (the
// tier cards, and the tier price range in the site-wide search-engine data).
const tierFile = pages.find((p) => p.url === "/membership" && p.file.endsWith(".html"));
const tierPrices = new Set();
if (tierFile) {
  const html = readFileSync(tierFile.file, "utf8");
  const tiers = html.slice(html.indexOf('id="tiers"'), html.indexOf("</section>", html.indexOf('id="tiers"')));
  for (const m of tiers.replace(/<[^>]+>/g, " ").matchAll(/(\d{1,3}(?:,\d{3})+|\d{3,})\s*Php/g)) tierPrices.add(toNumber(m[1]));
  for (const m of tiers.replace(/<[^>]+>/g, " ").matchAll(/US\$\s?(\d+)/g)) tierPrices.add(toNumber(m[1]));
}
// The founding offer's figures (founding rate, standard rate, saving) are public too: read them from its page.
const foundingFile = walk(ROOT).find((p) => relative(ROOT, p).split(sep).join("/") === "membership/founding.html");
if (foundingFile) {
  const text = readFileSync(foundingFile, "utf8").replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<[^>]+>/g, " ");
  for (const m of text.matchAll(/(\d{1,3}(?:,\d{3})+|\d{3,})\s*Php|(?:Php|PHP|₱)\s?(\d[\d,]*)|US\$\s?(\d+)/g)) tierPrices.add(toNumber(m[1] ?? m[2] ?? m[3]));
}

const leaks = [];
for (const { file, url } of pages) {
  const text = readFileSync(file, "utf8");
  const found = new Set();
  for (const m of text.matchAll(VISIBLE)) found.add(toNumber(m[1] ?? m[2] ?? m[3]));
  for (const m of text.matchAll(DATA)) found.add(toNumber(m[1] ?? m[2]));
  const bad = [...found].filter((n) => n > 0 && !tierPrices.has(n));
  if (bad.length) leaks.push(`${url} (${file.endsWith(".rsc") ? "page data" : "html"}): ${bad.slice(0, 6).join(", ")}${bad.length > 6 ? " ..." : ""}`);
}

console.log(`${pages.length} prerendered files checked; public prices (tiers, founding offer): ${[...tierPrices].join(", ") || "none found"}.`);
if (!tierPrices.size) { console.log("- could not read the tier prices from /membership"); process.exit(1); }
if (leaks.length) {
  console.log(`- prices a logged-out visitor would receive, on ${leaks.length} file(s) (wrap them in <MembersOnly>):`);
  for (const l of leaks.slice(0, 40)) console.log(`    ${l}`);
  process.exit(1);
}
console.log("No members-only price reaches a logged-out visitor.");
