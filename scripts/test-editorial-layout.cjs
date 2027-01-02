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
        if(path === "/field-notes/all-hail-the-swamp-princess/"){
          const arrangement = await page.evaluate(() => {
            const kit=document.querySelector("#character-kit");
            const grid=kit.querySelector(".editorial-feature-spread");
            const spot=document.getElementById("15-for-5").querySelector(".editorial-spotlight-balanced");
            const copy=spot.querySelector("div"), art=spot.querySelector("figure");
            const c=copy.getBoundingClientRect(), a=art.getBoundingClientRect();
            return {
              columns:getComputedStyle(grid).gridTemplateColumns.split(" ").length,
              centered:Math.abs((a.top+a.height/2)-(c.top+c.height/2)),
              sideBySide:a.left>=c.right-2,
              overflow:document.documentElement.scrollWidth>innerWidth+2,
              clipped:[...kit.querySelectorAll("h3,p,li,a")].filter(el=>el.clientWidth>0&&el.scrollWidth>el.clientWidth+2).length,
              ivyReference:!!document.querySelector("#ivy-park-reference img[alt][src]") && !!document.querySelector("#ivy-park-reference figcaption a"),
              readingFlows:[...document.querySelectorAll(".editorial-reading-flow")].map(el=>({width:el.clientWidth,parent:el.parentElement.clientWidth,usableParent:el.parentElement.clientWidth-parseFloat(getComputedStyle(el.parentElement).paddingLeft)-parseFloat(getComputedStyle(el.parentElement).paddingRight),scroll:el.scrollWidth,overflow:el.scrollWidth>el.clientWidth+2,columns:getComputedStyle(el).columnCount,minimum:getComputedStyle(el).columnWidth})),
              download:kit.querySelector('a[download]')?.getAttribute("href"),
              buttonsOutsideCopy:!!document.getElementById("15-for-5").querySelector(":scope > .pilot-actions"),
              copyParagraphs:copy.querySelectorAll("p").length
            };
          });
          assert.ok(!arrangement.overflow && !arrangement.clipped,label+" kit reflow");
          assert.ok(arrangement.readingFlows.length>=5 && arrangement.readingFlows.every(f=>!f.overflow && Math.abs(f.width-f.usableParent)<=3),label+" wide-format reading flows");
          assert.ok(arrangement.ivyReference,label+" credited Ivy Park campaign visual");
          assert.equal(arrangement.download,"/downloads/all-hail-the-swamp-princess.pdf");
          assert.equal(arrangement.copyParagraphs,2);
          assert.ok(arrangement.buttonsOutsideCopy);
          if(arrangement.sideBySide)assert.ok(arrangement.centered<2,label+" centered campaign artwork");
          if(width>=1024 && zoom===100)assert.equal(arrangement.columns,2,label+" broad kit composition");
          if(width===390 || zoom===200&&width<=820)assert.equal(arrangement.columns,1,label+" stacked kit composition");
        }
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
      // The radio house ad is an editorial feature, not a tiny caption.
      assert.equal((await page.goto(origin + "/radio/", {waitUntil:"domcontentloaded"})).status(), 200);
      if (zoom !== 100) await page.addStyleTag({content:`html {font-size:${zoom}% !important}`});
      const broadcast = await page.evaluate(() => {
        const card = document.querySelector("#mayhem-on-air");
        const title = card.querySelector("h2");
        const subtitle = card.querySelector(".editorial-spotlight-subtitle");
        const size = el => parseFloat(getComputedStyle(el).fontSize);
        const leading = el => parseFloat(getComputedStyle(el).lineHeight) / size(el);
        return {title:size(title), titleLeading:leading(title), subtitle:size(subtitle), subtitleLeading:leading(subtitle),
          fits:[card,title,subtitle].every(el=>el.scrollWidth<=el.clientWidth+2),
          overflow:document.documentElement.scrollWidth>innerWidth+1,
          styles:document.querySelectorAll('link[rel="stylesheet"]').length};
      });
      const radioLabel = `Radio broadcast at ${width}px / ${zoom}% text`;
      assert.ok(broadcast.title>=32*zoom/100 && broadcast.title<=48*zoom/100 && broadcast.titleLeading>=1.15,radioLabel+" title "+JSON.stringify(broadcast));
      assert.ok(broadcast.subtitle>=24*zoom/100 && broadcast.subtitle<=30*zoom/100 && broadcast.subtitleLeading>=1.25,radioLabel+" subtitle "+JSON.stringify(broadcast));
      assert.ok(broadcast.fits && !broadcast.overflow && broadcast.styles===1,radioLabel+" layout "+JSON.stringify(broadcast));
      checks++;
      await page.close();
    }
    // The companion status and builder share a header; the optional artwork begins on the next row.
    for (const width of [320,390,820,1024,1440]) {
      for (const zoom of [100,200]) {
        const page = await browser.newPage({ viewport:{width,height:1000} });
        await page.route("**/*", route => route.request().url().startsWith(origin) ? route.continue() : route.abort());
        assert.equal((await page.goto(origin + "/adventure/", {waitUntil:"domcontentloaded"})).status(),200);
        if (zoom !== 100) await page.addStyleTag({content:`html {font-size:${zoom}% !important}`});
        const guide=await page.locator("#surviving-earth").evaluate(section=>{
          const heading=section.querySelector("h2");
          const paragraphs=[...section.querySelectorAll(".route-card p")];
          const cards=[...section.querySelectorAll(".route-card")];
          const bounds=element=>element.getBoundingClientRect();
          return { cards:cards.length, heading:parseFloat(getComputedStyle(heading).fontSize),
            body:Math.min(...paragraphs.map(p=>parseFloat(getComputedStyle(p).fontSize))),
            leading:Math.min(...paragraphs.map(p=>parseFloat(getComputedStyle(p).lineHeight)/parseFloat(getComputedStyle(p).fontSize))),
            fits:[section,heading,...paragraphs,...cards].every(el=>el.scrollWidth<=el.clientWidth+2),
            noPageOverflow:document.documentElement.scrollWidth<=innerWidth+1,
            links:[...section.querySelectorAll("a")].every(a=>bounds(a).width>0&&bounds(a).height>0),
            styles:document.querySelectorAll('link[rel="stylesheet"]').length };
        });
        const guideLabel=`Surviving Earth ${width}px / ${zoom}%`;
        assert.ok(guide.cards===4&&guide.heading>=32*zoom/100&&guide.body>=20*zoom/100&&guide.leading>=1.69&&guide.fits&&guide.noPageOverflow&&guide.links&&guide.styles===1,guideLabel+" "+JSON.stringify(guide));
        assert.equal(await page.locator('#surviving-earth a[href*="theswissbay"]').count(),0);
        assert.equal(await page.locator('#surviving-earth a[href*="worstcasescenario.com/about-index"]').count(),1);
        if (width===820&&zoom===100) await page.locator("#surviving-earth").screenshot({path:"layout-evidence/surviving-earth-tablet.png"});
        console.log("PASS "+guideLabel);
        const poster=page.locator(".builder-spec img");
        await poster.scrollIntoViewIfNeeded();
        await page.waitForFunction(()=>document.querySelector(".builder-spec img").naturalWidth > 0);
        const data = await page.evaluate((zoom) => {
          const section=document.querySelector(".builder-with-spec");
          const head=section.querySelector(".builder-header");
          const status=section.querySelector(".danger-mobile");
          const label=status.querySelector(".danger-mobile-label");
          const state=status.querySelector("strong");
          const intro=section.querySelector(".builder-intro");
          const panel=section.querySelector(".builder-panel");
          const aside=section.querySelector(".builder-spec");
          const image=aside.querySelector("img");
          const bounds=el=>el.getBoundingClientRect();
          const H=bounds(head),I=bounds(intro),D=bounds(status),P=bounds(panel),A=bounds(aside);
          return { labelsAligned:Math.abs(bounds(label).left-bounds(state).left)<=2,
            headerBeforeContent:H.bottom<=Math.min(P.top,A.top)+2,
            headerSideBySide:D.left>=I.right-2 && Math.abs(D.top-I.top)<=2,
            contentAligned:Math.abs(P.top-A.top)<=2 && A.left>=P.right-2,
            headerStacked:D.top>=I.bottom-2,
            contentStacked:A.top>=P.bottom-2,
            noOverflow:[section,head,status,intro,panel,aside].every(el=>el.scrollWidth<=el.clientWidth+2),
            fitsImage:bounds(image).width <= A.width && image.naturalWidth>0,
            readable:parseFloat(getComputedStyle(section.querySelector(".builder-field-label")).fontSize)>=16*zoom/100,
            dotNormalFlow:getComputedStyle(status.querySelector(".danger-mobile-status")).position==="static",
            styleCount:document.querySelectorAll('link[rel="stylesheet"]').length };
        }, zoom);
        const testLabel=`Adventure builder ${width}px / ${zoom}%`;
        assert.ok(data.labelsAligned&&data.headerBeforeContent&&data.noOverflow&&data.fitsImage&&data.readable&&data.dotNormalFlow&&data.styleCount===1,testLabel+" "+JSON.stringify(data));
        assert.ok(width>900 ? data.headerSideBySide&&data.contentAligned : data.headerStacked&&data.contentStacked,testLabel+" content order "+JSON.stringify(data));
        assert.equal(await poster.locator("xpath=..").getAttribute("href"),"https://us.carhartt-wip.com/en-us/products/og-detroit-jacket-raven-black-stone-canvas-1129");
        assert.equal(await page.locator(".builder-spec a[href='/field-notes/nice-jacket-wheres-my-check/']").count(),1);
        if (width===1024 && zoom===100) {
          await page.getByLabel("Artist, creator or inspiration").fill("Layout QA");
          await page.waitForFunction(()=>document.querySelector(".danger-mobile strong").textContent==="SIGNAL LOCKED"&&document.querySelector("textarea[aria-label='Generated adventure prompt']").value.includes("Layout QA"));
          await page.locator(".builder-with-spec").screenshot({path:"layout-evidence/adventure-builder-desktop.png"});
        }
        if (width===390 && zoom===100) await page.locator(".builder-header").screenshot({path:"layout-evidence/adventure-builder-mobile-header.png"});
        console.log("PASS "+testLabel);
        await page.close();
      }
    }

    // PIXIE workspace reviewer cards: tablet pairs must occupy the whole row,
    // and large text must wrap the figure under the copy at the start edge.
    for (const width of [320,390,820,1024,1440]) {
      for (const zoom of [100,200]) {
        const page = await browser.newPage({viewport:{width,height:1000}});
        const ids = ["wH28MNlV8fs","qPtJMSctyEw","Xzp3fF6AL88","y7MxFS8jgDk"];
        await page.route("**/*", route => {
          const url=route.request().url();
          return url.startsWith(origin) || ids.some(id=>url==="https://i.ytimg.com/vi/"+id+"/hqdefault.jpg") ? route.continue() : route.abort();
        });
        assert.equal((await page.goto(origin + "/field-notes/pixie-healthy-workspace/", {waitUntil:"domcontentloaded"})).status(),200);
        if (zoom !== 100) await page.addStyleTag({content:`html {font-size:${zoom}% !important}`});
        const cards=page.locator(".pixie-reviewer-card");
        assert.equal(await cards.count(),4);
        const result=await page.evaluate(() => {
          const get=el=>el.getBoundingClientRect();
          const fits=el=>el.scrollWidth<=el.clientWidth+2;
          const rowCheck=card=>{
            const row=card.querySelector(".pixie-workspace-row"), copy=row.querySelector(".pixie-workspace-copy"), figure=row.querySelector(".pixie-workspace-figure"), image=figure.querySelector("img"), caption=figure.querySelector("figcaption");
            const r=get(row), c=get(copy), f=get(figure), i=get(image), rootSize=parseFloat(getComputedStyle(document.documentElement).fontSize);
            const paired=f.left>=c.right-2&&Math.abs(f.top-c.top)<=2;
            const stacked=f.top>=c.bottom-2&&Math.abs(f.left-c.left)<=2&&f.width>=r.width-2;
            const canPair=r.width>=37*rootSize+parseFloat(getComputedStyle(row).columnGap)+2;
            return {paired,stacked,canPair,leftAligned:["left","start"].includes(getComputedStyle(caption).textAlign), imageUsesColumn:Math.abs(i.width-f.width)<=2,
              imageProportion:Math.abs(i.width/i.height-parseFloat(image.getAttribute("width"))/parseFloat(image.getAttribute("height")))<.02,
              captionSize:parseFloat(getComputedStyle(caption).fontSize),
              fits:[card,row,copy,figure,caption,...copy.querySelectorAll("p,h3"),...caption.querySelectorAll("span,a")].every(fits),
              imageSrc:image.getAttribute("src"),imageAlt:!!image.getAttribute("alt")};
          };
          return {cards:[...document.querySelectorAll(".pixie-reviewer-card")].map(rowCheck),ad:rowCheck(document.querySelector(".pixie-workspace-ad")),
            noOverflow:document.documentElement.scrollWidth<=innerWidth+1, styles:document.querySelectorAll('link[rel="stylesheet"]').length};
        });
        const label=`PIXIE workspace ${width}px / ${zoom}%`;
        assert.ok(result.noOverflow && result.styles===1,label+" page overflow or duplicated stylesheet");
        for (const [index,card] of [...result.cards,result.ad].entries()){
          assert.ok(card.leftAligned&&card.imageUsesColumn&&card.imageProportion&&card.captionSize>=20*zoom/100&&card.fits&&card.imageAlt,label+" card "+index+" "+JSON.stringify(card));
          assert.ok(card.canPair?card.paired:card.stacked,label+" alignment "+index+" "+JSON.stringify(card));
        }
        if (zoom===100 && width>=820) assert.ok(result.cards.every(card=>card.paired),label+" tablet/desktop must pair each reviewer");
        if (width<=390) assert.ok(result.cards.every(card=>card.stacked),label+" phone must stack full-width");
        assert.equal(await page.locator("#workspace-house-ad-example a[href='mailto:questions@loptrlab.com']").count(),1);
        const loaded=[];
        for (const [index,id] of ids.entries()) {
          const card=cards.nth(index), img=card.locator("img");
          assert.equal(await img.getAttribute("src"),"https://i.ytimg.com/vi/"+id+"/hqdefault.jpg");
          await img.scrollIntoViewIfNeeded();
          if (width===1024&&zoom===100) {
            // The official CDN may be unavailable to a test runner; a failed
            // external fetch is reported separately from responsive geometry.
            const ok=await img.evaluate(el=>Promise.race([el.decode().then(()=>true,()=>false),new Promise(resolve=>setTimeout(()=>resolve(false),5000))]));
            loaded.push({id,loaded:ok});
            await card.screenshot({path:`layout-evidence/pixie-workspace-reviewer-${index+1}-1024.png`});
          }
        }
        const ad=page.locator("#workspace-house-ad-example");
        await ad.locator("img").scrollIntoViewIfNeeded();
        await page.waitForFunction(()=>document.querySelector("#workspace-house-ad-example img").naturalWidth===960);
        if(width===1024&&zoom===100) await ad.screenshot({path:"layout-evidence/pixie-workspace-house-ad-1024.png"});
        if(width===390&&zoom===200) await cards.first().screenshot({path:"layout-evidence/pixie-workspace-mobile-large-text.png"});
        console.log("PASS "+label+" "+JSON.stringify({paired:result.cards.map(card=>card.paired),adPaired:result.ad.paired,officialCDN:loaded}));
        checks++;
        await page.close();
      }
    }
    // Learn a Cover uses the same reading roles, including instructional captions and lists.
    for (const width of [320,390,820,1024,1440]) {
      for (const zoom of [100,200]) {
        const page = await browser.newPage({viewport:{width,height:1000}});
        await page.route("**/*", route => route.request().url().startsWith(origin) && route.request().resourceType() !== "media" ? route.continue() : route.abort());
        assert.equal((await page.goto(origin + "/music/learn-a-cover/", {waitUntil:"domcontentloaded"})).status(),200);
        if (zoom !== 100) await page.addStyleTag({content:`html {font-size:${zoom}% !important}`});
        const cover = await page.evaluate(() => {
          const root=document.querySelector(".music-cover-reading");
          const sizes=selector=>[...root.querySelectorAll(selector)].map(el=>parseFloat(getComputedStyle(el).fontSize));
          const body=[...root.querySelectorAll("p:not(.eyebrow),li,figcaption,blockquote")];
          const controls=[...root.querySelectorAll(".button,.music-story-links a")];
          const title=root.querySelector("h1");
          const scale=el=>parseFloat(getComputedStyle(el).lineHeight)/parseFloat(getComputedStyle(el).fontSize);
          return {title:parseFloat(getComputedStyle(title).fontSize),body:Math.min(...body.map(el=>parseFloat(getComputedStyle(el).fontSize))),
            leading:Math.min(...body.map(scale)),subheading:Math.min(...sizes("h2")),controlSize:Math.min(...controls.map(el=>parseFloat(getComputedStyle(el).fontSize))),
            minTarget:Math.min(...controls.map(el=>el.getBoundingClientRect().height)),overflow:document.documentElement.scrollWidth>innerWidth+1,
            fits:[title,...body,...controls,...root.querySelectorAll("h2,h3,h4")].every(el=>el.scrollWidth<=el.clientWidth+2),
            styles:document.querySelectorAll('link[rel="stylesheet"]').length,video:!!root.querySelector("video[controls]"),embed:!!root.querySelector("iframe[title]"),
            jump:!!root.querySelector('a[href*="ren-tap-tap-revenge/lesson.html#mote-view"]')};
        });
        const label=`Learn a Cover ${width}px / ${zoom}%`;
        assert.ok(cover.title>=32*zoom/100&&cover.title<=48*zoom/100&&cover.body>=20*zoom/100&&cover.leading>=1.69&&cover.subheading>=24*zoom/100&&cover.controlSize>=18*zoom/100&&cover.minTarget>=48&&cover.fits&&!cover.overflow&&cover.styles===1&&cover.video&&cover.embed&&cover.jump,label+" "+JSON.stringify(cover));
        await page.getByRole("link",{name:/Try Falling Motes/}).focus();
        assert.ok(await page.getByRole("link",{name:/Try Falling Motes/}).evaluate(el=>el.matches(":focus")));
        if(width===820&&zoom===100) await page.locator("#rhythm-warmup").screenshot({path:"layout-evidence/learn-a-cover-tablet.png"});
        console.log("PASS "+label+" "+JSON.stringify(cover));
        checks++;
        await page.close();
      }
    }
    console.log(`Passed ${checks} editorial typography checks.`);
  } finally { await browser.close(); }
}
run().catch(error => { console.error(error); process.exitCode = 1; });
