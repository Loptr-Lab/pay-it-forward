import Link from "next/link";
import Breadcrumbs from "../components/Breadcrumbs";
import SiteDirectoryFooter from "../components/SiteDirectoryFooter";

export default function RadioPage() {
  return <main className="experience-page radio-page">
    <header className="experience-nav"><Link href="/" className="wordmark">PIF<span>✳</span></Link><nav aria-label="Main navigation"><Link href="/#tour">Artist adventures</Link><Link href="/#event">2027 outlook</Link><Link href="/field-notes/">Field Notes</Link></nav></header>
    <Breadcrumbs items={[{label:"Home",href:"/"},{label:"Your Week on Air",href:"/radio/"}]}/>
    <article>
      <header className="radio-hero"><p className="eyebrow">PLAY IT FORWARD · MUSIC DISCOVERY</p><h1>YOUR WEEK<br/><em>ON AIR.</em></h1><p className="experience-lede">Choose a theme, discover a track and build a listening journey around music that matters to you.</p><div className="hero-actions"><Link className="button primary" href="/#tour">EXPLORE ALL SIX ARTISTS ↗</Link><a className="button secondary" href="https://ibloud.github.io/pixie-creator-os/digital-jockey.html">CREATOR RADIO TOOLS ↗</a></div></header>
      <section className="route-stops"><h2>MAKE YOUR OWN<br/><em>LISTENING JOURNEY.</em></h2><p>Follow an artist, connect two catalogs or choose a song that opens a story. Build your playlist in your preferred listening service. Play It Forward does not host audio, collect credentials or store playlists.</p><div className="hero-actions"><Link className="button secondary" href="/#artist-outlook-2027">2026–27 ARTIST OUTLOOK ↗</Link><Link className="button secondary" href="/field-notes/reaction-economy/#from-reaction-to-reflection">FROM REACTION TO REFLECTION ↗</Link></div><p>Looking for the NOT A TOY / VOILÀ concert archive and setlist transfer? <Link href="/artists/not-a-toy/#radio-builder-title">Find your show on their artist page ↗</Link>.</p></section>
      <p className="radio-small">Independent music discovery. No artist affiliation, audio hosting or purchase required.</p>
    </article><SiteDirectoryFooter tagline="INDEPENDENT · ACCESSIBLE · MUSIC PASSED FORWARD"/>
  </main>;
}
