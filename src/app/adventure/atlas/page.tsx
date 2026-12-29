import { SITE_ORIGIN, definePageMetadata } from "@/lib/site-metadata";
import Link from "next/link";
import Image from "next/image";
import SiteDirectoryFooter from "../../components/SiteDirectoryFooter";
import Breadcrumbs from "../../components/Breadcrumbs";

export const metadata = definePageMetadata({
  title: "Adventure Atlas",
  description: "Explore the Play It Forward narrative routes, documented design lineage and optional commerce pathways.",
  alternates: { canonical: SITE_ORIGIN + "/adventure/atlas/" },
});

export default function AdventureAtlas() {
  return <main className="experience-page fy-page atlas-page">
    
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Build Your Adventure", href: "/adventure/" }, { label: "Adventure Atlas", href: "/adventure/atlas/" }]} />
    <section className="fy-hero editorial-spotlight"><div>
      <p className="eyebrow">PLAY IT FORWARD · STORY AND WORLD MAP</p>
      <h1>Adventure Atlas</h1>
      <p className="experience-lede">Real places. Original stories. Optional commerce. One freely chosen exit.</p>
      <p>Follow either narrative perspective, explore optional games and listening windows, or leave freely. This map combines existing routes and design references, not a claim of artist participation or completed production.</p>
    </div><figure className="editorial-spot-art"><Image src="/images/adventure-atlas-map.png" alt="" width={1448} height={1086} unoptimized /><figcaption className="editorial-note">Original AI-assisted illustration.</figcaption></figure></section>
    <section className="route-stops" aria-labelledby="atlas-map">
      <h2 id="atlas-map">The story network</h2>
      <div className="atlas-path-map" aria-label="Two narrative paths toward Wembley">
        <p className="atlas-map-key">Read each path from top to bottom. Solid lines show progression within a perspective; listening windows and independent games are optional destinations, not shared game state.</p>
        <div className="atlas-path-lanes">
          <section className="atlas-path-lane" id="violet-path" aria-labelledby="violet-path-title">
            <h3 id="violet-path-title">Violet’s journey</h3>
            <p><Link href="/adventure/the-exit-is-still-free/#play-story">Start The Exit Is Still Free</Link></p>
            <ol className="atlas-steps">
              <li><h4>Room #5 → Secret Garden</h4><p>Wolf’s Tavern account or portable clue. Missing the clue is a valid ending.</p><Link href="/tour-resilience/london/#wolfs-tavern">Wolf’s Gambit travel account</Link></li>
              <li><h4>Choose a door</h4><div className="atlas-branches">
                <article><h5>Obsidian Realm</h5><p>The Rebel, <a href="https://duet.loptrlab.com/">DUET</a>, listening windows or free exit.</p></article>
                <article><h5>Yellow Door</h5><p><a href="https://ibloud.github.io/inpatient-corridors-review/interactive/yellow-door/docs/">Original Yellow Door pilot</a>, Sick Sick Soul, musical references or <a href="https://ceo.loptrlab.com/sewers-and-shadows-bot/#chapter">A Night in Derry · unofficial chapter demo</a> (optional Float Chess and Float Cards).</p></article>
                <article><h5>OVO</h5><p>Three taverns, festival clue, Empire Pool and the crown cipher.</p></article>
              </div></li>
              <li><h4>Listening windows</h4><p>Violet observes Ren’s experience from outside it; Inpatient is not her story.</p><ul>
                <li><a href="https://www.youtube.com/watch?v=ExIP3rlANp0">Lunatic Lullaby</a></li>
                <li><a href="https://www.youtube.com/watch?v=Hd19DLlHA7w">Caskets</a> → <a href="https://www.daddyslittlemortis.com/">Daddy’s Little Mortis</a></li>
                <li><a href="https://www.youtube.com/watch?v=0DTrjpIb4QI">Tarantula</a> → <a href="https://ibloud.github.io/tarantula-clone-hero/tutor.html">Johnson</a> / <a href="https://ibloud.github.io/ren-tap-tap-revenge/lesson.html">playable exercise</a></li>
                <li><Link href="/culture/unwritten-sister/#pandora">Pandora · Unwritten Sister parallel</Link></li>
              </ul><p><a href="https://ibloud.github.io/ren-rhapsody/journey.html#windows">Explore all listening windows</a></p></li>
              <li><h4>OVO · Wembley mystery</h4><p>Optional crown resolution, FILTHY YUCK! alternative, or free exit. Return to the garden or listening routes when offered by the story.</p><Link href="/tour-resilience/london/#road-to-wembley">Road to Wembley</Link></li>
            </ol>
          </section>
          <section className="atlas-path-lane atlas-path-ren" id="ren-path" aria-labelledby="ren-path-title">
            <h3 id="ren-path-title">Ren’s musical perspective</h3>
            <p><a href="https://ibloud.github.io/ren-rhapsody/journey.html#ren-path">Open the Rhapsody island timeline</a></p>
            <ol className="atlas-steps">
              <li><h4>The earlier struggle</h4><p>Crutch → Blind Eyed → So The Story Goes… → What Went Wrong.</p><p>Support, escape, escalation and consequence. A music-led reading, not a biography.</p></li>
              <li><h4>Inpatient / Asylum</h4><p>Ren × Chris Webby. Caskets, End of The World, Neurodivergent, Instigator and Bad Company are selected listening references.</p><p><a href="https://ibloud.github.io/inpatient-corridors-review/">Inpatient Corridors project</a> · <a href="https://ibloud.github.io/inpatient-corridors-review/corridors/">Cooperative Corridors</a> (independent game, not an Asylum storyline).</p></li>
              <li><h4>Independent creative paths</h4><div className="atlas-branches">
                <article id="webbys-world"><h5>Chris Webby · his own island</h5><p><a href="https://webbys.world/">Webby’s World on Grouped</a> — the artist’s separate music, video and archive clubhouse. Visit on his terms; this is an external destination, not a Loptr Lab game.</p><p><Link href="/field-notes/the-art-of-staying-independent/#webbys-world">How this informed our island model</Link></p></article>
                <article><h5>Ren</h5><p>Slaughter House, The Flame of Prometheus and Pandora’s Box. <a href="https://sickboi.com/">Sick Boi</a> · <a href="https://renmakesmerch.com/">Merchandise</a> (optional).</p><Link href="/culture/unwritten-sister/#pandora">Pandora · Unwritten Sister parallel</Link></article>
              </div><p>The design sequence is thematic: these existing films predate Asylum’s 2026 release. Production chronology is not established. Each artist’s home remains independent; our cooperative Corridors prototype and the Yellow Door pilot are learning destinations, not artist-owned or artist-approved chapters.</p></li>
              <li><h4>Road to Wembley</h4><p>Ren’s separate musical path points toward the public concert destination.</p><a href="https://ibloud.github.io/ren-rhapsody/journey.html#wembley">Island convergence</a></li>
            </ol>
          </section>
        </div>
        <section className="atlas-convergence" id="wembley-convergence" aria-labelledby="convergence-title">
          <p className="eyebrow">TWO PERSPECTIVES · ONE DESTINATION</p><h3 id="convergence-title">Wembley</h3><p>Both paths point toward the public concert. No private meeting, artist participation or shared official canon is implied. The exit remains free; every game, purchase and video is optional.</p>
          <Link href="/tour-resilience/london/#road-to-wembley">Explore Road to Wembley</Link> · <Link href="/adventure/the-exit-is-still-free/#play-story">Return to Violet’s adventure</Link> · <a href="https://ibloud.github.io/sitemap/">World Map</a>
        </section>
      </div>
      <details><summary>Detailed route notes and endings</summary><ol>
        <li><Link href="/tour-resilience/london/#road-to-wembley">Road to Wembley</Link> and <Link href="/tour-resilience/london/#wolfs-tavern">the Wolf’s Gambit travel account</Link>: real-world entry and return.</li>
        <li><Link href="/adventure/the-exit-is-still-free/">The Exit Is Still Free</Link>: Room #5 account or portable clue, then the Secret Garden junction; alternatively, miss the sigil and move on to another adventure.</li>
        <li>Obsidian Realm: the Rebel and the freely chosen exit lead to a resolved ending at <a href="https://duet.loptrlab.com/">DUET</a>.</li>
        <li>OVO route: three taverns, festival false lead, Empire Pool and the crown cipher. The crown has two resolved endings: voluntary surrender to the companion, or mutual rejection of the crown. Both end with the pair walking away together; leaving without solving is a separate ending. An alternative choice preserves the original NOT A TOY / FILTHY YUCK! adventure.</li>
        <li><a href="https://ibloud.github.io/inpatient-corridors-review/interactive/yellow-door/docs/">The Yellow Door</a>: a visitor’s listening journey through Sick Sick Soul, optional music and merchant links, <a href="https://www.patreon.com/cw/renmakesmusic">Ren’s free Patreon membership</a> and <a href="https://www.facebook.com/share/1A5PEJQj44/">our concert announcement</a>. Joining is optional. A separate <a href="https://ceo.loptrlab.com/sewers-and-shadows-bot/#chapter">A Night in Derry unofficial chapter demo</a> opens in its own tab. The public demo has its own rights notice; see the <a href="https://github.com/ibloud/sewers-and-shadows-bot/blob/main/docs/CHAPTER-REVIEW.md">development record</a>. No licensed release or shared story state is claimed. Violet’s listening windows lead to Lunatic Lullaby, Caskets and Tarantula. <a href="https://ibloud.github.io/ren-rhapsody/journey.html#ren-path">Ren’s separate island timeline</a> contains Inpatient / Asylum and the creative divergence; Cooperative Corridors remains an independent game, not part of Violet’s adventure. The four-song musical route leads optionally through Sick Boi and Pandora’s <Link href="/culture/unwritten-sister/#pandora">Unwritten Sister</Link> parallel to Wembley.</li>
      </ol></details>
      <div className="route-cards route-cards-balanced"><article className="route-card"><h3>Companion evidence lab</h3><p><a href="https://ibloud.github.io/violets-revenge/story/">Violet’s Revenge: The Forensics Trail</a> is a separate non-canon exercise in evaluating three sources. No mandatory completion or shared story state.</p></article><article className="route-card"><h3>Explore the wider portfolio</h3><p><a href="https://ibloud.github.io/sitemap/">Loptr Lab world map</a> connects the independent games, screen proposals, creator resources and research evidence. This is a project selector, not a claim of integrated gameplay.</p></article></div>
    </section>
    <section className="route-stops" aria-labelledby="atlas-signal">
      <h2 id="atlas-signal">The Hidden Atmosphere · non-canon reading exercise</h2>
      <div className="editorial-spotlight">
        <p>A proposed editorial exercise connecting reading and play without changing the adventure, establishing story canon, or treating public timelines as story evidence.</p>
        <article className="route-card"><h3>Follow the Signal</h3><p><Link href="/field-notes/map-of-gossip/">Open the Map of Gossip</Link>: a sourced guide to how clips travel and an optional route back to the Wolf’s Tavern flashback.</p></article>
      </div>
    </section>
    <section className="route-stops" aria-labelledby="atlas-lineage">
      <h2 id="atlas-lineage">Design lineage · Battle the Beast</h2>
      <div className="editorial-spotlight">
        <div>
        <p><a href="https://github.com/ibloud/battle-the-beast">Battle the Beast</a> documents the earlier interactive story atlas and Ink prototype. Its <a href="https://github.com/ibloud/battle-the-beast/blob/main/story/battle-the-beast.ink">playable source</a> uses a fountain threshold, musical navigation, memory and returning to a junction. Its <a href="https://github.com/ibloud/battle-the-beast/blob/main/src/data.js">story atlas</a> identifies travel between realms as a narrative infrastructure. These are precedents for the secret-door and realm-transition design, not proof of a current franchise crossover.</p>
        <p>The historical fan project remains separate. Its <a href="https://github.com/ibloud/battle-the-beast/blob/main/docs/VEILED_DOMINION_LINEAGE.md">Veiled Dominion lineage record</a> permits transferring abstract design principles, not franchise characters, settings, dialogue or media. The present pilot uses original fictional clues and a new narrative transition. The exact historical secret-door scene has not been located in the inspected source.</p>
        </div>
        <article className="route-card"><h3>Recovered creative provenance</h3>
        <p>Ren’s 2024 Secret Garden Party performance is a real event and a possible false lead in the fictional mystery. Four contemporaneous public posts from I.B. Loud’s archive were recovered and their dates, text and linked-media descriptions verified on December 24, 2026. They document the creator’s developing story associations, not artist participation.</p>
        <ul>
          <li><a href="https://bsky.app/profile/ibloud.xyz/post/3kwvbsjxujd2b">July 10, 2024</a>: letting go and freedom, reflected through a fictional character relationship.</li>
          <li><a href="https://bsky.app/profile/ibloud.xyz/post/3kyeahrzm662d">July 28, 2024</a>: Secret Garden, Battle the Beast and the original linked story.</li>
          <li><a href="https://bsky.app/profile/ibloud.xyz/post/3kygp3djjql2y">July 29, 2024</a>: Secret Garden Party, friendship and a linked television scene.</li>
          <li><a href="https://bsky.app/profile/ibloud.xyz/post/3l6sg25jvtt2r">October 18, 2024</a>: audience, objective, map and stage as a framework for production.</li>
        </ul>
        <p>This is dated creative provenance, not evidence of personal communication, artist influence, approval or collaboration. The sources do not establish a shared fictional universe or alter the current adventure’s choices and endings.</p>
        </article>
      </div>
    </section>
    <section className="route-stops" aria-labelledby="atlas-production-review">
      <h2 id="atlas-production-review">Story Atlas: From Story to Screen</h2>
      <p>Story Atlas is a developing production-review layer, distinct from this player-facing Adventure Atlas. These professional perspectives help us identify requirements, not imply collaborators or endorsements.</p>
      <div className="route-cards route-cards-balanced">
        <article className="route-card"><h3>Editorial authority · Gale Anne Hurd</h3><p>On <a href="https://bsky.app/profile/galeannehurd.bsky.social/post/3n3l7p4gau22h">November 30, 2026 (December 1 UTC)</a>, the producer recalled Mandy Patinkin helping to review outtakes and revise scenes during <em>Alien Nation</em>. In her assessment, his input strengthened the film.</p><p><strong>Design requirement:</strong> retain alternate takes and performer feedback before people choose the final cut.</p></article>
        <article className="route-card"><h3>Story continuity · Christopher Nolan</h3><p>In <a href="https://johnaugust.com/2024/scriptnotes-episode-622-the-one-with-christopher-nolan-transcript">Scriptnotes episode 622</a>, Nolan explains separating chronology from the presentation of a nonlinear film, and keeping the script updated as creative and practical changes arise in production.</p><p><strong>Design requirement:</strong> distinguish canonical event order, audience presentation order and the current production revision.</p></article>
        <article className="route-card"><h3>Production handoffs · inkle</h3><p>The creators of <a href="https://www.inklestudios.com/ink/">Ink</a>, the scripting language used in our control story, announced <a href="https://bsky.app/profile/inkle.co/post/3mg3l4wm3vc25">Game Narrative Kaleidoscope</a> as a collection of practical game-writing and narrative-design perspectives.</p><p><strong>Design requirement:</strong> preserve source story logic and branch state in review without forcing writers into a different production tool.</p></article>
        <article className="route-card"><h3>Player agency · Jon Weisnewski</h3><p>In a <a href="https://bsky.app/profile/sharkeatsman.bsky.social/post/3lcxzhleig22y">December 10, 2024, post</a>, the game designer reflected on games that provide space for players to tell their own stories instead of insisting on a single fixed account.</p><p><strong>Design requirement:</strong> preserve the consequences of each player’s choices without treating a different valid route as a mistake.</p></article>
      </div>
      <div className="route-cards route-cards-balanced atlas-review-steps">
        <article className="route-card"><h3>Our control test</h3><p><a href="https://github.com/ibloud/battle-the-beast">Battle the Beast</a> yielded 218 reachable path prefixes and 54 completed playthroughs; 88 visits changed the available choices based on earlier decisions. No crash or dead end was observed in that local test. This demonstrates an interactive story continuity check, not a completed film-production integration.</p></article>
        <article className="route-card"><h3>Next production test</h3><p>Connect scene and shot identifiers, alternate takes and decision history in a synthetic production scene. Preserve a rejected take and an approved revision without losing performer input; keep editorial approval with people.</p><p><Link href="/adventure/#surviving-earth">Phuck’s Guide to Surviving Earth</Link> adds an optional contingency-design exercise for testing disrupted routes and safe exits.</p></article>
      </div>
      <div className="route-cards route-cards-balanced atlas-review-steps">
        <article className="route-card"><h3 id="atlas-fiscal-sponsorship">Accessible filmmaking · fiscal sponsorship</h3><p>The Alliance of Women Directors (AWD) offers fiscal sponsorship for qualifying screen projects led by a woman or gender-expansive director. Its nonprofit structure can accept tax-deductible contributions and qualifying grants for approved projects; this is not an award or guaranteed financing.</p><p>As of December 24, 2026, the program requires a minimum $10,000 budget and fundraising target, a nonrefundable $50 application fee, and a 5% administrative charge on funds raised, plus payment and banking fees. Applicants must hold an eligible AWD membership in good standing and be the project’s director or producer. Sponsored projects require production insurance during filming, including at least $1 million in general liability and AWD named as an additional insured. AWD lists Ally or Directing membership for applicants, while its ongoing recipient requirement specifies Directing membership. Confirm the applicable membership category and project eligibility directly.</p><p><a href="https://www.allianceofwomendirectors.org/fiscal-sponsorship-information/">Read AWD’s official sponsorship eligibility, fees and application requirements</a>.</p></article>
        <article className="route-card"><h3>Support disabled artists · Here on the Inside</h3><p><em>Here on the Inside</em>, a documentary feature directed by Cheryl Dunn, follows artists with disabilities at Oakland’s Creative Growth Art Center across two decades. Its focus on creative practice and artistic agency makes it a meaningful example of the work we want to see supported.</p><p>Visit <a href="https://www.allianceofwomendirectors.org/fiscal-sponsorship/">AWD’s official project donation page</a> and select <em>Here on the Inside</em> if you wish to donate. Gifts are entirely optional and go through AWD, not Loptr Lab.</p><p>Our own Story Atlas remains a separate development and production-review proposal; AWD has not sponsored it. We do not represent or have a confirmed partnership with AWD, the film or its artists.</p></article>
      </div>
      <p>Independent commentary and development proposal. No affiliation, endorsement, or participation by the cited professionals or their organizations is implied.</p>
    </section>
    <section className="route-stops" aria-labelledby="atlas-commerce">
      <h2 id="atlas-commerce">Narrative-led commerce</h2>
      <p>Players discover an object or a place first and may then visit its merchant. Purchasing never changes access to clues or endings. External checkout stays with the merchant.</p>
      <div className="route-cards atlas-commerce-grid">
        <article className="route-card"><h3>Existing discovery links</h3><p>The Rebel candle, FILTHY YUCK! comic, tavern accommodation and official concert information. No verified affiliate agreement or sales attribution.</p></article>
        <article className="route-card"><h3>Existing separate prototype</h3><p>The Yellow Door demonstrates optional artist-specific Shopify cart permalinks. Stock, pricing, merchant authorization and conversion remain outside the prototype.</p></article>
        <article className="route-card"><h3>Expansion opportunities</h3><p>Original Keeper’s ledger, cards, tabletop experiences, artist recordings and additional city routes. These are proposals, not launched integrations or revenue projections.</p></article>
      </div>
    </section>
    <section className="route-stops" aria-labelledby="atlas-expansion">
      <h2 id="atlas-expansion">Expansion and validation</h2>
      <div className="route-cards route-cards-balanced">
        <article className="route-card"><h3>Explore an existing pilot</h3><p><Link href="/adventure/find-leah/">Find Leah — The Wild Web</Link> is an optional real-world nature and alternative-living discovery route, separate from fictional canon and without implied creator participation.</p><p><Link href="/every-day/#fans">Explore existing pilots</Link></p></article>
        <article className="route-card"><h3>Build and verify a new route</h3><p>Extend the network with independently cleared stories and city modules. Keep entry and exit routes equivalent, preserve accessible alternatives, verify source records, and test the complete narrative path before release. Existing <a href="https://github.com/Loptr-Lab/training/blob/main/docs/NARRATIVE_CONTINUITY_INK.md">narrative continuity training</a> supplies the review method.</p><p><Link href="/adventure/#make-an-adventure">Build your own adventure</Link></p></article>
      </div>
    </section>
    <SiteDirectoryFooter tagline="INDEPENDENT · SELF-PACED · ADVENTURE ATLAS" />
  </main>;
}
