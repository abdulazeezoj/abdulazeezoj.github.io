import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => {
  const file = readFileSync(`build/client/${path}`);
  assert.ok(file.length, `Empty artifact: ${path}`);
  return file.toString("latin1");
};

for (const page of ["", "about/", "services/", "projects/", "blog/"]) {
  assert.match(read(`${page}index.html`), /<h1\b/);
}
assert.match(read("404.html"), /name="robots" content="noindex"/);
const pdf = read("Abdulazeez-Jimoh-Resume.pdf");
assert.match(pdf, /^%PDF-/);
assert.equal(pdf.match(/\/Type\s*\/Page\b/g)?.length, 1, "Expected a one-page résumé");
assert.match(read("sitemap.xml"), /<urlset\b/);
assert.match(read("llms.txt"), /^# /);

// The original feed used slashless GUIDs. Subscribers rely on their exact spelling.
const historicalPosts = {
  "2026-in-review": "Sun, 27 Dec 2026",
  "maihanya-transformer-vs-rules": "Sun, 27 Dec 2026",
  "building-this-portfolio": "Wed, 11 Nov 2026",
  "let-the-model-suggest-rules-decide": "Tue, 10 Nov 2026",
  "designing-brupy": "Mon, 09 Nov 2026",
  "how-i-got-into-ai": "Sun, 08 Nov 2026",
};
const feed = read("rss.xml");
const items = feed.split("<item>").slice(1);
for (const [slug, date] of Object.entries(historicalPosts)) {
  const guid = `https://abdulazeezoj.github.io/blog/${slug}`;
  const matches = items.filter((item) => item.includes(`<guid>${guid}</guid>`));
  assert.equal(matches.length, 1, `Expected one RSS item for ${guid}`);
  assert.ok(matches[0].includes(`<pubDate>${date} 00:00:00 GMT</pubDate>`), slug);
  assert.ok(matches[0].includes(`<link>${guid}/</link>`), slug);
  assert.ok(read(`blog/${slug}/index.html`).includes(`href="${guid}/"`), slug);
}
console.log("Verified Pages artifacts, one-page résumé and six historical RSS GUIDs and dates.");
