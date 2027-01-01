// Verify the public release after GitHub Pages publishes. This does not change
// any site or fetch playable media, and cannot mistake a preview for production.
import assert from 'node:assert/strict';
const base = 'https://playitforward.loptrlab.com';
const articlePath = '/field-notes/credit-is-not-proximity/';
const media = [
  base + '/images/her-story-her-choice.webp',
  'https://i.scdn.co/image/ab6761610000e5eba41cfb85251a8fabc8227339',
  'https://i.ytimg.com/vi/JMwl0VkKKf4/maxresdefault.jpg',
  'https://i.ytimg.com/vi/H1nMbfsN2h4/maxresdefault.jpg',
];
async function get(url) {
  const result = await fetch(url, {headers:{'Cache-Control':'no-cache'}, signal:AbortSignal.timeout(20000)});
  assert.equal(result.status, 200, `Public URL did not return 200: ${url}`);
  return result;
}
async function check() {
  const [index, article, rss, sitemap] = await Promise.all(['/field-notes/',articlePath,'/field-notes/feed.xml','/sitemap.xml'].map(async path=>(await get(base+path)).text()));
  assert(index.includes('id="recent-updates"') && index.includes(articlePath), 'Published Field Notes navigation missing');
  for(const id of ['look-at-the-work','kayla-portrait','kayla-socials','kayla-work-gallery','kayla-press','related-field-notes']) assert(article.includes(`id="${id}"`), `Published artist section missing: ${id}`);
  for(const href of ['https://instagram.com/ikaylag','https://tiktok.com/@kaykoree','https://www.youtube.com/@kaylag','https://open.spotify.com/artist/70a2f8eEAvvtz3uLxq35CL','https://kaykore.com/','https://linktr.ee/kaykore']) assert(article.includes(href), `Official artist link missing: ${href}`);
  assert(rss.includes(articlePath) && sitemap.includes(articlePath), 'Public RSS or sitemap missing editorial');
  assert(!article.includes('The Resonant') && !article.includes('Goldy'), 'Private character names found on public page');
  for(const url of media) {
    const source = url.startsWith(base) ? url.slice(base.length):url;
    assert(article.includes(source), `Image missing from the published page: ${source}`);
    const response = await get(url);
    assert(response.headers.get('content-type')?.startsWith('image/'), `Not an image: ${url}`);
    assert((await response.arrayBuffer()).byteLength>1000, `Empty image: ${url}`);
  }
  console.log('Public archive, Kayla profile, 4 images, press, feed and sitemap verified.');
}
for(let attempt=1;attempt<=5;attempt++) {
  try { await check(); break; }
  catch(error) { if(attempt===5) throw error; console.warn(`Public check ${attempt}/5: ${error.message}`); await new Promise(resolve=>setTimeout(resolve,15000)); }
}
