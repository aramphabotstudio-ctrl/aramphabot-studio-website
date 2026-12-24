// Smoke test the generated files without running the browser bundle.
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, sep } from "node:path";

const read = name => readFileSync(join("dist", name), "utf8");
const robots = read("robots.txt");
const sitemap = robots.match(/^Sitemap: (https:\/\/\S+)\/sitemap\.xml$/m);
const origin = sitemap?.[1];
assert.match(robots, /User-agent: \*\s+Allow: \//);
assert.equal(Boolean(origin), existsSync("dist/sitemap.xml"));
if (process.argv.includes("--production")) assert.ok(origin, "Missing production origin");

const pages = new Map();
for (const name of readdirSync("dist", { recursive: true })) {
  if (!name.endsWith(".html")) continue;
  const path = name === "index.html" ? "/" : "/" + name.split(sep).join("/").slice(0, -5);
  pages.set(path, read(name));
}
const titles = new Set();
const descriptions = new Set();
const images = new Set();
for (const path of ["/", "/about", "/projects", "/journal", "/process", "/services", "/contact"]) {
  assert.ok(pages.has(path), path);
}
for (const [path, html] of pages) {
  const th = /^\/th(\/|$)/.test(path);
  const enPath = th ? path.slice(3) || "/" : path;
  const thPath = enPath === "/" ? "/th" : "/th" + enPath;
  assert.ok(pages.has(enPath) && pages.has(thPath), path);
  assert.ok(html.includes('<html lang="' + (th ? "th" : "en") + '">'), path);
  assert.equal(html.match(/<h1\b/g)?.length, 1, path);
  assert.doesNotMatch(html, /aramphabot-studio\.local|To be confirmed|Content placeholder|รอยืนยัน/);
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
  assert.ok(title && !titles.has(title) && description && !descriptions.has(description), path);
  titles.add(title);
  descriptions.add(description);
  for (const [, href] of html.matchAll(/<a\b[^>]* href="(\/[^"]*)"/g)) {
    assert.ok(pages.has(href.split(/[?#]/)[0]), path + " -> " + href);
  }
  for (const [, src] of html.matchAll(/<img\b[^>]* src="(\/[^"]+)"/g)) images.add(src);

  if (!origin) {
    assert.match(html, /name="robots" content="noindex/);
    assert.doesNotMatch(html, /rel="canonical"/);
    continue;
  }
  assert.match(html, /name="robots" content="index/);
  assert.ok(html.includes('rel="canonical" href="' + origin + path + '"'), path);
  for (const [lang, target] of [["en", enPath], ["th", thPath], ["x-default", enPath]]) {
    assert.ok(html.includes('hrefLang="' + lang + '" href="' + origin + target + '"'), path);
  }
  const json = html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)?.[1];
  const graph = JSON.parse(json)["@graph"];
  const page = graph.find(item => item["@type"] === "WebPage");
  assert.equal(page.url, origin + path);
  assert.equal(page.inLanguage, th ? "th" : "en");
  if (enPath.startsWith("/projects/")) {
    assert.equal(page.mainEntity["@type"], "CreativeWork");
    assert.equal(page.mainEntity.creator["@id"], origin + "/#studio");
    assert.ok(html.split("<main>")[1].includes(description), path);
  }
}
for (const src of images) assert.ok(existsSync(join("dist", src)), src);
if (origin) {
  const urls = [...read("sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  assert.deepEqual(urls.sort(), [...pages.keys()].map(path => origin + path).sort());
}
console.log(pages.size, "pages and", images.size, "local images checked:", origin || "noindex preview");
