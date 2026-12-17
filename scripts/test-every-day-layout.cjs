// This standalone CommonJS CI script resolves Playwright from the isolated NODE_PATH.
/* eslint-disable @typescript-eslint/no-require-imports -- CommonJS resolution for CI-only dependencies */
const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const { mkdirSync } = require("node:fs");
/* eslint-enable @typescript-eslint/no-require-imports */

(async () => {
  const browser = await chromium.launch({headless:true});
  try {
    const page = await browser.newPage();
    await page.route("**/*", route => {
      const url = new URL(route.request().url());
      return url.hostname === "127.0.0.1" ? route.continue() : route.abort();
    });
    const root = "http://127.0.0.1:4173/pay-it-forward/every-day/";
    mkdirSync("layout-evidence", {recursive:true});
    for (const width of [320,390,768,1024,1440]) {
      await page.setViewportSize({width,height:900});
      await page.goto(root+"#fan-opportunities");
      const data = await page.evaluate(() => {
        const s = document.querySelector("#fan-opportunities");
        const p = s.querySelector(":scope > p:not(.eyebrow)");
        const st = getComputedStyle(s);
        const cards = [...s.querySelectorAll(".route-card")];
        const main = document.querySelector(".every-day-page");
        return {
          order: [...main.querySelectorAll("#fan-opportunities,#gamexcel-pilot,#fans,#pilots,#challenge,#makers")].map(el=>el.id),
          available:s.clientWidth-parseFloat(st.paddingLeft)-parseFloat(st.paddingRight),
          prose:p.getBoundingClientRect().width,
          cardCount:cards.length,
          musicGap:document.querySelector(".every-day-music-pilots").getBoundingClientRect().top-document.querySelector("#pilots > p:not(.eyebrow)").getBoundingClientRect().bottom,
          musicPadding:parseFloat(getComputedStyle(document.querySelector(".every-day-music-pilots")).paddingTop),
          intro:main.querySelector("h1").textContent,
          cardsFit:cards.every(el=>el.scrollWidth<=el.clientWidth+1),
          pageFits:document.documentElement.scrollWidth<=innerWidth+1,
          pilotFits:document.querySelector("#gamexcel-pilot").scrollWidth<=document.querySelector("#gamexcel-pilot").clientWidth+1
        };
      });
      assert.deepEqual(data.order,["pilots","fan-opportunities","gamexcel-pilot","fans","challenge","makers"]);
      assert.equal(data.cardCount,3);
      assert.match(data.intro,/Are You Ready for 2027/);
      assert.equal(data.musicPadding,0,"no redundant music row padding");
      assert.ok(data.musicGap>=0&&data.musicGap<=48,"music cards follow their introduction without a blank section "+width);
      assert.ok(Math.abs(data.prose-data.available)<2,"prose uses its full section width "+width);
      assert.ok(data.cardsFit&&data.pageFits&&data.pilotFits,"no horizontal overflow "+width);
      const link=page.getByRole("link",{name:"START FREE TRAINING",exact:true});
      assert.equal(await link.getAttribute("href"),"https://loptrlab.com/training/tracks/accessible-playtesting-qa.html");
      assert.ok(await page.getByText("Pilot in preparation · registration not yet announced.",{exact:true}).isVisible());
      await page.getByRole("link",{name:"EXPLORE PLAYTESTING",exact:true}).click();
      assert.equal(new URL(page.url()).hash,"#gamexcel-pilot");
      await link.focus();
      assert.equal(await link.evaluate(el=>document.activeElement===el),true);
      await page.locator("#fan-opportunities").screenshot({path:"layout-evidence/opportunities-"+width+".png"});
      await page.locator("#pilots").screenshot({path:"layout-evidence/music-"+width+".png"});
      console.log("PASS Every Day order, full-width prose, reflow and playtesting action at "+width+"px");
    }
    await page.goto(root);
    const archives=page.locator(".every-day-archive");
    assert.equal(await archives.count(),2);
    for(const archive of await archives.all()){
      assert.equal(await archive.getAttribute("open"),null);
      await archive.locator("summary").focus();
      await page.keyboard.press("Enter");
      assert.notEqual(await archive.getAttribute("open"),null);
      await page.keyboard.press("Enter");
      assert.equal(await archive.getAttribute("open"),null);
    }
    console.log("PASS both keyboard disclosures");
  } finally {
    await browser.close();
  }
})().catch(error=>{console.error(error);process.exitCode=1;});
