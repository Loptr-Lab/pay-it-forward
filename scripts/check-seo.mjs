import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, relative, sep } from "node:path";

const base = JSON.parse(readFileSync("src/lib/site-config.json", "utf8")).origin;
assert.equal(base, "https://playitforward.loptrlab.com", "Public origin must match the deployed custom domain");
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
const htmlByRoute = new Map();
const titles = new Set();
const descriptions = new Set();
const attributes = (tag) => Object.fromEntries([...tag.matchAll(/([\w:-]+)=["']([^"']*)["']/g)].map(m => [m[1], m[2]]));
function meta(html, key) {
  return [...html.matchAll(/<meta\b[^>]*>/g)].map(m => attributes(m[0])).find(a => a.name === key || a.property === key)?.content;
}
for (const file of walk("src/app")) {
  const dir = relative("src/app", file).split(sep).slice(0, -1).join("/");
  const route = dir ? "/" + dir + "/" : "/";
  const html = read(join("out", dir, "index.html"));
  htmlByRoute.set(route, html);
  assert(!/clarity\.ms\/tag\/|microsoft-clarity|zgmfoczmor/i.test(html), "Retired session analytics present in exported page: " + route);
  const tags = [...html.matchAll(/<link\b[^>]*>/g)].map((match) => match[0]);
  const canonicals = tags.filter((tag) => /\brel=["']canonical["']/.test(tag));
  assert.equal(canonicals.length, 1, "Expected exactly one canonical: " + route);
  const canonical = canonicals[0].match(/\bhref=["']([^"']+)["']/)?.[1];
  assert.equal(canonical, base + (alias.get(route) ?? route), "Wrong canonical: " + route);
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  const description = meta(html, "description");
  assert(title && description, "Missing title or description: " + route);
  assert(!titles.has(title), "Duplicate title: " + route);
  assert(!descriptions.has(description), "Duplicate description: " + route);
  titles.add(title); descriptions.add(description);
  assert.equal(meta(html, "og:url"), canonical, "Wrong social canonical: " + route);
  const image = meta(html, "og:image");
  assert(image?.startsWith(base + "/"), "Missing or wrong social image: " + route);
  assert(existsSync(join("out", new URL(image).pathname.slice(1))), "Social image missing from export: " + route);
  // The shared, approved trailer artwork has known intrinsic dimensions. Keep
  // one source of metadata for all routes using it (including explicit copy overrides).
  if (image === base + "/play-it-forward-trailer.jpg") {
    assert.equal(meta(html, "og:image:width"), "1536", "Default social image width: " + route);
    assert.equal(meta(html, "og:image:height"), "1024", "Default social image height: " + route);
    assert(meta(html, "og:image:alt"), "Default social image alt: " + route);
    assert.equal(meta(html, "twitter:image"), image, "Default social image mismatch: " + route);
    assert(meta(html, "twitter:image:alt"), "Default Twitter image alt: " + route);
  }

  assert(!/noindex/i.test(meta(html, "robots") ?? ""), "Unexpected noindex: " + route);
  if (!alias.has(route)) expected.add(base + route);
}
assert.deepEqual([...listed].sort(), [...expected].sort(), "Sitemap differs from canonical exported pages");
for (const [route, html] of htmlByRoute) {
  for (const match of html.matchAll(/<a\b[^>]*>/g)) {
    const href = attributes(match[0]).href?.replaceAll("&amp;", "&");
    if (!href || /^(mailto:|tel:|javascript:)/i.test(href)) continue;
    const url = new URL(href, base + route);
    assert(!url.href.startsWith("https://loptr-lab.github.io/pay-it-forward"), "Legacy self-link: " + route + " → " + href);
    if (url.origin !== base) continue;
    const path = decodeURIComponent(url.pathname);
    const routePath = path.endsWith("/") ? path : path + "/";
    const target = htmlByRoute.get(routePath);
    assert(target || existsSync(join("out", path.slice(1))), "Broken internal URL: " + route + " → " + href);
    if (target && url.hash) {
      const id = decodeURIComponent(url.hash.slice(1));
      assert([...target.matchAll(/<[^>]+\bid=["']([^"']+)["']/g)].some(m => m[1] === id), "Broken fragment: " + route + " → " + href);
    }
  }
}
// Prevent reintroduction of the removed site-wide tracker in the shared layout.
assert(!/clarity\.ms\/tag\/|microsoft-clarity|zgmfoczmor/i.test(read("src/app/layout.tsx")), "Retired analytics loader in root layout");
// Press artwork source has moved to the event co-organizer's archive.
const press = htmlByRoute.get("/press/");
assert(press.includes('src="https://www.globallymealliance.org/hubfs/events%20pg.jpg"'), "Project Lab Coat poster missing");
assert(press.includes("Read the official event announcement"), "Project Lab Coat text fallback missing");
assert(!press.includes("ProjectLabCoatHeader-1024x309.jpg"), "Retired Project Lyme image URL");
// Cultural preservation is an outbound discovery path, not a third-party embed or archive copy.
const flipPath = "/field-notes/the-flip-side-of-mtv/";
const flip = htmlByRoute.get(flipPath);
assert(flip, "MTV preservation field note missing");
for (const route of ["/", flipPath]) {
  const page = htmlByRoute.get(route);
  for (const url of ["https://wantmymtv.org/", "https://radarchive.org/"]) assert(page.includes(`href="${url}"`), "Missing archive link: " + route + " → " + url);
}
for (const route of ["/", "/culture/", "/field-notes/"]) assert(htmlByRoute.get(route).includes(flipPath), "Field note not discoverable from " + route);
assert(!/<iframe\b/i.test(flip), "Archive exploration must not silently load third-party embeds");
const feed = read("out/field-notes/feed.xml");
const healthyPath = "/field-notes/pixie-healthy-workspace/";
const healthy = htmlByRoute.get(healthyPath);
assert(healthy, "PIXIE workspace case-study export missing");
assert(htmlByRoute.get("/field-notes/").includes(healthyPath), "PIXIE workspace case-study missing from index");
assert(htmlByRoute.get("/field-notes/from-prompt-to-proof/").includes(healthyPath), "PIXIE case-study missing from related reading");
assert(feed.includes('<guid isPermaLink="true">' + base + healthyPath + '</guid>'), "PIXIE case-study RSS GUID missing");
assert(healthy.includes("https://github.com/ibloud/pixie-holdings/pull/83"), "Missing public prototype proposal");
assert(existsSync("out/images/pixie-workspace-phuck-house-ad.webp"), "Missing optimized fictional house-ad illustration");
assert(healthy.includes('src="/images/pixie-workspace-phuck-house-ad.webp"'), "House-ad asset missing from editorial");
assert(healthy.includes('href="mailto:questions@loptrlab.com"'), "House-ad written contact path missing");
assert(healthy.includes("Fictional house ad, unpaid editorial example"), "House-ad disclosure missing");
assert.equal((healthy.match(/class="editorial-card pixie-reviewer-card"/g) ?? []).length, 4, "Expected four purpose-built reviewer cards");
assert(healthy.includes("pixie-workspace-figure"), "Workspace-specific left-caption figure missing");
for (const id of ["wH28MNlV8fs","qPtJMSctyEw","Xzp3fF6AL88","y7MxFS8jgDk"]) {
  assert(healthy.includes("https://i.ytimg.com/vi/" + id + "/hqdefault.jpg"), "Missing independent video thumbnail: " + id);
  assert(healthy.includes('href="https://www.youtube.com/watch?v=' + id + '"'), "Missing original video destination: " + id);
}
assert(!/<iframe\b/i.test(healthy), "PIXIE case-study must not auto-load external video players");
const libertyPath = "/field-notes/liberty-and-justice-for-all/";
assert(htmlByRoute.has(libertyPath), "Veterans and accessible-play editorial missing");
assert(htmlByRoute.get("/field-notes/").includes(libertyPath), "Veterans editorial missing from Field Notes index");
assert(htmlByRoute.get("/field-notes/mayhem-on-air-action-plan/").includes(libertyPath), "Veterans editorial missing from related reading");
assert(feed.includes(base + libertyPath), "Veterans editorial missing from RSS");
const namePath = "/field-notes/a-name-is-not-a-monopoly/";
assert(htmlByRoute.has(namePath), "Name rights field note missing");
assert(htmlByRoute.get("/field-notes/").includes(namePath), "Name rights field note missing from index");
assert(feed.includes('<guid isPermaLink="true">' + base + namePath + '</guid>'), "Name rights field note RSS GUID missing");
assert(htmlByRoute.get("/field-notes/there-can-be-more-than-one/").includes(namePath), "Name rights follow-up not linked from original Field Note");
const mayhemPath = "/field-notes/mayhem-on-air-action-plan/";
assert(htmlByRoute.has(mayhemPath), "Mayhem satire field note missing");
assert(htmlByRoute.get("/field-notes/").includes(mayhemPath), "Mayhem satire field note missing from index");
assert(feed.includes('<guid isPermaLink="true">' + base + mayhemPath + '</guid>'), "Mayhem current-domain RSS GUID missing");
const fatePath = "/field-notes/who-gets-to-steer/";
assert(htmlByRoute.has(fatePath), "Open rules field note missing");
assert(htmlByRoute.get("/field-notes/").includes(fatePath), "Open rules field note missing from index");
assert(feed.includes("<guid isPermaLink=\"true\">" + base + fatePath + "</guid>"), "Open rules current-domain RSS GUID missing");
assert(feed.includes(base + flipPath), "MTV field note missing from RSS");
for (const m of feed.matchAll(/<link>([^<]+)<\/link>/g)) assert(m[1].startsWith(base + "/"), "Old RSS link: " + m[1]);
assert(feed.includes('href="' + base + '/field-notes/feed.xml"'), "Wrong RSS self link");
console.log("Verified " + expected.size + " canonical sitemap URLs and " + alias.size + " intentional alias; social metadata, internal links and RSS.");
