import Link from "next/link";
import BandcampFridayHero, { BandcampFridayEvent } from "./components/BandcampFridayHero";
import SiteDirectoryFooter from "./components/SiteDirectoryFooter";

const trailerPath = `${process.env.GITHUB_PAGES ? "/pay-it-forward" : ""}/play-it-forward-trailer`;

export default function Home() {
  return (
    <main>
      <header className="topbar campaign-topbar">
        <Link className="wordmark" href="/" aria-label="Play It Forward home">PIF<span aria-hidden="true">✳</span></Link>
        <nav className="campaign-main-nav" aria-label="Main navigation">
          <details><summary>Play</summary><div><Link href="/adventure/">Build an adventure</Link><Link href="/tour-resilience/london/#road-to-wembley">Road to Wembley</Link><Link href="/every-day/#fans">Interactive stories</Link><a href="https://duet.loptrlab.com/">DUET</a></div></details>
          <details><summary>Music</summary><div><Link href="/artists/not-a-toy/">Artist adventures</Link><Link href="/music/devour/">DEVOUR</Link><Link href="/radio/">Your Week on Air</Link><Link href="/music/learn-a-cover/">Learn a cover</Link></div></details>
          <details><summary>2027</summary><div><a href="#event">Bandcamp Friday</a><a href="#artist-outlook-2027">Artist outlook</a><a href="#pilot">Wembley</a></div></details>
          <details><summary>About</summary><div><Link href="/every-day/#makers">Production</Link><Link href="/field-notes/">Field Notes</Link><Link href="/press/">Press &amp; Media</Link><Link href="/field-notes/reaction-economy/#from-reaction-to-reflection">Community action</Link></div></details>
        </nav>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-noise" aria-hidden="true" />
        <div className="hero-content">
          <p className="eyebrow">A MUSIC-LED FAN ADVENTURE</p>
          <h1 id="hero-title">PLAY IT<br /><em>FORWARD.</em></h1>
          <p className="hero-copy">Music is a map. The city is a playground. Help independent artists make a living doing what they love without sacrificing their creative freedom.</p>
          <div className="hero-actions">
            <Link className="button primary" href="/every-day/#fans">PLAY A STORY <span aria-hidden="true">↗</span></Link>
            <Link className="button secondary" href="/tour-resilience/london/#wembley-ticket-access">EXPLORE WEMBLEY <span aria-hidden="true">↗</span></Link>
            <Link className="button secondary" href="/music/devour/">LISTEN &amp; DISCOVER</Link>
            <Link className="button secondary" href="/music/learn-a-cover/">LEARN A COVER</Link>
          </div>
          <p className="hero-note">For fans, DIY artists, managers and promoters · <Link href="/field-notes/one-billion-mission/">Why we do this ↗</Link></p>
        </div>
        <aside className="hero-sidecar" aria-label="Play It Forward trailer and Bandcamp Friday">
          <figure className="hero-trailer" id="trailer">
            <video controls playsInline preload="none" width={1280} height={720} poster={`${trailerPath}.jpg?v=triptych`} aria-labelledby="hero-trailer-caption">
              <source src={`${trailerPath}.mp4`} type="video/mp4" />
              <a href={`${trailerPath}.mp4`}>Open the Play It Forward trailer</a>
            </video>
            <figcaption id="hero-trailer-caption">Trailer · Music by daddyslittlemortis</figcaption>
          </figure>
          <BandcampFridayHero />
        </aside>
      </section>


      <section className="pilot-feature wembley-feature" id="pilot" aria-labelledby="pilot-title">
        <figure className="wembley-feature-art">
          <img src={`${process.env.GITHUB_PAGES ? "/pay-it-forward" : ""}/wolfs-gambit/road-to-wembley.webp`} alt="Original illustrated Road to Wembley fan adventure storyboard" loading="lazy" />
          <figcaption>Play It Forward · Original fan-adventure concept artwork</figcaption>
        </figure>
        <div className="pilot-copy">
          <p className="eyebrow">FEATURED PILOT · LIVE MUSIC × FAN ACCESS</p>
          <h2 id="pilot-title">REN DOES<br/><em>OVO WEMBLEY.</em></h2>
          <p className="pilot-lede">The first date sold out. A second has been added. Ren has dared his audience to make them book a third.</p>
          <p><a href="https://www.flavourmag.co.uk/ren-second-ovo-arena-wembley-show-24-april-2027/">“Dare you guys to make us book a third.”</a> Ren has also described a planned disability-access-only show, ideally free or at venue cost. Neither additional performance has a confirmed date. Our response: help show unmet demand and improve ticket access without putting pressure on the artist.</p>
          <div className="pilot-album-detail"><strong>27 MARCH 2027 · SOLD OUT</strong><span>24 April 2027 · additional date · general sale 15 December 2026, 10 am GMT</span><a className="text-link" href="https://renmakesmerch.com/pages/live-shows">Official show updates ↗</a></div>
          <div className="pilot-actions"><Link className="button primary" href="/tour-resilience/london/#wembley-ticket-access">WEMBLEY · TICKETS &amp; ACCESS ↗</Link><Link className="button secondary" href="/tour-resilience/london/#accessible-show">ACCESSIBLE SHOW OUTLOOK ↗</Link><Link className="button secondary" href="/tour-resilience/london/#road-to-wembley">PLAY THE ROAD TO WEMBLEY ↗</Link><Link className="button secondary" href="/press/#ren">PRESS &amp; MEDIA ↗</Link></div>
          <p className="disclaimer">Independent audience initiative. No ticket availability, third date or disability-access-only show booking confirmed. Artist wellbeing, venue capacity, production feasibility and artist consent come first.</p>
        </div>
      </section>

      <section className="music-feature-home" id="next-track" aria-labelledby="music-feature-title">
        <div className="music-feature-copy">
          <p className="eyebrow">FEATURED COLLABORATION · MUSIC STORY</p>
          <h2 id="music-feature-title">VOILÀ × NOT A TOY<br/><em>DEVOUR.</em></h2>
          <p>A theatrical lyric film inspired by sirens, mythology, and the pull of the deep. Start with the collaboration, then explore both artists&apos; catalogs and the shared 2026 tour.</p>
          <div className="hero-actions"><Link className="button primary" href="/music/devour/">WATCH · EXPLORE · LISTEN ↗</Link><Link className="button secondary" href="/radio/">MAKE YOUR WEEKLY RADIO SHOW ↗</Link></div>
        </div>
        <div className="music-feature-art">
          <a href="https://youtu.be/QS9RtfARHBc" target="_blank" rel="noreferrer" aria-label="Watch the Devour lyric film on YouTube">
            <img src="https://img.youtube.com/vi/QS9RtfARHBc/hqdefault.jpg" alt="Devour theatrical lyric film thumbnail" loading="lazy"/>
          </a>
        </div>
      </section>

      <BandcampFridayEvent />

      <section className="split-section" id="tour">
        <div><p className="eyebrow">ARTIST ADVENTURES · 2026 → 2027</p><h2>FOLLOW THE<br/><em>ARTISTS.</em></h2><p>The NOT A TOY and VOILÀ journeys continue: releases, shared tour history, upcoming dates and self-paced experiences.</p></div>
        <div className="route-cards route-cards-balanced">
          <article className="route-card"><h3>NOT A TOY</h3><p>FILTHY YUCK!, the Moonbloom tour archive and the announced Los Angeles and Denver dates.</p><Link className="button primary" href="/artists/not-a-toy/">EXPLORE THE ARTIST ADVENTURE ↗</Link></article>
          <article className="route-card"><h3>VOILÀ</h3><p>Music meets magic. Revisit Moonbloom and follow the duo into their next chapter.</p><Link className="button secondary" href="/artists/not-a-toy/#voila">EXPLORE VOILÀ ↗</Link></article>
        </div>
      </section>

      <section className="section discovery" id="discover">
        <p className="eyebrow">THE NEXT TRACK IS OUT THERE</p>
        <h2>PASS IT ON.</h2>
        <p>Listen beyond your usual rotation. Discover independent artists. Share a sound that moved you. Buying music is always optional; discovery is the adventure.</p>
        <div className="discovery-prompt">
          <span>YOUR FIRST QUEST</span>
          <strong>Find a song from an artist you have never heard before.</strong>
          <p>What surprised you? What will you remember?</p>
          <a href="https://bandcamp.com/" target="_blank" rel="noreferrer" className="bandcamp-brand-link"><span className="bandcamp-mark" aria-hidden="true">bc</span><span className="bandcamp-wordmark">Bandcamp</span><span className="bandcamp-link-label">EXPLORE MUSIC ↗</span></a>
        </div>
      </section>

      <SiteDirectoryFooter tagline="ACCESSIBLE · SELF-PACED · FAN-LED" />
    </main>
  );
}
