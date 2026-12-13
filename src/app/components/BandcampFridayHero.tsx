"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

// Bandcamp Daily announcement, November 29, 2026. Do not extrapolate future years.
const DATES = ["2027-02-05", "2027-03-05", "2027-05-07", "2027-08-06", "2027-09-03", "2027-10-01", "2027-11-05", "2027-12-03"] as const;
const SOURCE = "https://daily.bandcamp.com/features/bandcamp-fridays";
const pacificDate = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Los_Angeles", year: "numeric", month: "2-digit", day: "2-digit" });
function todayPacific(now: Date) {
  const parts = pacificDate.formatToParts(now);
  const get = (type: Intl.DateTimeFormatPartTypes) => parts.find(part => part.type === type)?.value ?? "";
  return [get("year"), get("month"), get("day")].join("-");
}
function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-US", { timeZone: "UTC", year: "numeric", month: "long", day: "numeric" }).format(new Date(date + "T12:00:00Z"));
}
function useBandcampDate() {
  const [today, setToday] = useState<string | null>(null);
  useEffect(() => {
    const check = () => setToday(todayPacific(new Date()));
    check();
    const timer = window.setInterval(check, 60_000);
    window.addEventListener("focus", check);
    return () => { window.clearInterval(timer); window.removeEventListener("focus", check); };
  }, []);
  const next = today === null ? undefined : DATES.find(date => date >= today);
  return { next, active: next !== undefined && next === today };
}

export default function BandcampFridayHero() {
  const { next, active } = useBandcampDate();
  return (
    <Link className="bandcamp-hero" href="#event">
      <span className="event-kicker">{active ? "BANDCAMP FRIDAY · TODAY (PACIFIC TIME)" : "INDEPENDENT MUSIC · 2027"}</span>
      <strong>ARE YOU READY FOR 2027?</strong>
      <span className="event-date">{next ? (active ? "Today · " : "Next · ") + formatDate(next) : "Explore the 2027 schedule"}</span>
      <span aria-hidden="true">↗</span>
    </Link>
  );
}

export function BandcampFridayEvent() {
  const { next, active } = useBandcampDate();
  return <section className="event-section" id="event">
    <p className="eyebrow">PLAY IT FORWARD · 2026 IN REVIEW / 2027 OUTLOOK</p>
    <h2>ARE YOU READY FOR 2027?<br/><em>HELLO, EVERY DAY.</em></h2>
    <p className="event-date">{next ? (active ? "BANDCAMP FRIDAY TODAY · " : "NEXT BANDCAMP FRIDAY · ") + formatDate(next) : "BANDCAMP FRIDAY · 2027 SCHEDULE"}</p>
    <p>Our December 4, 2026 discovery window has ended. Bandcamp has announced eight dates for 2027. During Bandcamp Friday it waives its revenue share; processing fees may still apply. Support artists whenever it suits you, not just on promotional days.</p>
    <p><strong>2027 dates:</strong> {DATES.map(formatDate).join(" · ")}. Dates follow Pacific time. <a href={SOURCE}>Official Bandcamp announcement ↗</a></p>
    <div className="hero-actions"><Link className="button primary" href="/every-day/">HELLO, EVERY DAY ↗</Link><Link className="button secondary" href="/field-notes/the-art-of-staying-independent/">FOLLOW THE ARTIST CONNECTIONS ↗</Link></div>
    <h3 id="artist-outlook-2027">Where they started, and where they are going</h3>
    <p>December 13, 2026 editorial snapshot: compare public creative milestones rather than guessing at finances, audience growth or unannounced plans.</p>
    <div className="route-cards">
      <article className="route-card"><h3>Ren</h3><p><strong>Entering 2026:</strong> the November 2025 <a href="https://renmakesmusic.bandcamp.com/album/sick-sick-soul-vol-1-ep">Sick Sick Soul collaboration</a>. <strong>Entering 2027:</strong> July's <a href="https://renmakesmusic.bandcamp.com/album/asylum">Asylum</a>, live festival appearances and a sold-out March 27 Wembley date, with April 24 announced as an additional show. <a href="https://renmakesmerch.com/en-us/pages/live-shows">Official live information ↗</a></p></article>
      <article className="route-card"><h3>The Skinner Brothers</h3><p><strong>Entering 2026:</strong> December 2025's <a href="https://theskinnerbrothers.bandcamp.com/album/sick-cuts">SICK CUTS</a> and the Ren collaboration. <strong>2026:</strong> February's <a href="https://theskinnerbrothers.bandcamp.com/album/25-to-live-2">25 To Live</a>, August's <a href="https://theskinnerbrothers.bandcamp.com/album/rampage-ep">RAMPAGE EP</a> and the UK Rampage tour. <strong>Entering 2027:</strong> a growing catalog to explore; no unverified tour dates promised. <a href="https://theskinnerbrothers.com/pages/tour-1">Official tour page ↗</a></p></article>
      <article className="route-card"><h3>NOT A TOY</h3><p><strong>Entering 2026:</strong> THE MAZE and other 2025 releases. <strong>2026:</strong> FILTHY YUCK! (October 16) and support on VOILÀ's Moonbloom tour. <strong>Entering 2027:</strong> Los Angeles (January 29) and Denver (February 13) listings on <a href="https://music.apple.com/us/artist/not-a-toy/1510814882">Apple Music</a>; check the venues before booking. <a href="https://fearlessrecords.com/artists/not-a-toy/">Artist label page ↗</a></p></article>
      <article className="route-card"><h3>VOILÀ</h3><p><strong>Entering 2026:</strong> the 2025 Magic Word headline tour, as described in the artist's <a href="https://www.bandsintown.com/a/630900-voila">Bandsintown profile</a>. <strong>2026:</strong> Moonbloom brought music and magic together in a headline tour, with NOT A TOY on the bill. <strong>Entering 2027:</strong> a distinctive live concept and catalog; follow confirmed dates rather than assuming further shows. <a href="https://www.livenation.com/artist/K8vZ917hKRV/voila-events">Tour listings ↗</a></p></article>
      <article className="route-card"><h3>Chris Webby / Inpatient</h3><p><strong>Entering 2026:</strong> Chris Webby's 2025 collaboration with Scott Storch, 88 Milligrams (<a href="https://musicbrainz.org/artist/4771b7f6-f4e8-4d5d-81c4-4fd3c6accc7c">discography reference</a>). <strong>2026:</strong> <a href="https://renmakesmusic.bandcamp.com/album/asylum">Asylum</a> with Ren and JP On Da Track, released July 22. <strong>Entering 2027:</strong> new cross-catalog discovery opportunities; further releases are not assumed.</p></article>
    </div>
    <h3>How will you play it forward?</h3>
    <p>Revisit one release, introduce someone to an artist, join constructive discussion, or buy directly if your budget allows. Artists and audiences can support each other without compulsory spending or agreement on every viewpoint. <Link href="/field-notes/reaction-economy/#from-reaction-to-reflection">From reaction to reflection ↗</Link></p>
    <ul>
      <li>Ren × The Skinner Brothers · <a href="https://renmakesmusic.bandcamp.com/">Ren on Bandcamp</a> · <a href="https://theskinnerbrothers.bandcamp.com/">The Skinner Brothers on Bandcamp</a></li>
      <li>Ren × Chris Webby × Inpatient × JP On Da Track · <a href="https://renmakesmusic.bandcamp.com/album/asylum">Asylum</a> · <a href="https://app.grouped.com/webbysworld/">Webby’s World</a></li>
      <li>VOILÀ × NOT A TOY · <Link href="/music/devour/">DEVOUR</Link> · <a href="https://voilamusic.bandcamp.com/music">VOILÀ catalog</a> · <a href="https://notatoy.bandcamp.com/album/not-a-toy">NOT A TOY on Bandcamp</a></li>
    </ul>
    <p><a className="text-link" href="https://bandcamp.com/">Explore Bandcamp ↗</a></p>
    <p className="disclaimer">Independent editorial discovery; no artist or platform partnership, purchase or participation required. Dates and availability may change. No sales, rights ownership or campaign results are inferred.</p>
  </section>;
}
