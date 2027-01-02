/* eslint-disable @typescript-eslint/no-require-imports -- Playwright is installed outside this project by CI. */
const assert=require('node:assert/strict');
const { readFileSync }=require('node:fs');
const { chromium }=require('playwright');
const origin=process.env.PIF_TEST_ORIGIN||'http://127.0.0.1:4173';
const routes=[...readFileSync('out/sitemap.xml','utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>new URL(m[1]).pathname).concat('/tour-side-quests/');
async function run(){
 const browser=await chromium.launch({executablePath:process.env.PIF_CHROMIUM_PATH});
 try {
  let checks=0;
  for(const [width,zoom] of [[320,100],[768,100],[1440,100],[320,200],[768,200],[1440,200]]){
   const page=await browser.newPage({viewport:{width,height:960}});
   await page.route('**/*',r=>r.request().url().startsWith(origin)?r.continue():r.abort());
   const visit=async path=>{
     const response=await page.goto(origin+path,{waitUntil:'domcontentloaded'}); assert.equal(response.status(),200,path);
     await page.locator('.campaign-main-nav').waitFor();
     if(zoom!==100)await page.addStyleTag({content:`html{font-size:${zoom}% !important}`});
   };
   for(const path of routes){
     await visit(path);
     const nav=page.getByRole('navigation',{name:'Main navigation',exact:true});
     assert.equal(await nav.count(),1,path);
     assert.equal(await nav.getByRole('link',{name:'Search',exact:true}).getAttribute('href'),'/field-notes/#site-search',path);
     assert.equal(await page.locator('link[rel=stylesheet]').count(),1,path);
     assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),`${path} ${width}/${zoom} page overflow`);
     const articles=path.startsWith('/field-notes/')&&path.split('/').filter(Boolean).length===2&&path!=='/field-notes/media-resources/';
     const series=['/field-notes/reaction-economy/','/field-notes/the-gift-that-keeps-playing/','/field-notes/hip-hop-lives-beyond-the-feed/','/field-notes/one-billion-mission/'].includes(path);
     if(articles&&!series){
       const related=page.locator('#related-field-notes');
       assert.equal(await related.count(),1,path+' missing related footer');
       const links=await related.locator('li a').evaluateAll(els=>els.map(e=>e.getAttribute('href')));
       assert.equal(links.length,3,path+' recommendation count');
       assert.equal(new Set(links).size,3,path+' duplicate recommendations');
       assert.ok(links.every(link=>link!==path&&routes.includes(link)),path+' invalid or self recommendation');
     }

   }
   await visit('/');
   assert.equal(await page.locator('.hero .button.primary').count(),1);
   assert.ok(await page.evaluate(()=>document.querySelector('#tour').getBoundingClientRect().top < document.querySelector('#pilot').getBoundingClientRect().top));
   assert.ok(await page.locator('main a[href="/playtest/#founding-roundtable"]').count()>=1);
   await visit('/playtest/');
   assert.equal(await page.locator('#founding-roundtable').count(),1);
   assert.equal(await page.locator('#portable-content').count(),1);
   assert.equal(await page.locator('#build-credits').count(),1);
   assert.ok(await page.evaluate(()=>document.querySelector('#founding-roundtable').getBoundingClientRect().top < document.querySelector('#host').getBoundingClientRect().top));
   assert.ok(await page.locator('section[aria-labelledby="founding-roundtable"]').innerText().then(s=>s.includes('participants are not confirmed')&&s.includes('will not harvest or share a contact list')));
   assert.equal(await page.locator('section[aria-labelledby="build-credits"] .route-card').count(),6);
   assert.ok(await page.locator('section[aria-labelledby="build-credits"] a[href="https://gamexcel.gg/"]').count()>=1);
   await page.locator('section[aria-labelledby="founding-roundtable"] img').scrollIntoViewIfNeeded();
   await page.locator('section[aria-labelledby="founding-roundtable"] img').evaluate(img=>img.decode());
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
   await visit('/');
   const menu=page.getByRole('navigation',{name:'Main navigation'});
   await menu.getByText('Music',{exact:true}).focus();
   await menu.getByText('Music',{exact:true}).press('Enter');
   assert.ok(await menu.getByRole('link',{name:'Learn a cover'}).isVisible());
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
   await menu.getByText('Music',{exact:true}).press('Escape');
   assert.equal(await menu.getByRole('link',{name:'Learn a cover'}).isVisible(),false);
   await menu.getByRole('link',{name:'Search',exact:true}).click();
   await page.waitForURL('**/field-notes/#site-search');
   const input=page.getByRole('searchbox',{name:'Search the site'}); await input.fill('reactor Brighton');
   const matches=page.locator('.site-search-results');
   await matches.getByRole('link',{name:'The Gift That Keeps Playing — From Wembley to Brighton'}).waitFor();
   assert.ok(await page.getByRole('status').count()>=1);
   await input.fill('Creator Readiness 2027'); await matches.getByRole('link',{name:'Creator Readiness 2027',exact:true}).waitFor();
   await matches.getByRole('link',{name:'Creator Readiness 2027',exact:true}).click();
   await page.waitForURL('**/creator-readiness/');
   assert.equal(await page.locator('main .button.primary').count(),1);
   assert.ok(await page.getByRole('link',{name:/GET THE FREE EDITABLE GIFT KIT/}).isVisible());
   const giftKit=await page.request.get(origin+'/downloads/creator-readiness-gift-kit.md');
   assert.equal(giftKit.status(),200);
   assert.match(await giftKit.text(),/No obligation to reply, endorse or buy/);
   assert.equal(await page.locator('.creator-gift-path li').count(),3);
   assert.ok(await page.locator('main a[href="/field-notes/one-billion-mission/#reactor-service-fees"]').isVisible());
   assert.ok(await page.locator('main a[href="/adventure/atlas/#webbys-world"]').isVisible());
   assert.ok(await page.locator('main a[href="https://webbys.world/"]').isVisible());
   assert.equal(await page.locator('main form').count(),0);
   const spark = page.locator('#self-serve-spark');
   const walkthrough = spark.getByText('Start the optional walkthrough',{exact:true});
   assert.equal(await spark.locator('details').getAttribute('open'),null);
   await walkthrough.focus();
   await walkthrough.press('Enter');
   assert.ok(await spark.getByLabel('What would be useful to you right now?').isVisible());
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'Spark open reflow');
   const localMarker = 'SPARK-LOCAL-ONLY-CHECK';
   const leaked=[];
   const checkLeak=r=>{if((r.url()+(r.postData()||'')).includes(localMarker))leaked.push(r.url());};
   page.on('request',checkLeak);
   await spark.getByLabel('What would be useful to you right now?').selectOption('Prepare accessible, publishable materials');
   await spark.getByLabel('Describe one thing you already have (optional)').fill(localMarker);
   await spark.getByLabel('What could you complete with what you have?').fill('Prepare an accessible export');
   await spark.getByRole('checkbox',{name:'Clear service or purpose'}).check();
   await spark.getByRole('button',{name:'Generate my working brief'}).click();
   const brief=spark.getByLabel('Working brief (select to copy manually)');
   assert.match(await brief.inputValue(),/SPARK-LOCAL-ONLY-CHECK/);
   assert.match(await brief.inputValue(),/1 \/ 6/);
   assert.ok(await spark.getByRole('link',{name:'Optional: open an email inquiry'}).isVisible());
   assert.equal(await spark.getByRole('link',{name:'Optional: open an email inquiry'}).getAttribute('href'),'mailto:questions@loptrlab.com?subject=Creator%20Readiness%20inquiry');
   assert.ok(await page.evaluate(()=>!(JSON.stringify(localStorage)+JSON.stringify(sessionStorage)+location.href).includes('SPARK-LOCAL-ONLY-CHECK')));
   const downloadPromise=page.waitForEvent('download');
   await spark.getByRole('button',{name:'Download editable brief'}).click();
   const download=await downloadPromise;
   assert.equal(download.suggestedFilename(),'my-creator-spark-brief.txt');
   assert.match(readFileSync(await download.path(),'utf8'),/SPARK-LOCAL-ONLY-CHECK/);
   assert.equal(leaked.length,0,'Spark answers leaked in a request');
   page.off('request',checkLeak);
   await spark.getByRole('button',{name:'Clear Spark'}).click();
   assert.equal(await spark.getByLabel('Describe one thing you already have (optional)').inputValue(),'');
   assert.equal(await brief.count(),0);
   await spark.getByRole('button',{name:'Generate my working brief'}).click();
   assert.match(await brief.inputValue(),/0 \/ 6/);
   assert.equal(await page.locator('main .button.primary').count(),1);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'Spark result reflow');
   await spark.getByLabel('Describe one thing you already have (optional)').fill('REFRESH-CLEAR-CHECK');
   await page.reload({waitUntil:'domcontentloaded'});
   assert.equal(await spark.locator('details').getAttribute('open'),null);
   await walkthrough.click();
   assert.equal(await spark.getByLabel('Describe one thing you already have (optional)').inputValue(),'');
   await spark.getByLabel('Describe one thing you already have (optional)').fill('STOP-CLEAR-CHECK');
   await spark.getByRole('button',{name:'Stop and clear walkthrough'}).focus();
   await page.keyboard.press('Enter');
   assert.equal(await spark.locator('details').getAttribute('open'),null);
   assert.ok(await walkthrough.evaluate(el=>document.activeElement===el));
   assert.equal(await spark.getByRole('link',{name:'Return to Creator Readiness overview and free gift kit'}).getAttribute('href'),'#readiness-overview');
   assert.equal(await spark.getByRole('link',{name:'Skip to optional service pathways'}).getAttribute('href'),'#service-path');
   await walkthrough.press('Enter');
   assert.equal(await spark.getByLabel('Describe one thing you already have (optional)').inputValue(),'');


   await visit('/field-notes/#site-search');
   await input.fill('Dallas XY'); await matches.getByRole('link',{name:'From Character to Commerce: The Dallas XY Experiment',exact:true}).waitFor();
   const recent = page.locator('#recent-updates');
   assert.equal(await recent.count(),1,'Recent public project links missing');
   assert.equal(await recent.getByRole('link').count(),6);
   assert.equal(await recent.getByRole('link',{name:/Credit Is Not Proximity/}).getAttribute('href'),'/field-notes/credit-is-not-proximity/');
   await input.fill('KayKore'); await matches.getByRole('link',{name:'Credit Is Not Proximity',exact:true}).waitFor();
   await input.fill('Doechii'); await matches.getByRole('link',{name:'All Hail the Swamp Princess',exact:true}).waitFor();
   await visit('/field-notes/all-hail-the-swamp-princess/');
   assert.equal(await page.locator('#sterling-welcome').count(),1);
   const sterlingPortrait=page.locator('#sterling-introduction > figure img');
   assert.equal(await sterlingPortrait.getAttribute('src'),'/images/club-cotton-sterling-portrait.webp');
   await sterlingPortrait.scrollIntoViewIfNeeded();
   assert.deepEqual(await sterlingPortrait.evaluate(async img=>{await img.decode();return [img.naturalWidth,img.naturalHeight]}),[1024,1536]);
   if(width>=1280&&zoom===100){
     const spread=await page.locator('article.editorial-spread').boundingBox();
     const copy=await page.locator('#sterling-introduction > div').boundingBox();
     const portrait=await sterlingPortrait.boundingBox();
     assert.ok(spread.width>=1050,'desktop should have a full editorial spread');
     assert.ok(portrait.x>=copy.x+copy.width&&portrait.width>=280,'Sterling portrait should sit beside the narration at desktop scale');
   }
   assert.equal(await page.locator('#career-gallery img').count(),4);
   assert.equal(await page.getByRole('link',{name:'Purchase her music · Capitol Store'}).getAttribute('href'),'https://shop.capitolmusic.com/collections/doechii');
   assert.equal(await page.locator('#collaborations h3').count(),6);
   assert.equal(await page.locator('#reaction-accountability li').count(),4);
   for(const [selector,id] of [['#sterling-introduction','lZaHvDpctPU'],['#collaborations','AcIqoSLeATs']]){
     const external=page.locator(selector+' [data-official-video="'+id+'"]');
     assert.equal(await external.count(),1);\n     if(width>=1280&&zoom===100){const frame=await external.locator(".music-video-frame").boundingBox();assert.ok(frame.width<=385&&frame.width>=300,"Compact player at desktop width");}
     const trigger=external.getByRole('button',{name:/Load /});
     assert.equal(await trigger.locator('img').getAttribute('src'),'https://i.ytimg.com/vi/'+id+'/maxresdefault.jpg');
     assert.equal(await external.locator('iframe').count(),0);
     await trigger.click();
     assert.equal(await external.locator('iframe').getAttribute('src'),'https://www.youtube-nocookie.com/embed/'+id);
     await external.getByRole('button',{name:'Close external video'}).click();
     assert.equal(await external.locator('iframe').count(),0);
     assert.ok(await trigger.evaluate(el=>el===document.activeElement));
   }
   if(width>=1280&&zoom===100){
     const pair=await page.locator('#collaborations .editorial-card').all();
     assert.equal(pair.length,6);
     const penultimate=await pair[4].boundingBox(),last=await pair[5].boundingBox();
     assert.ok(Math.abs(penultimate.y-last.y)<=2&&last.x>penultimate.x,'Last collaboration and Nosebleeds share a balanced desktop row');
   }
   const journey=page.locator('#journey');
   await journey.getByRole('button',{name:/Begin in 2022/}).click();
   assert.match(await journey.locator('#journey-scene-title').innerText(),/2022/);
   await journey.getByRole('button',{name:/Continue to 2024/}).click();
   await journey.getByRole('button',{name:/Continue to 2025/}).click();
   await journey.getByRole('button',{name:/Continue to 2026/}).click();
   await journey.getByRole('button',{name:/Continue to 2027/}).click();
   await journey.getByRole('button',{name:/Choose a five-minute action/}).click();
   assert.match(await journey.locator('#journey-scene-title').innerText(),/15 for 5/);
   await journey.getByRole('button',{name:'Previous stop'}).click();
   assert.match(await journey.locator('#journey-scene-title').innerText(),/2027/);
   await journey.getByRole('button',{name:'Restart journey'}).click();
   assert.match(await journey.locator('#journey-scene-title').innerText(),/Sterling/);
   assert.equal(await page.locator('#rights').count(),1);
   const kitDownload=page.getByRole('link',{name:'Download the character kit (PDF)'});
   assert.equal(await kitDownload.getAttribute('href'),'/downloads/all-hail-the-swamp-princess.pdf');
   assert.notEqual(await kitDownload.getAttribute('download'),null);
   assert.ok((await page.request.get(origin+'/downloads/all-hail-the-swamp-princess.pdf')).ok());
   for (const pic of await page.locator('article img[src^="/images/swamp-princess-"]').all()){
     await pic.scrollIntoViewIfNeeded(); await pic.evaluate(img=>img.decode());
   }
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
   await visit('/field-notes/credit-is-not-proximity/');
   const kaylaPortrait = page.locator('#kayla-portrait img');
   assert.equal(await kaylaPortrait.getAttribute('src'),'https://i.scdn.co/image/ab6761610000e5eba41cfb85251a8fabc8227339');
   assert.equal(await kaylaPortrait.getAttribute('width'),'640'); assert.equal(await kaylaPortrait.getAttribute('height'),'640');
   const kaylaSocials=page.locator('#kayla-socials a');
   assert.deepEqual(await kaylaSocials.evaluateAll(els=>els.map(e=>[e.textContent.trim(),e.getAttribute('href')])),[['Instagram','https://instagram.com/ikaylag'],['TikTok','https://tiktok.com/@kaykoree'],['YouTube','https://www.youtube.com/@kaylag'],['Spotify','https://open.spotify.com/artist/70a2f8eEAvvtz3uLxq35CL'],['KayKore shop','https://kaykore.com/'],['All official links','https://linktr.ee/kaykore']]);
   assert.ok(await kaylaSocials.evaluateAll(els=>els.every(e=>e.getBoundingClientRect().height>=44)),'All social destinations have a usable hit target');
   const kaylaGallery = page.locator('#kayla-work-gallery');
   const kaylaPhotos=await kaylaGallery.locator('img').evaluateAll(els=>els.map(e=>[e.getAttribute('width'),e.getAttribute('height'),e.getAttribute('src')]));
   assert.deepEqual(kaylaPhotos,[['1280','720','https://i.ytimg.com/vi/JMwl0VkKKf4/maxresdefault.jpg'],['1280','720','https://i.ytimg.com/vi/H1nMbfsN2h4/maxresdefault.jpg']]);
   assert.equal(await page.locator('#kayla-press li').count(),3);
   if(width>=768&&zoom===100){
     const cards=await kaylaGallery.locator('.kayla-work-card').evaluateAll(els=>els.map(e=>{const b=e.getBoundingClientRect(),a=e.querySelector('.kayla-work-action').getBoundingClientRect();return [b.top,b.width,a.bottom];}));
     assert.ok(Math.abs(cards[0][0]-cards[1][0])<2&&Math.abs(cards[0][1]-cards[1][1])<2&&Math.abs(cards[0][2]-cards[1][2])<2,'Balanced gallery cards and action alignment');
   }
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),`Kayla artist spotlight overflow ${width}/${zoom}`);
   assert.equal(await page.locator('main iframe').count(),0,'No autoplay or embedded music');
   await visit('/field-notes/#site-search');
   assert.equal(await recent.getByRole('link',{name:/Read the new project revival section/}).getAttribute('href'),'/field-notes/from-character-to-commerce/#project-revival');
   await input.fill('Tollkeeper'); await matches.getByRole('link',{name:'Sewers & Shadows — Project Revival',exact:true}).waitFor();
   assert.equal(await matches.getByRole('link',{name:'Sewers & Shadows — Project Revival',exact:true}).getAttribute('href'),'/field-notes/from-character-to-commerce/#project-revival');
   await input.fill('Croatia Ninth Key'); await matches.getByRole('link',{name:'Access Across Borders: Croatia to Ninth Key',exact:true}).waitFor();
   await input.fill('Kaepernick Know Your Rights'); await matches.getByRole('link',{name:'What We Do With Influence: Colin Kaepernick and Know Your Rights Camp',exact:true}).waitFor();
   await input.fill('Fate Condensed'); await matches.getByRole('link',{name:'Who Gets to Steer? Choosing an Open Rules Foundation',exact:true}).waitFor();
   await input.fill('creative judgment'); await matches.getByRole('link',{name:'Taste Is Knowing When to Stop',exact:true}).waitFor();
   await input.fill('Sophia Stewart'); await matches.getByRole('link',{name:'There Can Be More Than One: A Name Is Not a Monopoly',exact:true}).waitFor();
   await input.fill('Mayhem On Air action plan'); await matches.getByRole('link',{name:"Mayhem On Air: Where’s the Action Plan?",exact:true}).waitFor();
   await input.fill('Wembley'); assert.ok(await matches.getByRole('link',{name:'Road to Wembley',exact:true}).isVisible());
   await input.fill('zzzznoresults'); assert.ok(await page.getByText('No results. Try another word, or browse the complete Field Notes collection below.').isVisible());
   await page.getByRole('button',{name:'Clear search'}).click(); assert.equal(await input.inputValue(),'');
   assert.equal(await page.locator('.reaction-series li').count(),6);
   assert.ok(await page.evaluate(()=>document.querySelector('#all-field-notes-title').getBoundingClientRect().top < document.querySelector('#featured-artist').getBoundingClientRect().top));
   await page.locator('.reaction-series').getByRole('link',{name:'The Reaction Economy',exact:true}).click();
   await page.waitForURL('**/field-notes/reaction-economy/');
   assert.equal(await page.locator('.reaction-series a[aria-current=page]').count(),1);
   await page.locator('.reaction-series').getByRole('link',{name:'The Gift That Keeps Playing'}).click();
   await page.waitForURL('**/field-notes/the-gift-that-keeps-playing/');
   assert.equal(await page.locator('.reaction-series a[aria-current=page]').count(),1);
   await page.locator('.reaction-series').getByRole('link',{name:'Hip Hop Lives Beyond the Feed'}).click();
   await page.waitForURL('**/field-notes/hip-hop-lives-beyond-the-feed/');
   assert.equal(await page.locator('.reaction-series a[aria-current=page]').count(),1);
   const sample=page.locator('a[download][href="/downloads/from-the-village-90-day-creator-growth-plan.pdf"]').first();
   assert.ok(await sample.isVisible(),'Sample plan download missing');
   const pdf=await page.request.get(origin+'/downloads/from-the-village-90-day-creator-growth-plan.pdf');
   assert.equal(pdf.status(),200,'Sample plan download unavailable');
   assert.equal((await pdf.body()).subarray(0,4).toString(),'%PDF','Sample plan must be a PDF');
   assert.equal(((await pdf.body()).toString('latin1').match(/\/Type\s*\/Page\b/g)||[]).length,13,'Operating plan must include both new handoff pages');

   for(const [path,magic] of [['/downloads/scru-face-jean-sample-press-kit.pdf','%PDF'],['/downloads/from-the-village-design-prompts.txt','FROM THE VILLAGE'],['/downloads/from-the-village-sales-targets.csv','Scenario (illustrative'],['/downloads/from-the-village-design-evolution-prompt.txt','FROM THE VILLAGE / DESIGN EVOLUTION']]){
     assert.ok(await page.locator('a[download][href="'+path+'"]').first().isVisible(),path);
     const asset=await page.request.get(origin+path);
     assert.equal(asset.status(),200,path);
     assert.ok((await asset.body()).toString().startsWith(path.endsWith('.csv')?'"'+magic:magic),path);
   }
   const proofPath='/images/from-the-village-concept-proof.jpg';
   assert.ok(await page.locator('section[aria-labelledby=compare-designs] a[download][href="'+proofPath+'"]').isVisible());
   assert.ok(await page.locator('section[aria-labelledby=sample-download] a[download][href="'+proofPath+'"]').isVisible());
   const proof=await page.request.get(origin+proofPath); assert.equal(proof.status(),200);
   assert.equal((await proof.body()).subarray(0,2).toString('hex'),'ffd8');
   const evolution='/images/from-the-village-design-evolution.jpg';
   assert.ok(await page.locator('a[download][href="'+evolution+'"]').first().isVisible());
   const newProof=await page.request.get(origin+evolution);assert.equal(newProof.status(),200);
   assert.equal((await newProof.body()).subarray(0,2).toString('hex'),'ffd8');
   assert.equal(await page.locator('#design-evolution').count(),1);
   assert.equal(await page.locator('#compare-designs').count(),1,'comparison leads the article');
   assert.equal(await page.locator('section[aria-labelledby=compare-designs] figure img').count(),2);
   assert.ok(await page.evaluate(()=>document.querySelector('#compare-designs').getBoundingClientRect().top < document.querySelector('#the-creator').getBoundingClientRect().top),'Visual comparison must precede analysis');


   for(const id of ['sales-targets','artist-positioning','media-appearances','sample-download'])assert.equal(await page.locator('#'+id).count(),1,id);

   await visit('/field-notes/from-character-to-commerce/');
   for(const id of ['commercial-boundary','dallas-artist','what-exists','rollout','game-expands-the-concept','homage-and-rights','project-revival','service-origin'])assert.equal(await page.locator('#'+id).count(),1,id);
   assert.equal(await page.locator('article figure img').count(),6);
   for(const source of ['ugc.production.linktr.ee','i.ytimg.com/vi/eBwec9gtuCI','ceo.loptrlab.com/sewers-and-shadows-bot/story-art/derry-arrival.webp']){
     const image=page.locator('article figure img[src*="'+source+'"]');
     assert.equal(await image.count(),1,source);
     assert.ok((await image.getAttribute('alt')).length>20,source+' must have descriptive alt text');
     assert.ok(await image.isVisible(),source);
   }
   assert.ok(await page.getByRole('link',{name:'VIEW THE SEPARATE HISTORICAL FAN DEMO'}).isVisible());
   const revival=page.locator('#project-revival');
   assert.ok(await revival.isVisible());
   const art=revival.locator('img[src="/images/tollkeeper-shadow-host.webp"]');
   await art.scrollIntoViewIfNeeded();
   await page.waitForFunction(()=>document.querySelector('#project-revival img')?.naturalWidth>0);
   assert.ok((await art.getAttribute('alt')).includes('Original illustrated design sheet'));
   assert.ok(await revival.getByText('Vertical slice:',{exact:true}).isVisible());
   assert.ok(await revival.getByText('Custom revival:',{exact:true}).isVisible());
   assert.ok(await page.locator('aside[aria-labelledby=commercial-boundary]').getByText(/no clearance from Stephen King/).isVisible());
   assert.equal(await page.locator('article a[href="https://www.daddyslittlemortis.com/shop/dallas-xy"]').count(),0);
   assert.ok(await revival.getByRole('link',{name:'Creator Readiness gift kit and Spark'}).isVisible());
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'revival demo must reflow');
   assert.equal(await page.locator('.reaction-series').count(),0);
   assert.ok(await page.locator('article a[href="/field-notes/one-billion-mission/#reactor-service-fees"]').first().isVisible());
   await visit('/field-notes/what-we-do-with-influence/');
   assert.equal(await page.locator('article figure img').count(),1);
   const portrait=await page.locator('.editorial-portrait-spotlight').evaluate(el=>{
     const text=el.querySelector(':scope > div').getBoundingClientRect();
     const photo=el.querySelector(':scope > figure').getBoundingClientRect();
     return {textTop:text.top,textEnd:text.right,textBottom:text.bottom,photoTop:photo.top,photoLeft:photo.left};
   });
   if(zoom===100&&width>=768){
     assert.ok(Math.abs(portrait.photoTop-portrait.textTop)<3 && portrait.photoLeft>=portrait.textEnd, 'Portrait must sit upper right at tablet and desktop widths');
   }else{
     assert.ok(portrait.photoTop>=portrait.textBottom-2,'Portrait must reflow below text at narrow/enlarged widths');
   }

   assert.ok((await page.locator('article figure img').getAttribute('alt')).length>20);
   assert.equal(await page.locator('article a[href="https://bsky.app/profile/ibloud.xyz/post/3mukcyprxec2k"]').count(),1);
   assert.equal(await page.locator('.reaction-series').count(),0);
   await visit('/field-notes/the-science-of-wonder/');
   for(const id of ['music-to-science','women-in-science','symbol-and-evidence','play-the-question','connect-the-evidence','evergreen-creative-work','startalk-question']) assert.equal(await page.locator('#'+id).count(),1,id);
   const scully=page.locator('#scully-effect-video');
   const scullyButton=scully.getByRole('button',{name:'Load BrainCraft: How Dana Scully Changed Science (PBS)'});
   assert.ok(await scullyButton.isVisible(),'PBS video thumbnail and control visible');
   assert.equal(await scully.locator('iframe').count(),0,'no third-party video request before user chooses load');
   assert.ok((await scully.locator('img').getAttribute('alt')).includes('Dana Scully'));
   assert.ok(await scully.getByRole('link',{name:'Watch on PBS or choose its Transcript tab'}).isVisible());
   await scullyButton.focus(); await scullyButton.press('Enter');
   const scullyFrame=scully.locator('iframe');
   assert.equal(await scullyFrame.getAttribute('src'),'https://player.pbs.org/viralplayer/3018029417/');
   assert.equal(await scullyFrame.getAttribute('title'),'BrainCraft: How Dana Scully Changed Science (PBS)');
   assert.ok(!(await scullyFrame.getAttribute('allow')).includes('autoplay'));
   await scully.getByRole('button',{name:'Close external video'}).click();
   assert.equal(await scully.locator('iframe').count(),0);
   assert.ok(await scullyButton.isVisible());
   const specimen=page.locator('article figure img[src*="Adenium_obesum_-_Marie_Selby_Botanical_Gardens"]');
   assert.equal(await specimen.count(),1,'CC0 botanical specimen used once');
   assert.ok((await specimen.getAttribute('alt')).length>20);
   assert.ok(await page.getByRole('link',{name:'TRY THE FREE 15-MINUTE CHALLENGE'}).isVisible());
   assert.equal(await page.locator('article > #related-field-notes').count(),1);
   assert.ok(await page.evaluate(()=>document.querySelector('article > #related-field-notes')===document.querySelector('article').lastElementChild),'Field Note 042 onward reading at end');
   assert.equal(await page.locator('.reaction-series').count(),0);
   await visit('/field-notes/taste-is-knowing-when-to-stop/');
   const phuck=page.locator('header figure img[src="/images/phuck-buddy-christ-homage.webp"]');
   assert.equal(await phuck.count(),1,'one original Phuck concept');
   assert.ok(await phuck.isVisible());
   assert.ok((await phuck.getAttribute('alt')).length>20);
   await phuck.scrollIntoViewIfNeeded();
   await phuck.evaluate(img=>img.decode());
   assert.ok(await page.locator('a[href="https://jayandsilentbob.com/collections/buddy-christ"]').isVisible());
   assert.ok(await page.locator('a[href="https://www.youtube.com/shorts/kPShlCGysM4"]').isVisible());
   for(const [id,title,src] of [['affleck-interview','Ben Affleck on How AI Will Change Movies','https://www.youtube-nocookie.com/embed/ILLlsADWyK0?start=1955'],['smith-prince-interview','In Memory of Prince with Kevin Smith','https://www.youtube-nocookie.com/embed/kW5oQigsZbw']]){
     const figure=page.locator('#'+id);
     const opener=figure.getByRole('button',{name:'Load '+title,exact:true});
     assert.ok(await opener.isVisible());
     assert.equal(await figure.locator('iframe').count(),0);
     await opener.focus(); await opener.press('Enter');
     assert.equal(await figure.locator('iframe').getAttribute('src'),src);
     assert.equal(await figure.locator('iframe').getAttribute('title'),title);
     assert.ok(!(await figure.locator('iframe').getAttribute('allow')).includes('autoplay'));
     await figure.getByRole('button',{name:'Close external video'}).click();
     assert.equal(await figure.locator('iframe').count(),0);
     assert.ok(await opener.isVisible());
   }
   assert.ok(await page.evaluate(()=>document.querySelector('article > #related-field-notes')===document.querySelector('article').lastElementChild),'Field Note 043 onward reading at end');
   await visit('/field-notes/mayhem-on-air-action-plan/');
   const mayhemArtwork=page.locator('header figure img[src="/images/mayhem-on-air-action-plan.webp"]');
   assert.equal(await mayhemArtwork.count(),1,'one original Mayhem concept');
   assert.ok(await mayhemArtwork.isVisible());
   assert.ok((await mayhemArtwork.getAttribute('alt')).includes('Where’s the action plan?'));
   await mayhemArtwork.scrollIntoViewIfNeeded();
   await mayhemArtwork.evaluate(img=>img.decode());
   assert.ok(await page.getByRole('link',{name:'EXPLORE 15 FOR 5 ↗'}).isVisible());
   assert.ok(await page.getByRole('link',{name:'OPEN THE COMMUNITY HOST KIT ↗'}).isVisible());
   assert.equal(await page.locator('a[href="/#15-for-5"]').count()>0,true);
   assert.equal(await page.locator('a[href="https://duet.loptrlab.com/break/community-host-kit.html"]').count(),1);
   assert.ok(await page.getByText('Captain Clout is a fictional caricature',{exact:false}).isVisible());
   assert.ok(await page.evaluate(()=>document.querySelector('article > #related-field-notes')===document.querySelector('article').lastElementChild),'Field Note 044 onward reading at end');
   await visit('/field-notes/who-gets-to-steer/');
   for(const id of ['what-works','why-fate','bridge-systems','historical-references','accessibility','rights-and-commercial']) assert.equal(await page.locator('#'+id).count(),1,id);
   const bridgeImage=page.locator('article figure img[src="https://loptrlab.com/assets/50-ways/nebuchadnezzar-bridge.webp"]');
   assert.equal(await bridgeImage.count(),1,'Existing art reused once');
   assert.ok((await bridgeImage.getAttribute('alt')).length>20);
   assert.ok(await page.getByRole('link',{name:'TRY THE FREE BROWSER STORY'}).isVisible());
   assert.ok(await page.locator('article a[href="https://faterpg.com/official-licensing-fate/cc"]').isVisible());
   assert.equal(await page.locator('.reaction-series').count(),0);
   await visit('/field-notes/one-billion-mission/');
   assert.ok(await page.locator('#community-impact-case').isVisible());
   assert.ok(await page.locator('#community-impact-case ~ *').count()>0);
   assert.equal(await page.locator('#reactor-service-fees').count(),1);
   assert.ok(await page.locator('a[href="/field-notes/hip-hop-lives-beyond-the-feed/#sample-download"]').isVisible());
   await visit('/field-notes/reaction-economy/');
   assert.equal(await page.locator('#reactor-dossiers').count(),1);
   await visit('/field-notes/hip-hop-lives-beyond-the-feed/');
   assert.equal(await page.locator('#speaker-opportunities').count(),1);
   for(const path of ['/field-notes/reaction-economy/','/field-notes/the-gift-that-keeps-playing/','/field-notes/hip-hop-lives-beyond-the-feed/','/field-notes/one-billion-mission/']){
     await visit(path);
     assert.equal(await page.locator('article > .reaction-series').count(),1,path);
     assert.equal(await page.locator('article > .reaction-series li').count(),6,path);
     assert.equal(await page.locator('article > .reaction-series a[aria-current=page]').count(),1,path);
     assert.ok(await page.evaluate(()=>document.querySelector('article > .reaction-series')===document.querySelector('article').lastElementChild),path+' series links must appear at article end');
   }

   await visit('/adventure/');
   assert.ok(await page.evaluate(()=>document.querySelector('#make-an-adventure').getBoundingClientRect().top < document.querySelector('#existing-adventures').getBoundingClientRect().top && document.querySelector('#existing-adventures').getBoundingClientRect().top < document.querySelector('#find-leah').getBoundingClientRect().top));
   assert.ok(await page.locator('#make-an-adventure input').count()>0);
   await page.getByRole('link',{name:'Croatia to Ninth Key · international access guide'}).click();
   await page.waitForURL('**/field-notes/access-across-borders/');
   assert.ok(await page.locator('#ninth-key').isVisible());
   await page.getByRole('link',{name:'BUILD YOUR TRAVEL PLAN'}).click();
   await page.waitForURL(url=>url.pathname==='/adventure/'&&url.searchParams.get('template')==='international-concert'&&url.searchParams.get('artist')==='Ninth Key'&&url.hash==='#make-an-adventure');
   if(zoom!==100)await page.addStyleTag({content:`html{font-size:${zoom}% !important}`});
   const prompt=page.getByRole('textbox',{name:'Generated adventure prompt'});
   await page.waitForFunction(()=>document.querySelector('textarea[aria-label="Generated adventure prompt"]').value.includes('International travel checklist'));
   assert.ok((await prompt.inputValue()).includes('Ninth Key'));
   assert.ok((await prompt.inputValue()).includes('Zagreb, Croatia to Brooklyn, NY'));
   assert.ok((await prompt.inputValue()).includes('confirmed / needs verification / Plan B'));
   assert.ok(await page.getByRole('link',{name:'Read the Croatia to Ninth Key example'}).isVisible());
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
   console.log(`Navigation, search, series and builder passed ${width}px/${zoom}% (${routes.length} main-navigation checks)`);
   checks+=routes.length;
   await page.close();
  }
  console.log(`Discovery flow: ${checks} canonical/alias route and width checks; six functional journeys.`);
 }finally{await browser.close();}
}
run().catch(e=>{console.error(e);process.exitCode=1;});
