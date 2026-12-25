import { SITE_ORIGIN } from "@/lib/site-metadata";
import type { MetadataRoute } from "next";
export const dynamic = "force-static";
const base = SITE_ORIGIN;
// /tour-side-quests/ is intentionally omitted: its existing canonical points to /route/.
export default function sitemap(): MetadataRoute.Sitemap {
 return [
 {url:base+"/field-notes/the-price-of-color/",lastModified:new Date("2026-12-25"),changeFrequency:"monthly",priority:.7},
 {url:base+"/field-notes/nice-jacket-wheres-my-check/",lastModified:new Date("2026-12-23"),changeFrequency:"monthly",priority:.7},
 {url:base+"/field-notes/map-of-gossip/",lastModified:new Date("2026-12-23"),changeFrequency:"monthly",priority:.7},
 {url:base+"/field-notes/the-flip-side-of-mtv/",lastModified:new Date("2026-12-23"),changeFrequency:"monthly",priority:.7},
 {url:base+"/field-notes/the-signal-trail/",lastModified:new Date("2026-12-22"),changeFrequency:"monthly",priority:.7},
 {url:base+"/field-notes/from-the-floppy-disk-to-the-feed/",lastModified:new Date("2026-12-22"),changeFrequency:"monthly",priority:.7},
 {url:base+"/field-notes/pass-the-mic/",lastModified:new Date("2026-12-19"),changeFrequency:"monthly",priority:.7},
 {url:base+"/playtest/",lastModified:new Date("2026-12-18"),changeFrequency:"monthly",priority:.8},
 {url:base+"/artists/token/",lastModified:new Date("2026-12-18"),changeFrequency:"monthly",priority:.8},
 {url:base+"/field-notes/keeping-a-promise/",lastModified:new Date("2026-12-18"),changeFrequency:"monthly",priority:.7},
 {url:base+"/field-notes/the-audience-makes-the-difference/",lastModified:new Date("2026-12-17"),changeFrequency:"monthly",priority:.7},
 {url:base+"/field-notes/when-the-artist-opens-the-door/",lastModified:new Date("2026-12-15"),changeFrequency:"monthly",priority:.7},
 {url:base+"/",lastModified:new Date("2026-12-23"),changeFrequency:"weekly",priority:1},
 {url:base+"/adventure/",lastModified:new Date("2026-12-22"),changeFrequency:"weekly",priority:.9},
 {url:base+"/adventure/purple-path/",lastModified:new Date("2026-12-22"),changeFrequency:"monthly",priority:.8},
 {url:base+"/adventure/the-clock-cant-dance/",lastModified:new Date("2026-12-16"),changeFrequency:"monthly",priority:.8},
 ...["/adventure/the-exit-is-still-free/","/adventure/atlas/","/adventure/find-leah/","/tour-resilience/london/","/disclosures/"].map(path=>({url:base+path,changeFrequency:"monthly" as const})),
 {url:base+"/privacy/",lastModified:new Date("2026-12-23"),changeFrequency:"monthly"},
 {url:base+"/press/",lastModified:new Date("2026-12-13"),changeFrequency:"weekly",priority:.8},
 {url:base+"/artists/santa-salut/",lastModified:new Date("2026-12-16"),changeFrequency:"monthly",priority:.8},
 {url:base+"/artists/sofia-isella/",lastModified:new Date("2026-12-16"),changeFrequency:"monthly",priority:.8},
 {url:base+"/artists/lily-fangz/",lastModified:new Date("2026-12-16"),changeFrequency:"monthly",priority:.8},
 {url:base+"/artists/not-a-toy/",lastModified:new Date("2026-12-13"),changeFrequency:"weekly",priority:.8},
 {url:base+"/route/",lastModified:new Date("2026-12-13"),changeFrequency:"weekly",priority:.9},
 {url:base+"/tour-resilience/",lastModified:new Date("2026-12-11"),changeFrequency:"weekly",priority:.7},
 {url:base+"/culture/unwritten-sister/",lastModified:new Date("2026-11-25"),changeFrequency:"monthly",priority:.8},
 {url:base+"/culture/",lastModified:new Date("2026-12-23"),changeFrequency:"monthly",priority:.8},
 {url:base+"/music/devour/",lastModified:new Date("2026-11-23"),changeFrequency:"monthly",priority:.8},
 {url:base+"/music/learn-a-cover/",lastModified:new Date("2026-12-15"),changeFrequency:"monthly",priority:.8},
 {url:base+"/filthy-yuck/",lastModified:new Date("2026-11-23"),changeFrequency:"monthly",priority:.8},
 {url:base+"/every-day/",lastModified:new Date("2026-12-22"),changeFrequency:"monthly",priority:.8},
 {url:base+"/field-notes/when-the-audience-becomes-the-infrastructure/",lastModified:new Date("2026-12-09"),changeFrequency:"monthly",priority:.7},
 {url:base+"/field-notes/who-speaks-for-the-audience/",lastModified:new Date("2026-12-11"),changeFrequency:"monthly",priority:.7},
 {url:base+"/field-notes/a-break-not-an-exit/",lastModified:new Date("2026-12-15"),changeFrequency:"monthly",priority:.7},
 {url:base+"/field-notes/",lastModified:new Date("2026-12-23"),changeFrequency:"monthly",priority:.7},
 {url:base+"/field-notes/from-ghostwriter-to-shared-stage/",lastModified:new Date("2026-12-14"),changeFrequency:"monthly",priority:.7},
 {url:base+"/field-notes/who-pays-when-the-software-fails/",lastModified:new Date("2026-12-08"),changeFrequency:"monthly",priority:.7},
 {url:base+"/field-notes/build-the-experience-before-you-market/",lastModified:new Date("2026-12-06"),changeFrequency:"monthly",priority:.7},
 {url:base+"/field-notes/from-prompt-to-proof/",lastModified:new Date("2026-12-02"),changeFrequency:"monthly",priority:.7},
 {url:base+"/field-notes/who-defines-victory/",lastModified:new Date("2026-12-01"),changeFrequency:"monthly",priority:.7},
 {url:base+"/field-notes/there-can-be-more-than-one/",lastModified:new Date("2026-11-28"),changeFrequency:"monthly",priority:.7},
 {url:base+"/field-notes/the-art-of-staying-independent/",lastModified:new Date("2026-11-27"),changeFrequency:"monthly",priority:.7},
 {url:base+"/field-notes/when-the-pass-is-the-clue/",lastModified:new Date("2026-11-26"),changeFrequency:"monthly",priority:.7},
 ...["reaction-economy","after-the-momentum","touring-gap","fan-relationship","atproto-music-discovery","fan-participation","from-plan-b-to-plan-a","media-resources","catalog-is-not-dead","label-services-and-creative-freedom","the-nostalgia-cycle","your-pds-your-terms","one-billion-mission","day-date-vinyl","war-of-art"].map(slug=>({url:base+"/field-notes/"+slug+"/",lastModified:new Date("2026-11-23"),changeFrequency:"monthly" as const,priority:.7})),
 {url:base+"/radio/",lastModified:new Date("2026-11-23"),changeFrequency:"weekly",priority:.7}
 ];
}
