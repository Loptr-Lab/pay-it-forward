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
        if(path === "/field-notes/"){
          await page.locator(".editorial-spot-art img").scrollIntoViewIfNeeded();
          await page.waitForFunction(() => document.querySelector(".editorial-spot-art img")?.naturalWidth > 0);
          const spotlight = await page.evaluate(() => {
            const card=document.querySelector("#featured-artist");
            const button=card.querySelector(".editorial-video-load");
            const art=document.querySelector(".editorial-spot-art img");
            return {title:card.querySelector("h2").textContent,thumb:button.querySelector("img").getAttribute("src"),label:button.getAttribute("aria-label"),unloaded:!card.querySelector("iframe"),
              image:art.getAttribute("src"),imageLoaded:art.complete&&art.naturalWidth>0, imageAlt:art.getAttribute("alt"),
              link:!!card.querySelector('a[href="/field-notes/the-art-of-staying-independent/#call-me-karizma"]'),
              overflow:document.documentElement.scrollWidth>innerWidth+1};
          });
          assert.equal(spotlight.title,"Call Me Karizma");
          assert.match(spotlight.thumb,/i\.ytimg\.com\/vi\/K3GQjjVlrF4\/hqdefault\.jpg$/);
          assert.ok(spotlight.unloaded);
          assert.match(spotlight.label,/official music video/);
          assert.equal(spotlight.image,"/images/field-notes-journal.png");
          assert.equal(spotlight.imageAlt,"");
          assert.ok(spotlight.imageLoaded&&spotlight.link&&!spotlight.overflow,label+" featured card");
          await page.getByRole("button",{name:/Load Call Me Karizma/}).click();
          const active=page.locator("#featured-artist iframe");
          assert.equal(await active.getAttribute("src"),"https://www.youtube-nocookie.com/embed/K3GQjjVlrF4");
          await page.getByRole("button",{name:"Close external video"}).click();
          assert.equal(await active.count(),0);
        }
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
      const mainNav=page.getByRole("navigation",{name:"Main navigation"});
      assert.equal(await mainNav.count(),1);
      const play=mainNav.getByText("Play",{exact:true});
      await play.focus();
      await play.press("Enter");
      assert.ok(await mainNav.getByRole("link",{name:"Adventure Atlas"}).isVisible());
      assert.equal(await mainNav.getByRole("link",{name:"Adventure Atlas"}).getAttribute("aria-current"),"page");
      await play.press("Enter");
      assert.equal(await page.getByRole("navigation",{name:"Site directory"}).count(),1);
      await page.locator(".atlas-page .editorial-spot-art img").scrollIntoViewIfNeeded();
      await page.waitForFunction(() => document.querySelector(".atlas-page .editorial-spot-art img")?.naturalWidth>0);
      assert.equal(await page.locator(".atlas-page .editorial-spot-art img").getAttribute("alt"),"");

      await page.locator(".atlas-page .route-stops details summary").click();
      assert.ok(await page.locator(".atlas-page .route-stops details").evaluate(el=>el.open));
      checks++;
      await page.close();
    }
    console.log(`Passed ${checks} editorial typography checks.`);
  } finally { await browser.close(); }
}
run().catch(error => { console.error(error); process.exitCode = 1; });
