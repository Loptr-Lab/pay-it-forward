/* eslint-disable @typescript-eslint/no-require-imports -- Playwright is installed by CI. */
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { chromium } = require('playwright');
const origin = process.env.PIF_TEST_ORIGIN || 'http://127.0.0.1:4173';
// Every canonical static route plus the intentional alias, not a sample of articles.
const paths = [...readFileSync('out/sitemap.xml','utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(m[1]).pathname);
paths.push('/tour-side-quests/');
const sizes = [[320,100],[820,100],[1440,100],[320,200],[820,200],[1440,200]];
async function run() {
 const browser = await chromium.launch({ executablePath:process.env.PIF_CHROMIUM_PATH });
 const failures=[]; let checks=0, elements=0;
 try {
  for(const [width,zoom] of sizes){
   const page = await browser.newPage({viewport:{width,height:1000}});
   await page.route('**/*', r => r.request().url().startsWith(origin) ? r.continue() : r.abort());
   for(const path of paths){
    const label=`${path} · ${width}px · ${zoom}%`;
    assert.equal((await page.goto(origin+path,{waitUntil:'domcontentloaded'})).status(),200,label);
    if(zoom!==100) await page.addStyleTag({content:`html { font-size:${zoom}% !important; }`});
    const measured=await page.evaluate(({zoom})=>{
      const visible=e=>!!(e.offsetWidth||e.offsetHeight||e.getClientRects().length);
      // Nav, compact eyebrow labels and input controls have separate roles; disclosures,
      // route addresses, captions, story copy and all resource/list prose remain included.
      const nodes=[...document.querySelectorAll('main :is(p,li,figcaption,blockquote,dd,dt,summary,td,th)')]
        .filter(e=>visible(e)&&e.innerText.trim()&&!e.closest('nav, footer, [role=navigation], button, label, .eyebrow'));
      const tiny=nodes.filter(e=>parseFloat(getComputedStyle(e).fontSize)<20*zoom/100-.1).map(e=>({text:e.innerText.trim().slice(0,90),size:getComputedStyle(e).fontSize}));
      const clipped=nodes.filter(e=>e.scrollWidth>e.clientWidth+2).map(e=>e.innerText.trim().slice(0,90));
      return {count:nodes.length,tiny,clipped,overflow:document.documentElement.scrollWidth>innerWidth+2,styles:document.querySelectorAll('link[rel=stylesheet]').length};
    },{zoom});
    elements+=measured.count;checks++;
    if(measured.tiny.length||measured.clipped.length||measured.overflow||measured.styles!==1) failures.push({label,...measured});
   }
   await page.close();
  }
 } finally { await browser.close(); }
 assert.equal(failures.length,0,JSON.stringify(failures,null,2));
 console.log(`Site-wide reading geometry: ${checks} route/viewport/text-size checks, ${elements} visible reading elements; one shared stylesheet per route.`);
}
run().catch(e=>{console.error(e);process.exitCode=1;});
