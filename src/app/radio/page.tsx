import Link from "next/link";
import Image from "next/image";
import Breadcrumbs from "../components/Breadcrumbs";
import SiteDirectoryFooter from "../components/SiteDirectoryFooter";

export default function RadioPage() {
  return <main className="experience-page radio-page">
    <header className="experience-nav"><Link href="/" className="wordmark">PIF<span>✳</span></Link><nav aria-label="Main navigation"><Link href="/#tour">Artist adventures</Link><Link href="/#event">2027 outlook</Link><Link href="/field-notes/">Field Notes</Link></nav></header>
    <Breadcrumbs items={[{label:"Home",href:"/"},{label:"Your Week on Air",href:"/radio/"}]}/>
    <article>
      <header className="radio-hero"><p className="eyebrow">PLAY IT FORWARD · MUSIC DISCOVERY</p><h1>YOUR WEEK<br/><em>ON AIR.</em></h1><p className="experience-lede">Choose a theme, discover a track and build a listening journey around music that matters to you.</p><div className="hero-actions"><Link className="button primary" href="/#tour">EXPLORE ALL SIX ARTISTS ↗</Link><a className="button secondary" href="https://ibloud.github.io/pixie-creator-os/digital-jockey.html">CREATOR RADIO TOOLS ↗</a></div></header>
      <section className="route-stops editorial-index editorial-spotlight" id="mayhem-on-air" aria-labelledby="mayhem-on-air-title">
        <div>
          <p className="eyebrow">COMMERCIAL BREAK · MAYHEM ON AIR</p>
          <h2 id="mayhem-on-air-title">Your future is on the air!</h2>
          <p className="editorial-spotlight-subtitle"><strong>Urban Alien Adventures · Next episode preview</strong></p>
          <p>Phuck Godfellow interrupts your listening journey with a report from the Off-World Travel Bureau. His employee was sent to find Earth a new owner. She returned with a branching story and choices that refuse to reset. What could possibly go wrong?</p>
          <p><a className="button primary" href="https://loptrlab.com/mayhem/#episode-preview">Open the episode preview</a></p>
          <p className="editorial-note">Original fictional house ad. AI-assisted art and writing. Episode in development, not an actual broadcast schedule, paid placement or outside advertising network.</p>
        </div>
        <figure className="editorial-spot-art">
          <Image src="/images/mayhem-on-air-poster.webp" alt="Space-age illustrated Mayhem On Air poster showing a flying commuter car, orbital radio tower, traveler and announcer. Your future is on the air! Urban Alien Adventures, next episode preview." width={1122} height={1402} unoptimized />
          <figcaption className="editorial-note">Off-World Travel Bureau · original AI-assisted poster, Loptr Lab.</figcaption>
        </figure>
      </section>
      <section className="route-stops" id="independent-variable" aria-labelledby="independent-variable-title">
        <p className="eyebrow">PLAY IT FORWARD · ORIGINAL AI-ASSISTED LISTENING FEATURE</p>
        <h2 id="independent-variable-title">INDEPENDENT<br/><em>VARIABLE.</em></h2>
        <div className="route-cards route-cards-balanced">
          <article className="route-card"><h3>Creative sovereignty</h3><p>Female-led conscious hip-hop exploring independent artistry, corporate exploitation, manufactured engagement and the value of real human connection.</p><p>Creative direction: Dominique Devereaux; reference analysis: Google Gemini; lyrical draft and production brief: ChatGPT; music and vocals: Suno. Shared December 13, 2026. This is not a Ren recording or an affiliated artist release.</p><p><a className="button primary" href="https://suno.com/s/hWJ6rTpu7q8N0Nv4">LISTEN ON SUNO ↗</a></p></article>
          <article className="route-card"><h3>Listen, reflect, discuss</h3><p>What is the difference between buying attention and earning trust? Explore the research behind the song and the related discussion about creative ownership and catalogue stewardship.</p><p><Link href="/field-notes/reaction-economy/#independent-variable-provenance">Who wrote Independent Variable? Read the creation breakdown ↗</Link></p><p><a href="https://50ways.loptrlab.com/docs/living-catalogue.html">Explore 50 Ways: Building a Living Catalogue ↗</a></p></article>
        </div>
        <p className="radio-small">External listening link; no autoplay, local audio hosting or purchase required by Play It Forward. Commercial rights clearance is not claimed.</p>
      </section>
      <section className="route-stops"><h2>MAKE YOUR OWN<br/><em>LISTENING JOURNEY.</em></h2><p>Follow an artist, connect two catalogs or choose a song that opens a story. Build your playlist in your preferred listening service. Play It Forward does not host audio, collect credentials or store playlists.</p><div className="hero-actions"><Link className="button secondary" href="/#artist-outlook-2027">2026–27 ARTIST OUTLOOK ↗</Link><Link className="button secondary" href="/field-notes/reaction-economy/#from-reaction-to-reflection">FROM REACTION TO REFLECTION ↗</Link></div><p>Looking for the NOT A TOY / VOILÀ concert archive and setlist transfer? <Link href="/artists/not-a-toy/#radio-builder-title">Find your show on their artist page ↗</Link>.</p></section>
      <p className="radio-small">Independent music discovery. No artist affiliation, audio hosting or purchase required.</p>
    </article><SiteDirectoryFooter tagline="INDEPENDENT · ACCESSIBLE · MUSIC PASSED FORWARD"/>
  </main>;
}
