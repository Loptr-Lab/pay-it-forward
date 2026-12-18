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
  return { next, active: next !== undefined && next === today, loaded: today !== null };
}

export default function BandcampFridayHero() {
  const { next, active, loaded } = useBandcampDate();
  return (
    <Link className="bandcamp-hero" href="#event">
      <span className="event-kicker">{active ? "BANDCAMP FRIDAY · TODAY (PACIFIC TIME)" : "INDEPENDENT MUSIC · 2027"}</span>
      <strong>ARE YOU READY FOR 2027?</strong>
      <span className="event-date">{next ? (active ? "Today · " : "Next · ") + formatDate(next) : loaded ? "2027 schedule complete · support every day" : "See the confirmed 2027 dates"}</span>
      <span aria-hidden="true">↗</span>
    </Link>
  );
}

export function BandcampFridayEvent() {
  const { next, active, loaded } = useBandcampDate();
  return <section className="event-section campaign-2027" id="event" aria-labelledby="campaign-2027-title">
    <div>
    <div className="campaign-intro-copy">
    <p className="eyebrow">PLAY IT FORWARD · 2026 IN REVIEW / 2027 OUTLOOK</p>
    <h2 id="campaign-2027-title">ARE YOU READY<br/><em>FOR 2027?</em></h2>
    <p className="event-date">{next ? (active ? "BANDCAMP FRIDAY TODAY · " : "NEXT BANDCAMP FRIDAY · ") + formatDate(next) : loaded ? "2027 SCHEDULE COMPLETE" : "BANDCAMP FRIDAY · 2027 SCHEDULE"}</p>
    <p>Discover what independent artists built in 2026, follow their next chapter, and choose how to support them. Bandcamp waives its revenue share on announced Bandcamp Fridays; processing fees may still apply. Listening, sharing and buying remain separate choices.</p>
    <details className="campaign-schedule"><summary>View all eight 2027 Bandcamp Friday dates</summary><ul>{DATES.map(date => <li key={date}><time dateTime={date}>{formatDate(date)}</time></li>)}</ul><p>Dates follow Pacific time. <a href={SOURCE}>Official Bandcamp announcement ↗</a></p></details>
    <div className="hero-actions"><a className="button primary" href="#artist-outlook-2027">EXPLORE THE ARTISTS ↓</a><Link className="button secondary" href="/every-day/">HELLO, EVERY DAY ↗</Link></div>
    </div>

    </div>
  </section>;
}

export function ArtistOutlook() {
  return <section className="event-section campaign-2027" aria-labelledby="artist-outlook-2027">
    <h3 id="artist-outlook-2027">Where they started, and where they are going</h3>
    <p>December 16, 2026 editorial snapshot: compare public creative milestones rather than guessing at finances, audience growth or unannounced plans.</p>
    <div className="route-cards campaign-artist-grid">
      <article className="route-card"><h4>Ren</h4><p><strong>Entering 2026:</strong> the November 2025 <a href="https://renmakesmusic.bandcamp.com/album/sick-sick-soul-vol-1-ep">Sick Sick Soul collaboration</a>.</p><p><strong>Entering 2027:</strong> July&apos;s <a href="https://renmakesmusic.bandcamp.com/album/asylum">Asylum</a>, the Rock Sound Visionary Artist award and a sold-out March 27 Wembley date, with April 24 announced as an additional show. <Link href="/tour-resilience/london/#wembley-ticket-access">Wembley ticket access &amp; Ren&apos;s third-date challenge ↗</Link></p></article>
      <article className="route-card"><h4>The Skinner Brothers</h4><p><strong>Entering 2026:</strong> December 2025&apos;s <a href="https://theskinnerbrothers.bandcamp.com/album/sick-cuts">SICK CUTS</a> and the Ren collaboration.</p><p><strong>2026:</strong> February&apos;s <a href="https://theskinnerbrothers.bandcamp.com/album/25-to-live-2">25 To Live</a>, August&apos;s <a href="https://theskinnerbrothers.bandcamp.com/album/rampage-ep">RAMPAGE EP</a> and the UK Rampage tour.</p><p><strong>Entering 2027:</strong> a growing catalog to explore; no unverified tour dates promised. <a href="https://theskinnerbrothers.com/pages/tour-1">Official tour page ↗</a> · <Link href="/culture/#artist-inspiration">Autism solidarity and inclusive discovery ↗</Link></p></article>
      <article className="route-card"><h4>NOT A TOY</h4><p><strong>Entering 2026:</strong> THE MAZE and other 2025 releases.</p><p><strong>2026:</strong> FILTHY YUCK! (October 16) and support on VOILÀ&apos;s Moonbloom tour.</p><p><strong>Entering 2027:</strong> Los Angeles (January 29) and Denver (February 13) listings on <a href="https://music.apple.com/us/artist/not-a-toy/1510814882">Apple Music</a>; both venues listed sold out on December 13; check official updates. <Link href="/artists/not-a-toy/">Artist adventure &amp; current dates ↗</Link></p></article>
      <article className="route-card"><h4>VOILÀ</h4><p><strong>Entering 2026:</strong> the 2025 Magic Word headline tour, as described in the artist&apos;s <a href="https://www.bandsintown.com/a/630900-voila">Bandsintown profile</a>.</p><p><strong>2026:</strong> Moonbloom brought music and magic together in a headline tour, with NOT A TOY on the bill.</p><p><strong>Entering 2027:</strong> a distinctive live concept and catalog; follow confirmed dates rather than assuming further shows. <Link href="/artists/not-a-toy/#voila">VOILÀ outlook &amp; official tour links ↗</Link></p></article>
      <article className="route-card"><h4>Chris Webby / Inpatient</h4><p><strong>Entering 2026:</strong> Chris Webby&apos;s 2025 collaboration with Scott Storch, 88 Milligrams (<a href="https://musicbrainz.org/artist/4771b7f6-f4e8-4d5d-81c4-4fd3c6accc7c">discography reference</a>).</p><p><strong>2026:</strong> <a href="https://renmakesmusic.bandcamp.com/album/asylum">Asylum</a> with Ren and JP On Da Track, released July 22.</p><p><strong>Entering 2027:</strong> new cross-catalog discovery opportunities; further releases are not assumed.</p></article>
      <article className="route-card" id="token-outlook"><h4>Token</h4><p><strong>Entering 2026:</strong> <a href="https://open.spotify.com/album/3u0nrWofVrEX0cNIb5ZXzc">I&apos;m Not Supposed to Be Here</a> (2025), featuring Ren on What Does Your Love Look Like?</p><p><strong>2026:</strong> March 12: <a href="https://music.apple.com/us/album/dhurandhar-the-revenge-aari-aari-from-dhurandhar/1884529681">Aari Aari</a> from Dhurandhar: The Revenge, with rap written and performed by Reble and Token; July 24: <a href="https://music.apple.com/us/album/im-leaving-soon/6781989212">I&apos;m Leaving Soon</a> via Never Too Different.</p><p><strong>Entering 2027:</strong> December 11&apos;s Vailiyaan De Sardaar, the India-exclusive Avengers: Doomsday promotional anthem with Shashwat Sachdev, Jasmine Sandlas and Ellisar. This is campaign music, not a confirmed in-film placement. <Link href="/press/#token">Read the press and credits ↗</Link> · <Link href="/artists/token/">Mortis by Candlelight — For Token ↗</Link></p></article>
      <article className="route-card" id="lily-fangz-outlook"><h4>Lily Fangz</h4><p><strong>Entering 2026:</strong> an established <a href="https://lilyfangz.bandcamp.com/music">independent catalog</a> and wordsmith practice.</p><p><strong>2026:</strong> KEEP ME GUESSING, September’s <a href="https://lilyfangz.bandcamp.com/album/unvault-24hours">UNVAULT (24hours)</a>, and December’s <a href="https://renmakesmusic.bandcamp.com/track/halfwayhouse">HALFWAYHOUSE</a> with Ren and Chris Webby.</p><p><strong>Entering 2027:</strong> follow the artist’s own announcements and try the <Link href="/artists/lily-fangz/">wordsmith adventure ↗</Link>.</p></article>
      <article className="route-card" id="santa-salut-outlook"><h4>Santa Salut</h4><p><strong>2026 retrospective:</strong> QUEENS OF GROOVE (2025) → CYPHER FEM CHILE (March 26, 2026).</p><p><strong>Entering 2027:</strong> follow official artist announcements. <Link href="/artists/santa-salut/">Music, interviews and creative practice ↗</Link></p></article>
      <article className="route-card" id="sofia-isella-outlook"><h4>SOFIA ISELLA</h4><p><strong>2026 retrospective:</strong> Everybody Supports Women → something is a shell . (2026) and the Everybody Scream tour.</p><p><strong>Entering 2027:</strong> follow official artist announcements. <Link href="/artists/sofia-isella/">Music, interviews and creative practice ↗</Link></p></article>
    </div>
    <h3 id="campaign-action">How will you play it forward?</h3>
    <p>Revisit one release, introduce someone to an artist, join constructive discussion, or buy directly if your budget allows. Artists and audiences can support each other without compulsory spending or agreement on every viewpoint.</p>
    <div className="hero-actions"><Link className="button primary" href="/field-notes/reaction-economy/#from-reaction-to-reflection">JOIN THE CONVERSATION ↗</Link><a className="button secondary" href="https://made-sick.org/directory.html#resources">FIND COMMUNITY RESOURCES ↗</a></div>
    <details className="campaign-schedule"><summary>Explore the artist connections and catalogs</summary><ul>
      <li>Token × Ren · <a href="https://open.spotify.com/album/3u0nrWofVrEX0cNIb5ZXzc">What Does Your Love Look Like? (album)</a> · <a href="https://music.apple.com/us/artist/token/1138060268">Token catalog ↗</a></li>
      <li>Ren × The Skinner Brothers · <a href="https://renmakesmusic.bandcamp.com/">Ren on Bandcamp</a> · <a href="https://theskinnerbrothers.bandcamp.com/">The Skinner Brothers on Bandcamp</a></li>
      <li>Ren × Chris Webby × Inpatient × JP On Da Track · <a href="https://renmakesmusic.bandcamp.com/album/asylum">Asylum</a> · <a href="https://app.grouped.com/webbysworld/">Webby’s World</a></li>
      <li>VOILÀ × NOT A TOY · <Link href="/music/devour/">DEVOUR</Link> · <a href="https://voilamusic.bandcamp.com/music">VOILÀ catalog</a> · <a href="https://notatoy.bandcamp.com/album/not-a-toy">NOT A TOY on Bandcamp</a></li>
    </ul><p><a className="text-link" href="https://bandcamp.com/">Explore Bandcamp ↗</a> · <Link href="/field-notes/the-art-of-staying-independent/">Independent artist comparison ↗</Link></p></details>
    <p className="disclaimer">Independent editorial discovery; no artist or platform partnership, purchase or participation required. Dates and availability may change. No sales, rights ownership or campaign results are inferred.</p>
  </section>;
}

export function DanceFeature() { return <section className="event-section" aria-labelledby="campaign-dance-title">    <aside className="campaign-dance-card" aria-labelledby="campaign-dance-title">
      <p className="eyebrow">VIOLET’S DANCE LAB · NEW ADVENTURE</p>
      <h3 id="campaign-dance-title">The Clock Can&apos;t Dance</h3>
      <p>Every generation can. Explore the sound, discover Lindy Hop and make the rhythm yours.</p>
      <iframe className="campaign-suno-player" title="The Clock Can’t Dance — Suno player" src="https://suno.com/embed/db551feb-a67e-44a0-acf4-a9fc92aafde4" width="760" height="240" allow="autoplay; encrypted-media; fullscreen" allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      <div className="hero-actions">
        <a className="button secondary" href="https://suno.com/song/db551feb-a67e-44a0-acf4-a9fc92aafde4">LISTEN ON SUNO ↗</a>
        <Link className="button primary" href="/adventure/the-clock-cant-dance/">TRY THE DANCE CHALLENGE ↗</Link>
      </div>
    </aside></section>; }
