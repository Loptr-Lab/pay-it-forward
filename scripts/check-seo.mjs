import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, relative, sep } from "node:path";

const base = "https://loptr-lab.github.io/pay-it-forward";
const alias = new Map([["/tour-side-quests/", "/route/"]]);
const read = (path) => readFileSync(path, "utf8");
for (const name of ["sitemap.xml", "robots.txt"]) {
  assert(!existsSync(join("public", name)), "Duplicate public SEO asset: " + name);
}
const xml = read("out/sitemap.xml");
const listed = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
assert(listed.length > 0, "Empty sitemap");
assert.equal(new Set(listed).size, listed.length, "Duplicate sitemap URL");
assert(read("out/robots.txt").includes("Sitemap: " + base + "/sitemap.xml"), "Incorrect sitemap reference");

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? walk(path) : entry.name === "page.tsx" ? [path] : [];
  });
}
const expected = new Set();
for (const file of walk("src/app")) {
  const dir = relative("src/app", file).split(sep).slice(0, -1).join("/");
  const route = dir ? "/" + dir + "/" : "/";
  const html = read(join("out", dir, "index.html"));
  const tags = [...html.matchAll(/<link\b[^>]*>/g)].map((match) => match[0]);
  const canonicals = tags.filter((tag) => /\brel=["']canonical["']/.test(tag));
  assert.equal(canonicals.length, 1, "Expected exactly one canonical: " + route);
  const canonical = canonicals[0].match(/\bhref=["']([^"']+)["']/)?.[1];
  assert.equal(canonical, base + (alias.get(route) ?? route), "Wrong canonical: " + route);
  if (!alias.has(route)) expected.add(base + route);
}
assert.deepEqual([...listed].sort(), [...expected].sort(), "Sitemap differs from canonical exported pages");
console.log("Verified " + expected.size + " canonical sitemap URLs and " + alias.size + " intentional alias.");
