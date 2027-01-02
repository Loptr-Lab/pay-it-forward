import Link from "next/link";
import { posts } from "@/lib/discovery-index";

// Editorial recommendations, keyed to the existing canonical Field Notes index.
// These links are deliberately curated, not based on visitor tracking.
const routes: Record<string,string[]> = {
  "all-hail-the-swamp-princess":["credit-is-not-proximity","from-character-to-commerce","nice-jacket-wheres-my-check"],
  "credit-is-not-proximity":["from-character-to-commerce","pass-the-mic","the-art-of-staying-independent"],
  "pixie-healthy-workspace":["from-prompt-to-proof","a-break-not-an-exit","the-science-of-wonder"],
  "liberty-and-justice-for-all":["mayhem-on-air-action-plan","hip-hop-lives-beyond-the-feed","who-defines-victory"],
  "a-name-is-not-a-monopoly":["there-can-be-more-than-one","your-pds-your-terms","who-gets-to-steer"],
  "mayhem-on-air-action-plan":["liberty-and-justice-for-all","pass-the-mic","taste-is-knowing-when-to-stop"],
  "taste-is-knowing-when-to-stop":["from-prompt-to-proof","who-defines-victory","from-ghostwriter-to-shared-stage"],
  "the-science-of-wonder":["who-gets-to-steer","reaction-economy","atproto-music-discovery"],
  "who-gets-to-steer":["who-defines-victory","build-the-experience-before-you-market","the-science-of-wonder"],
  "what-we-do-with-influence":["one-billion-mission","the-audience-makes-the-difference","when-the-artist-opens-the-door"],
  "access-across-borders":["a-break-not-an-exit","when-the-artist-opens-the-door","who-speaks-for-the-audience"],
  "a-break-not-an-exit":["access-across-borders","when-the-artist-opens-the-door","who-speaks-for-the-audience"],
  "after-the-momentum":["touring-gap","catalog-is-not-dead","the-art-of-staying-independent"],
  "atproto-music-discovery":["your-pds-your-terms","fan-relationship","hip-hop-lives-beyond-the-feed"],
  "build-the-experience-before-you-market":["from-prompt-to-proof","from-plan-b-to-plan-a","the-audience-makes-the-difference"],
  "catalog-is-not-dead":["the-nostalgia-cycle","day-date-vinyl","fan-relationship"],
  "day-date-vinyl":["catalog-is-not-dead","label-services-and-creative-freedom","when-the-pass-is-the-clue"],
  "fan-participation":["fan-relationship","when-the-pass-is-the-clue","the-audience-makes-the-difference"],
  "fan-relationship":["fan-participation","atproto-music-discovery","catalog-is-not-dead"],
  "from-ghostwriter-to-shared-stage":["keeping-a-promise","pass-the-mic","when-the-audience-becomes-the-infrastructure"],
  "from-plan-b-to-plan-a":["touring-gap","build-the-experience-before-you-market","when-the-audience-becomes-the-infrastructure"],
  "from-character-to-commerce":["credit-is-not-proximity","one-billion-mission","nice-jacket-wheres-my-check"],
  "from-prompt-to-proof":["pixie-healthy-workspace","pass-the-mic","one-billion-mission"],
  "from-the-floppy-disk-to-the-feed":["the-flip-side-of-mtv","catalog-is-not-dead","hip-hop-lives-beyond-the-feed"],
  "keeping-a-promise":["from-ghostwriter-to-shared-stage","label-services-and-creative-freedom","who-defines-victory"],
  "label-services-and-creative-freedom":["the-art-of-staying-independent","one-billion-mission","war-of-art"],
  "map-of-gossip":["reaction-economy","the-flip-side-of-mtv","the-signal-trail"],
  "nice-jacket-wheres-my-check":["from-character-to-commerce","one-billion-mission","mayhem-on-air-action-plan"],
  "pass-the-mic":["from-the-floppy-disk-to-the-feed","one-billion-mission","from-prompt-to-proof"],
  "the-art-of-staying-independent":["label-services-and-creative-freedom","one-billion-mission","the-gift-that-keeps-playing"],
  "the-audience-makes-the-difference":["there-can-be-more-than-one","a-break-not-an-exit","what-we-do-with-influence"],
  "the-flip-side-of-mtv":["from-the-floppy-disk-to-the-feed","map-of-gossip","atproto-music-discovery"],
  "the-nostalgia-cycle":["catalog-is-not-dead","the-signal-trail","day-date-vinyl"],
  "the-price-of-color":["nice-jacket-wheres-my-check","the-signal-trail","build-the-experience-before-you-market"],
  "the-signal-trail":["the-nostalgia-cycle","when-the-pass-is-the-clue","the-price-of-color"],
  "there-can-be-more-than-one":["a-name-is-not-a-monopoly","war-of-art","the-art-of-staying-independent"],
  "touring-gap":["after-the-momentum","from-plan-b-to-plan-a","a-break-not-an-exit"],
  "war-of-art":["one-billion-mission","label-services-and-creative-freedom","there-can-be-more-than-one"],
  "when-the-artist-opens-the-door":["a-break-not-an-exit","who-pays-when-the-software-fails","who-speaks-for-the-audience"],
  "when-the-audience-becomes-the-infrastructure":["from-plan-b-to-plan-a","who-speaks-for-the-audience","from-ghostwriter-to-shared-stage"],
  "when-the-pass-is-the-clue":["fan-participation","day-date-vinyl","the-signal-trail"],
  "who-defines-victory":["who-gets-to-steer","keeping-a-promise","from-prompt-to-proof"],
  "who-pays-when-the-software-fails":["who-speaks-for-the-audience","when-the-artist-opens-the-door","when-the-audience-becomes-the-infrastructure"],
  "who-speaks-for-the-audience":["who-pays-when-the-software-fails","when-the-audience-becomes-the-infrastructure","a-break-not-an-exit"],
  "your-pds-your-terms":["atproto-music-discovery","fan-relationship","the-gift-that-keeps-playing"],
};
export default function RelatedFieldNotes({current}: {current:string}) {
  const entries=(routes[current]??[]).map(slug => posts.find(post=>post.href===`/field-notes/${slug}/`)).filter(entry=>entry!==undefined);
  if(!entries.length) return null;
  return <nav className="editorial-article" aria-labelledby="related-field-notes-title" id="related-field-notes">
    <section className="editorial-card editorial-card-spaced">
      <h2 id="related-field-notes-title">If you enjoyed this article, you might like…</h2>
      <ul>{entries.map(entry=><li key={entry.href}><Link href={entry.href}>{entry.title}</Link></li>)}</ul>
      <p><Link href="/field-notes/">Browse all Field Notes</Link></p>
    </section>
  </nav>;
}
