/* eslint-disable @typescript-eslint/no-require-imports -- Playwright is installed outside the project on CI. */
const assert = require("node:assert/strict");
const { readdir } = require("node:fs/promises");
const { chromium } = require("playwright");
const origin = process.env.PIF_TEST_ORIGIN || "http://127.0.0.1:4173";
const sizes = [[390,100],[820,100],[1024,100],[1440,100],[390,200],[820,200]];

async function run() {
  const entries = await readdir("out/field-notes", {withFileTypes:true});
  const paths = ["/field-notes/", ...entries.filter(e => e.isDirectory()).map(e => "/field-notes/" + e.name + "/")];
  const browser = await chromium.launch({ executablePath: process.env.PIF_CHROMIUM_PATH });
  try {
    let checks = 0;
    for (const [width, zoom] of sizes) {
      const page = await browser.newPage({ viewport: {width,height:1000} });
      await page.route("**/*", route => route.request().url().startsWith(origin) ? route.continue() : route.abort());
      for (const path of paths) {
        assert.equal((await page.goto(origin + path, {waitUntil:"domcontentloaded"})).status(), 200);
        if (zoom !== 100) await page.addStyleTag({content:`html {font-size:${zoom}% !important}`});
        const typography = await page.evaluate(() => {
          const root = document.querySelector(".editorial-article,.editorial-index");
          const h1 = root.querySelector("h1");
          const text = root.querySelector("p:not([class])") || root.querySelector(".editorial-summary,.editorial-resource-lede,.editorial-lede,.editorial-lede-fluid") || root;
          const size = el => parseFloat(getComputedStyle(el).fontSize);
          const line = el => parseFloat(getComputedStyle(el).lineHeight) / size(el);
          return {title:size(h1),titleLine:line(h1),body:size(text),bodyLine:line(text),
            titleFits:h1.scrollWidth <= h1.clientWidth + 2,
            bodyFits:text.scrollWidth <= text.clientWidth + 2,
            styles:document.querySelectorAll('link[rel="stylesheet"]').length};
        });
        const label = `${path} at ${width}px and ${zoom}% text`;
        assert.ok(typography.title >= 32*zoom/100 && typography.title <= 48*zoom/100, label + " title " + typography.title);
        assert.ok(typography.titleLine >= 1.15, label + " title spacing");
        assert.ok(typography.body >= 20*zoom/100 && typography.bodyLine >= 1.55, label + " body " + JSON.stringify(typography));
        assert.ok(typography.titleFits && typography.bodyFits, label + " text overflow");
        assert.equal(typography.styles,1,label+" shared stylesheet");
        checks++;
      }
      assert.equal((await page.goto(origin + "/adventure/atlas/", {waitUntil:"domcontentloaded"})).status(), 200);
      if (zoom !== 100) await page.addStyleTag({content:`html {font-size:${zoom}% !important}`});
      const atlas = await page.evaluate(() => {
        const title = getComputedStyle(document.querySelector(".atlas-page h1"));
        const body = getComputedStyle(document.querySelector(".atlas-steps p"));
        return {title:parseFloat(title.fontSize), body:parseFloat(body.fontSize),
          leading:parseFloat(body.lineHeight)/parseFloat(body.fontSize),
          overflow:document.documentElement.scrollWidth>innerWidth+1,
          violet:!!document.querySelector("#violet-path"),
          ren:!!document.querySelector("#ren-path"),
          converge:!!document.querySelector("#wembley-convergence"),
          link:!!document.querySelector('a[href="/field-notes/map-of-gossip/"]')};
      });
      assert.ok(atlas.title>=32*zoom/100 && atlas.title<=48*zoom/100);
      assert.ok(atlas.body>=20*zoom/100 && atlas.leading>=1.65);
      assert.ok(!atlas.overflow && atlas.violet && atlas.ren && atlas.converge && atlas.link);
      await page.locator(".atlas-page details summary").click();
      assert.ok(await page.locator(".atlas-page details").evaluate(el=>el.open));
      checks++;
      await page.close();
    }
    console.log(`Passed ${checks} editorial typography checks.`);
  } finally { await browser.close(); }
}
run().catch(error => { console.error(error); process.exitCode = 1; });
