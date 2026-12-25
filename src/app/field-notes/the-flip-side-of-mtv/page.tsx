import RelatedFieldNotes from "../../components/RelatedFieldNotes";
import { SITE_ORIGIN, definePageMetadata } from "@/lib/site-metadata";
import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "../../components/Breadcrumbs";
import SiteDirectoryFooter from "../../components/SiteDirectoryFooter";

const path = "/field-notes/the-flip-side-of-mtv/";
const description = "MTV Rewind and RAD demonstrate how one independent creator can preserve musical memory, share knowledge and build sustainable public cultural infrastructure.";
export const metadata: Metadata = definePageMetadata({
  title: "The Flip Side of MTV | PLAY IT FORWARD",
  description,
  alternates: { canonical: SITE_ORIGIN + path },
  openGraph: { type: "article", title: "The Flip Side of MTV", description },
});

export default function TheFlipSideOfMtv() {
  return <main className="field-notes">
    <header className="topbar page-pathways">
      
      <nav aria-label="Page pathways"><Link href="/field-notes/">Field Notes</Link><Link href="/every-day/">Hello, Every Day</Link><Link href="/radio/">Your Week on Air</Link></nav>
    </header>
    <article className="editorial-article editorial-article-spaced">
      <Breadcrumbs items={[{label:"Home",href:"/"},{label:"Field Notes",href:"/field-notes/"},{label:"The Flip Side of MTV",href:path}]}/>
      <p className="eyebrow">PLAY IT FORWARD · FIELD NOTES 032 · <time dateTime="2026-12-23">DECEMBER 23, 2026</time></p>
      <h1 className="editorial-title-wide">THE FLIP SIDE<br/><em>OF MTV.</em></h1>
      <p className="editorial-lede-fluid">Video didn&apos;t kill the radio star. One fan found the remote. What happens when someone uses the skills they already have to preserve a piece of cultural memory for everyone?</p>
      <p>Music television introduced many of us to sounds and styles we might never have discovered in our neighborhoods. For an MTV kid, a music video could be the first invitation into another country, another decade or another way to express yourself. MTV launched on August 1, 1981; its first video was the Buggles&apos; <cite>Video Killed the Radio Star</cite>. The original broadcast and subsequent changes are documented in <a href="https://www.history.com/this-day-in-history/august-1/mtv-launches">this historical account</a>.</p>
      <p>Years later, an independent developer and art historian working under the name FlexasaurusRex (Flex) built MTV Rewind and the Rewind Archive of Data. Give the creator credit: these are his projects, not ours. They offer two ways to explore the same cultural history.</p>
      <div className="route-cards route-cards-balanced" id="discover">
        <article className="route-card"><p className="eyebrow">THE EXPERIENCE</p><h2>MTV Rewind</h2><p>A fan-built television-style experience with a catalogue of music videos across decades. Its site reported more than 120,000 videos when reviewed; collections and availability may change.</p><a className="button primary" href="https://wantmymtv.org/">EXPLORE MTV REWIND ↗</a></article>
        <article className="route-card"><p className="eyebrow">THE RESEARCH</p><h2>Rewind Archive of Data</h2><p>RAD documents visual style, director credits, cultural context, production history and relationships between work. Its <a href="https://radarchive.org/about.html">methodology</a> describes visual measurements and AI-assisted enrichment with sources. Check the cited credits rather than assuming every annotation is correct.</p><a className="button secondary" href="https://radarchive.org/">EXPLORE RAD ↗</a></article>
      </div>
      <section className="editorial-card editorial-card-spaced" id="15-for-5">
        <p className="eyebrow">15 FOR 5 · YOUR CHOICE</p><h2>Give the past five minutes.</h2>
        <p>Our <Link href="/#your-first-15">tribute to Whoopi Goldberg</Link> includes her archived volunteering public service announcement. She asks people to give time to others. The independent 2027 invitation extends that spirit: one person can change a life. Theirs. We also honor Billy Crystal, Robin Williams, and the many volunteers and crews who made space for other people.</p>
        <ol className="editorial-line-loose"><li>Take 15 seconds to choose a decade or artist.</li><li>Spend five minutes exploring MTV Rewind, or use RAD&apos;s written information if video or sound is not accessible to you. Look for one person behind the music: a director, artist, editor or collaborator.</li><li>Keep one credit, memory or observation. If you wish, share the original link with a friend or thank the creator. Listening, learning, sharing and donating are separate choices.</li></ol>
        <p>No account, purchase, public posting, or fixed viewing duration is required by Play It Forward. If an outside player is not usable, follow a source link or choose another activity.</p>
        <div className="editorial-actions"><Link className="button secondary" href="/#15-for-5">BACK TO 15 FOR 5 ↗</Link><a className="text-link" href="https://www.youtube.com/watch?v=6k1OmwCNLUQ">View the archived Whoopi volunteering PSA ↗</a></div>
      </section>
      <h2 id="stewardship">Build something useful. Then keep it useful.</h2>
      <p>Culture is not merely inventory. Rediscovering a song, remembering a mentor, or learning a production credit can give someone a moment of joy, connection or renewed curiosity. We do not claim a measured health outcome. The aim is practical quality of life: a low-barrier place to learn, play and reconnect, without turning every visit into a transaction.</p>
      <p>Thoughtful architecture and governance can make maintenance comparatively light, but no archive is maintenance-free. Links disappear, rights change, metadata needs correction, accessibility needs testing, and people need rest. The responsible model includes:</p>
      <ul className="editorial-line-loose"><li>Credit the people who made the work and the people who preserve it. Keep source URLs, verification dates and a correction process.</li><li>Use existing authorized resources instead of duplicating or scraping an archive. Preserve documented, portable metadata within its license and build replaceable components.</li><li>Budget for hosting, link checks, backups, security updates and accessibility review; establish stewardship and succession so nobody is obliged to work indefinitely.</li><li>Make support voluntary and transparent. Record actual costs and compensation separately from projections; respect the creator&apos;s chosen business model and the audience&apos;s privacy.</li><li>Measure meaningful outcomes such as a useful discovery, a resolved credit or an accessible interaction, not manufactured plays or impressions. Let people keep their reflections private.</li></ul>
      <p>RAD&apos;s <a href="https://radarchive.org/access.html">access and licensing page</a> distinguishes free curated research from paid programmatic access and negotiated methodology licensing. Our first step is to point readers to both projects. A future ScreenWeaver or PIXIE research workflow could test one permitted card or source-backed credit with documented attribution, after discussing the terms with the creator. Do not assume permission to import the corpus, reproduce videos, monetize any archive assets or use a public link as a sync license.</p>
      <p className="editorial-note">Independent appreciation and design study · December 23, 2026. No endorsement or partnership with MTV, Paramount, Viacom, the archive creator or featured performers is claimed. The sites remain their creator&apos;s work; their terms and accessibility apply. Play It Forward hosts neither archive, copies no videos or annotations, and has no data-sharing integration.</p>
      <div className="editorial-actions"><Link className="button primary" href="/field-notes/from-the-floppy-disk-to-the-feed/">FROM THE FLOPPY DISK TO THE FEED ↗</Link><Link className="button secondary" href="/culture/">CULTURAL RABBIT HOLE ↗</Link><Link className="button secondary" href="/field-notes/">RETURN TO FIELD NOTES ↗</Link></div>
    </article>
    <RelatedFieldNotes current="the-flip-side-of-mtv"/>
    <SiteDirectoryFooter tagline="INDEPENDENT · FAN-LED · ACCESSIBLE · FIELD NOTES"/>
  </main>;
}
