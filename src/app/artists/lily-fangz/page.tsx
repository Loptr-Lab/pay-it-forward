import Link from "next/link";
import type { Metadata } from "next";
import Breadcrumbs from "../../components/Breadcrumbs";
import SiteDirectoryFooter from "../../components/SiteDirectoryFooter";

const canonical = "https://loptr-lab.github.io/pay-it-forward/artists/lily-fangz/";
const description = "Discover Lily Fangz through wordplay, independent music, her 2026 collaborations and the optional CYPHR word-decoding adventure.";
export const metadata: Metadata = {title:"Lily Fangz · The Wordsmith | PLAY IT FORWARD",description,alternates:{canonical},openGraph:{title:"Lily Fangz · The Wordsmith",description,url:canonical,type:"website"},twitter:{card:"summary",title:"Lily Fangz · The Wordsmith",description}};

export default function LilyFangz(){
 return <main>
 <header className="experience-nav"><Link href="/" className="wordmark">PIF<span>✳</span></Link><nav aria-label="Visitor pathways"><Link href="/adventure/">Adventures</Link><a href="#wordsmith">Wordsmith</a><a href="#retrospective">2026</a><a href="#art-with-purpose">Advocacy</a></nav></header>
 <Breadcrumbs items={[{label:"Home",href:"/"},{label:"Lily Fangz",href:"/artists/lily-fangz/"}]}/>
 <section className="experience-hero"><p className="eyebrow">ARTIST ADVENTURES · 07 · 2026 → 2027</p><h1>LILY FANGZ.<br/><em>THE WORDSMITH.</em></h1><p className="experience-lede">Follow the words: freestyle, poetry, rhythm and the creative practice of an independent artist.</p><div className="hero-actions"><a className="button primary" href="https://lilyfangz.bandcamp.com/music">EXPLORE HER BANDCAMP ↗</a><a className="button secondary" href="#wordsmith">PLAY THE WORDSMITH QUEST ↓</a></div></section>
 <section className="quest-intro compact-section" id="wordsmith"><p className="eyebrow">SECRET SIDE QUEST · WORDPLAY</p><h2>Every word opens a door.</h2><p>A cipher can be a code to decipher, or a circle where MCs exchange verses. Try the daily CYPHR word game, then listen to Lily and notice how she uses rhythm, imagery and language.</p><div className="hero-actions"><a className="button primary" href="https://cyphrgame.com/">PLAY CYPHR ↗</a><a className="button secondary" href="https://lilyfangz.bandcamp.com/music">LISTEN INSTEAD ↗</a></div><p>Optional offline alternative: choose three words and turn them into two lines of your own verse. No timer, score, purchase or external account is required for this adventure. The game changes daily and is not an official Lily Fangz collaboration.</p></section>
 <section className="route-stops" id="retrospective"><p className="eyebrow">WHERE THEY STARTED → WHERE THEY ARE GOING</p><h2>2026 · Independent words, wider circles</h2><div className="route-cards campaign-artist-grid">
 <article className="route-card"><h3>Original work</h3><p>Explore her independent releases, including KEEP ME GUESSING, through her own catalog.</p><a href="https://lilyfangz.bandcamp.com/music">Lily Fangz discography ↗</a></article>
 <article className="route-card"><h3>September · Bandcamp Friday</h3><p>UNVAULT (24hours) opens a window into demos and unfinished creative work. Explore direct-to-fan publishing and the creative process.</p><a href="https://lilyfangz.bandcamp.com/album/unvault-24hours">UNVAULT ↗</a></article>
 <article className="route-card"><h3>October · Presence</h3><p>FOR A MOMENT extends the creative practice into a guided presence session.</p><a href="https://lilyfangz.bandcamp.com/track/for-a-moment-guided-presence-session">FOR A MOMENT ↗</a></article>
 <article className="route-card"><h3>December 11 · HALFWAYHOUSE</h3><p>Ren, Lily Fangz and Chris Webby bring their words together. Follow this collaboration back into each artist’s independent catalog.</p><a href="https://renmakesmusic.bandcamp.com/track/halfwayhouse">Listen on Bandcamp ↗</a><p><Link href="/#artist-path-ren">Ren</Link> · <Link href="/#artist-path-chris-webby">Chris Webby</Link></p></article>
 </div><p>Entering 2027: follow her catalog and announcements, not speculative tour dates. <Link href="/#artist-outlook-2027">All artist outlooks ↗</Link></p></section>
 <section className="quest-intro compact-section" id="art-with-purpose"><p className="eyebrow">ART WITH PURPOSE · INVISIBLE ILLNESS</p><h2>Creativity, access and advocacy</h2><p>Artists should be able to create and participate without sacrificing their wellbeing. Explore Project Lyme and Ren’s public advocacy through our separate resource feature. This is not a statement about Lily’s medical history.</p><Link className="button secondary" href="/press/#project-lyme">PROJECT LYME · ART WITH PURPOSE ↗</Link></section>
 <section className="route-bottom"><h2>PLAY IT FORWARD.</h2><p>Share a discovery, write a verse, or support an artist directly if you choose. Independent fan-led editorial discovery; no artist or platform partnership implied.</p><Link className="button secondary" href="/adventure/">CHOOSE ANOTHER ADVENTURE ↗</Link></section><SiteDirectoryFooter/>
 </main>;
}
