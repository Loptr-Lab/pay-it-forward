import { SITE_ORIGIN, definePageMetadata } from "@/lib/site-metadata";
import Link from "next/link";
import type { Metadata } from "next";
import Breadcrumbs from "../../components/Breadcrumbs";
import SiteDirectoryFooter from "../../components/SiteDirectoryFooter";

const canonical = SITE_ORIGIN + "/adventure/purple-path/";
const description = "Follow the Purple Path from Minneapolis dance and music history to Prince's interactive worlds and independent creator technology. Explore from home or at your own pace.";
export const metadata: Metadata = definePageMetadata({
  title: "The Purple Path — Music, Movement & the Open Web",
  description,
  alternates: { canonical },
  openGraph: { title: "The Purple Path · PLAY IT FORWARD", description, url: canonical, type: "website" },
});

export default function PurplePathPage() {
  return <main className="experience-page">
    <header className="experience-nav"><Link href="/" className="wordmark">PIF<span aria-hidden="true">✳</span></Link><nav aria-label="Visitor pathways"><Link href="/adventure/">Build an adventure</Link><Link href="/culture/">Culture</Link><Link href="/">Home</Link></nav></header>
    <Breadcrumbs items={[{label:"Home",href:"/"},{label:"Build Your Adventure",href:"/adventure/"},{label:"The Purple Path",href:"/adventure/purple-path/"}]} />
    <section className="experience-hero adventure-hero">
      <p className="eyebrow">PLAY IT FORWARD · MINNEAPOLIS TO BROADWAY</p>
      <h1>FOLLOW THE <br/><em>PURPLE PATH.</em></h1>
      <p className="experience-lede">Music opens a door. Movement makes it your own. What will you leave for the next generation?</p>
      <p>Travel through the history of creative expression, dance, interactive storytelling and artist-owned spaces. Follow the real-world route or explore from the comfort of home.</p>
      <div className="hero-actions"><a className="button primary" href="#stops">CHOOSE A STOP ↓</a><a className="button secondary" href="#build">TRY 15 FOR 5 ↓</a></div>
      <p className="disclaimer">Independent educational adventure; no Prince estate, performer, theatre or tourism partnership implied. No ticket, travel, account, purchase or public sharing required.</p>
    </section>
    <section className="quest-intro compact-section" id="stops" aria-labelledby="stops-title">
      <p className="eyebrow">FOUR STOPS · YOUR PACE</p><h2 id="stops-title">The music, the movement, the world.</h2>
      <div className="route-cards route-cards-balanced">
        <article className="route-card artist-pathway-card"><p className="eyebrow">01 · MINNEAPOLIS</p><h3>First Avenue to the ballet</h3><p>Prince’s August 1983 benefit for Minnesota Dance Theatre helped bring music and movement together; he had studied ballet there. Joffrey Ballet’s <em>Billboards</em> (1993) brought his music into another performance tradition. Mayte Garcia trained in ballet and belly dance from childhood. Play makes room for expression, not rigid gender roles.</p><div className="artist-pathway-actions"><a className="text-link" href="https://www.mnhs.org/mnopedia/search/index/place/first-avenue-7th-street-entry">Minnesota Historical Society · First Avenue ↗</a><a className="text-link" href="https://joffrey.org/the-company/artists-repertory/gerald-arpino/">Joffrey repertory ↗</a><a className="text-link" href="https://shopmayte.com/pages/bio">Mayte’s biography ↗</a></div></article>
        <article className="route-card artist-pathway-card"><p className="eyebrow">02 · THE STORY</p><h3>In the Land of Paisley</h3><p>The 1992 <em>Love Symbol</em> album, Mayte’s 1993 letter about the doors in <em>7</em>, and the 1994 <em>3 Chains o’ Gold</em> screen/comic narrative offer different doors into a musical world. The 1994 <em>Prince Interactive</em> CD-ROM invited visitors to explore rooms and discover music. These are documented predecessors, not the exact earlier fan-created alternate reality adventure, which remains unlocated.</p><div className="artist-pathway-actions"><a className="text-link" href="https://www.glamslamescape.com/post/in-the-land-of-paisley-jan-1993">1993 Creem archive ↗</a><a className="text-link" href="https://www.princeinprint.com/v_mayte_letter.html">Mayte’s 1993 letter ↗</a><a className="text-link" href="https://princeonlinemuseum.com/timeline/symbol-interactive/">Prince Interactive archive ↗</a></div></article>
        <article className="route-card artist-pathway-card"><p className="eyebrow">03 · THE FANS</p><h3>From rooms to a community</h3><p>Fans Steffen Bieker and Alice Männl were principal designers of the 1997–98 <em>Crystal Ball</em> online lyric book. Kathy Adams, Sam Jennings and the fan Collective helped build <em>Love 4 One Another</em>, relaunched in 1999. NPG Music Club (2001–06) then tested subscriptions, direct downloads, physical releases, virtual rooms and artist-led commerce. The community was part of the creative work, not just a sales target.</p><div className="artist-pathway-actions"><a className="text-link" href="https://princeonlinemuseum.com/timeline/crystal-ball-online-lyric-book/">Fan-created lyric book ↗</a><a className="text-link" href="https://princeonlinemuseum.com/timeline/love-4-one-another/">Love 4 One Another ↗</a><a className="text-link" href="#technology">What happened to the technology? ↓</a></div></article>
        <article className="route-card artist-pathway-card"><p className="eyebrow">04 · YOUR NEXT CHAPTER</p><h3>From Minneapolis to the stage</h3><p>Meet Minneapolis’s Purple Path is a self-guided heritage route; check which markers and venues remain accessible. The <em>Purple Rain</em> stage musical ran in Minneapolis in autumn 2025. Its announced Broadway previews begin March 12, 2027, with opening April 12. Check the production’s current dates and access before spending money or traveling.</p><div className="artist-pathway-actions"><a className="text-link" href="https://www.minneapolis.org/things-to-do/music-nightlife/princes-minneapolis/visit-princes-hometown-of-minneapolis/">Official Minneapolis Purple Path ↗</a><a className="text-link" href="https://hennepinarts.org/events/purple-rain-2025">Minneapolis production archive ↗</a><a className="text-link" href="https://purplerainbroadway.com/">Official Broadway information ↗</a></div></article>
      </div>
    </section>
    <section className="quest-intro compact-section" id="technology" aria-labelledby="technology-title">
      <p className="eyebrow">THE CREATOR’S WORKSHOP · THEN AND NOW</p><h2 id="technology-title">What would an open music club change?</h2>
      <p>In 2001, NPG Music Club’s custom Tekadence download player proved difficult to support, and the club moved to direct MP3 and MOV downloads. In 2002, physical CDs replaced the download schedule; in 2003, rooms and membership returned through a virtual estate. The 2004–06 store used Flash and third-party download infrastructure. Dial-up, compatibility, navigation and ongoing content production were genuine challenges. Designer Sam Jennings recalls Prince choosing to end the club after its award; technical challenges do not establish the cause of closure.</p>
      <p><a href="https://princeonlinemuseum.com/timeline/npg-music-club-v1/">2001 player</a> · <a href="https://princeonlinemuseum.com/timeline/npg-music-club-v2/">Web downloads</a> · <a href="https://princeonlinemuseum.com/timeline/npg-music-club-2002/">2002 CDs</a> · <a href="https://princeonlinemuseum.com/timeline/npg-music-club-2003/">2003 virtual estate</a> · <a href="https://princeonlinemuseum.com/timeline/npg-music-club-04-06/">2004–06 store</a> · <a href="https://prnalumni.org/stories/sam-jennings-2">Designer recollection</a>.</p>
      <p>Today, a browser-first experience can link directly to accessible media, use portable identities, and let artists retain their own storefronts. <a href="https://docs.mirlo.space/features/for-listeners">Mirlo</a> offers downloadable music; <a href="https://atmosphere.money/developers">ATmosphere Money</a> documents hosted checkout. <a href="https://atproto.com/specs/repository">Standard AT Protocol repositories</a> are public. <a href="https://atproto.com/blog/the-spaces-public-beta-is-now-live">Spaces</a> is a permissioned beta, not end-to-end encrypted storage; authorized services and PDS operators can access relevant data. Test with synthetic records and explicit consent. No integrated checkout or personal save is claimed here.</p>
      <p>A small test for our own ecosystem: open one room without sign-in, follow a link to an artist’s own storefront, then let a visitor choose whether to save a synthetic keepsake. Test access, export, revoke and deletion separately before accepting real player data. Keep the artist’s rights, credit, payment, access and moderation clear. A new protocol cannot replace those responsibilities or the labor of producing the work.</p>
      <p>Related research: <Link href="/field-notes/from-the-floppy-disk-to-the-feed/">From the floppy disk to the feed</Link> · <a href="https://loptrlab.com/training/tracks/audio.html#rhythm-and-preservation">Audio training and preservation</a>.</p>
    </section>
    <section className="quest-intro compact-section" id="build" aria-labelledby="build-title">
      <p className="eyebrow">15 FOR 5 · PLAY IT FORWARD</p><h2 id="build-title">Choose one thing. Make it yours.</h2>
      <p>Take 15 seconds to choose a stop, then spend five minutes learning a piece of its history, making a movement phrase, or sketching a creator-led digital room. Credit a source. Ask what the next visitor needs to find the door. Share only if you choose, and leave yourself room to pause.</p>
      <p>At home, listening, seated movement, reading or drawing all count. If visiting, use official venue access and travel information, choose public stops, and plan your way home. The suggested time is not a timer.</p>
      <div className="hero-actions"><Link className="button primary" href="/adventure/the-clock-cant-dance/">EXPLORE VIOLET’S DANCE LAB ↗</Link><Link className="button secondary" href="/#15-for-5">15 FOR 5 ↗</Link><a className="button secondary" href="https://www.daddyslittlemortis.com/after-the-healing#candlelight">RETURN TO CANDLELIGHT ↗</a></div>
    </section>
    <SiteDirectoryFooter tagline="INDEPENDENT · ACCESSIBLE · SELF-PACED" />
  </main>;
}
