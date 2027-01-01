import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { SITE_ORIGIN, definePageMetadata } from "@/lib/site-metadata";
import Breadcrumbs from "../../components/Breadcrumbs";
import RelatedFieldNotes from "../../components/RelatedFieldNotes";
import SiteDirectoryFooter from "../../components/SiteDirectoryFooter";

const title = "From Character to Commerce: The Dallas XY Experiment";
const path = "/field-notes/from-character-to-commerce/";
const description = "A documented Dallas XY origin case, Sewers & Shadows game prototype and original project-revival demonstration: scope, rights, pricing, training and creator-owned distribution.";
const wardrobe = "https://images.squarespace-cdn.com/content/v1/69d3e5e9fada8c60edd68c32/30e21c5a-4a4f-4ba6-8134-01b543168dbc/IMG_3173.png";
export const metadata: Metadata = definePageMetadata({
  title: title + " | PLAY IT FORWARD", description,
  alternates: { canonical: SITE_ORIGIN + path },
  openGraph: { title, description, url: SITE_ORIGIN + path, type: "article" },
});

export default function Page() {
  return <main className="field-notes">
    <article className="editorial-article editorial-article-spaced">
      <Breadcrumbs items={[{label:"Home",href:"/"},{label:"Field Notes",href:"/field-notes/"},{label:title,href:path}]} />
      <p className="eyebrow">PLAY IT FORWARD · FIELD NOTES 038 · CREATIVE SERVICE ORIGINS · <time dateTime="2026-12-25">DECEMBER 25, 2026</time> · UPDATED <time dateTime="2027-01-01">JANUARY 1, 2027</time></p>
      <h1 className="editorial-title-wide">FROM CHARACTER<br/><em>TO COMMERCE.</em></h1>
      <p className="editorial-lede-fluid">The Dallas XY experiment was our first AI-performer case study. The question was never simply whether we could make more merchandise. Could we turn a creative concept into a world people could enter, without making them buy their way in?</p>
      <p>This is a retrospective on Loptr Lab’s independent work, not a Reactor Economy profile. Dallas XY is an independent songwriter and music producer with a distinctive horror-themed on-screen persona. We do not represent the artist, claim ownership of his identity or designs, or assert that a collaboration was accepted. This was our first case study in an AI-assisted digital performer, not a claim that a machine rather than a human created every aspect of his work.</p>
      <aside className="editorial-card editorial-card-spaced" aria-labelledby="commercial-boundary"><h2 id="commercial-boundary">Promotional demonstration, not a licensed Pennywise product</h2><p>This case study documents our experiments and introduces a proposed production service. We have no clearance from Stephen King or other relevant rightsholders for Pennywise, Derry or IT, and no legal determination that our use qualifies for parody, satire or fair use. Dallas XY has not approved or commissioned this upgrade. Historical references below are presented for editorial context only; they are not assets for a new commercial release.</p><a className="button secondary" href="#project-revival">SEE THE ORIGINAL UPGRADE &amp; SERVICE BREAKDOWN</a></aside>
      <section className="editorial-card editorial-card-spaced" aria-labelledby="dallas-artist">
        <h2 id="dallas-artist">The artist and the character that inspired the experiment</h2>
        <div className="editorial-grid editorial-grid-cards">
          <figure className="editorial-media-figure">
            <Image src="https://ugc.production.linktr.ee/f09af0f9-660a-4bd2-920c-20ce5581f2e9_IMG-7195.jpeg?io=true&size=avatar-v3_0" alt="Dallas XY’s own public artist avatar: a dark knitted face covering and gold lettering on his teeth spelling Dallas XY." width={400} height={400} unoptimized />
            <figcaption className="editorial-note">Dallas XY’s own public-facing profile image. <a href="https://linktr.ee/dallasxy">Artist’s official links</a>. Shown as editorial reference, not our character model.</figcaption>
          </figure>
          <figure className="editorial-media-figure">
            <Image src="https://i.ytimg.com/vi/eBwec9gtuCI/hqdefault.jpg" alt="Pennywise in a dark suit and red tie, with white clown makeup, orange hair and a gold-toothed grin, in a red-lit room." width={480} height={360} unoptimized />
            <figcaption className="editorial-note">Dallas XY’s official <a href="https://www.youtube.com/watch?v=eBwec9gtuCI">Pennywise — Back In Derry</a> music video thumbnail, verified from YouTube’s artist metadata. This is his interpretation of the character, not Loptr Lab artwork; all applicable rights remain with their owners.</figcaption>
          </figure>
        </div>
      </section>
      <section className="editorial-card editorial-card-spaced" aria-labelledby="what-exists">
        <h2 id="what-exists">See the work that already exists</h2>
        <figure className="editorial-media-figure">
          <Image src={wardrobe} alt="Development sheet: the hooded Grad Student wears a cropped shrug, compression bodysuit, wide-leg pants and heavy boots, and holds a curved field hockey stick. The motorcycle is shown separately." width={1536} height={1024} unoptimized />
          <figcaption className="editorial-note">Existing Loptr Lab wardrobe illustration from <a href="https://www.daddyslittlemortis.com/the-source-code/the-source-code">The Source Code</a>; a development study, not a production-ready garment or artist likeness.</figcaption>
        </figure>
        <p><strong>Start with what we have.</strong> The historical Dallas XY collection listed stickers from $3, a heavyweight hoodie at $57.94, a heavyweight T-shirt at $43.92, a tank at $31.94, color-block yoga shorts at $40.74 and sun-fade shorts at $43.94 (checked December 25). These are listed retail prices, not our profit margins, verified sales, inventory or rights clearance.</p>
        <p>The historical free Back in Derry horror-core variant shows how a music-led concept can prompt a game design study. It is an independent variant referencing existing fiction, not an authorized Stephen King adaptation. <a href="https://violet.daddyslittlemortis.com/">Violet’s Revenge</a> currently exposes a review-only duel interface; it does not yet resolve a complete live match. <a href="https://duet.loptrlab.com/break/duet/play/">Try our original DUET game</a> separately.</p>
        <p className="editorial-note">Historical catalog evidence is not an invitation to buy a rights-dependent product. Do not treat prior listings as proof of clearance.</p>
      </section>
      <h2 id="rollout">The experiment, in order</h2>
      <ul>
        <li><strong>June 19:</strong> <a href="https://www.daddyslittlemortis.com/the-source-code/the-source-code">The Source Code</a> is dated June 19. It connects the wardrobe to the character’s ability to move, and now documents the proposed One Piece of Sassafras bodysuit, Wide Red Box pants and Outrider shrug. Patternmaking, fit tests and manufacturing quotes are still needed.</li>
        <li><strong>June 20–23:</strong> our private business records establish that we shared the collection as a learning experiment and explored a pendant manufacturing concept. The outreach expressly distinguished networking from representation and design ownership. We do not reproduce private correspondence or imply acceptance.</li>
        <li><strong>July 18:</strong> the <a href="https://bsky.app/profile/ibloud.xyz/post/3mqw4oityrk2j">public Back in Derry post</a> invited people into the frame and referenced Dallas XY.</li>
        <li><strong>August 1:</strong> the <a href="https://bsky.app/profile/ibloud.xyz/post/3ms2jxjukw22w">public Morgue development post</a> described an attempt to integrate the existing card/chess concept and invite further development. It is a development record, not proof of a finished integration.</li>
        <li><strong>October 15:</strong> the <a href="https://bsky.app/profile/ibloud.xyz/post/3mxwqcls5qc25">public AI-character reflection</a> explains the appeal of consistent fictional characters and safer production conditions. AI assistance is a creative method to evaluate, not a promise of safety or accessibility.</li>
      </ul>
      <h2 id="game-expands-the-concept">How gaming expands a concept</h2>
      <figure className="editorial-media-figure">
        <Image src="https://ceo.loptrlab.com/sewers-and-shadows-bot/story-art/derry-arrival.webp" alt="Approved black-and-white Sewers &amp; Shadows manga panel: Violet, wearing a theatrical ruffled costume inspired by Pennywise, carries a candle and journal on Derry’s rain-soaked street." width={1000} height={373} unoptimized />
        <figcaption className="editorial-note">Our actual Sewers &amp; Shadows chapter illustration, not Dallas XY’s image. Violet is a distinct original character cosplaying Pennywise; the game is an unofficial non-commercial fan demonstration, not a licensed adaptation. <a href="https://github.com/ibloud/sewers-and-shadows-bot/blob/main/docs/PROVENANCE.md">Art and rights provenance</a>.</figcaption>
      </figure>
      <p><strong>Sewers &amp; Shadows: A Night in Derry</strong> extends the idea into a free branching investigation. Inspect the sticker, use the candle or journal as clues, and choose whether to play Float Chess or Float Cards against Pennywise or end the encounter without a match. The existing public demonstration is separate from the creator-service offer; no purchase, sign-in or physical sewer exploration is required.</p>
      <p><a className="button secondary" href="https://ceo.loptrlab.com/sewers-and-shadows-bot/">VIEW THE SEPARATE HISTORICAL FAN DEMO</a></p>
      <p>An apparel piece can communicate a character’s identity; a game can give it a reason to exist. A sticker can be a clue, a candle an object of remembrance, a jacket an expression of character. The player can interact with their fictional equivalents for free. Physical merchandise remains optional. Our next useful experiment is to measure which interaction actually helps someone understand the story, not which one pressures them into a purchase.</p>
      <p>The wardrobe work is also a design problem in its own right: Tall fit, movement, material quality and a sample that can be tested by a real person. AI visualization can help us communicate a design earlier, but cannot replace the fitting, rights checks, human labor or manufacturing approvals.</p>
      <h2 id="homage-and-rights">Homage, parody and the cost of borrowing a character</h2>
      <div className="editorial-grid editorial-grid-cards">
        <figure className="editorial-media-figure">
          <Image src="/images/phuck-unofficial-workwear-concept.webp" alt="Phuck Godfellow in the original satirical workwear concept illustration." width={1122} height={1402} unoptimized />
          <figcaption className="editorial-note">Our fictional broadcaster Phuck Godfellow, reused from our <Link href="/field-notes/nice-jacket-wheres-my-check/">unofficial satire study</Link>. AI-assisted concept, not an endorsed product.</figcaption>
        </figure>
        <div className="editorial-card">
          <h3>Our Waldo, not their character</h3>
          <p>Phuck is our response to the kind of television satire we loved, including Black Mirror’s Waldo. He has his own design, voice, setting and purpose. The cultural reference explains the idea; it is not an instruction to copy a franchise, trade dress, performer, song or script.</p>
          <p>Likewise, a fan experiment using an existing fictional character invites questions about permission, adaptation rights, trade marks and the difference between commentary and commercial merchandise.</p>
        </div>
      </div>
      <p>U.S. copyright’s <a href="https://www.copyright.gov/fair-use/more-info.html">four-factor fair-use inquiry</a> considers the use’s purpose and character, the nature of the underlying work, the amount used and the effect on the market. Parody is context-dependent, not a blanket exemption. In <a href="https://www.supremecourt.gov/docket/docketfiles/html/public/22-148.html">Jack Daniel’s Properties v. VIP Products (2023)</a>, the Supreme Court held that ordinary trademark infringement analysis applies when the challenged mark is used as a source identifier, even where the product is humorous. A disclaimer does not establish clearance.</p>
      <p>For a commercial project, document original versus licensed or reference-only assets, check performer consent and music rights separately, obtain permissions where needed and escalate uncertain questions to qualified counsel. No rights finding, legal advice, licensed partnership or clearance of the existing Back in Derry designs is implied here.</p>
      <section className="editorial-card editorial-card-spaced" id="project-revival" aria-labelledby="project-revival-title">
        <p className="eyebrow">JANUARY 1, 2027 · ORIGINAL PROJECT REVIVAL DEMONSTRATION</p>
        <h2 id="project-revival-title">From reference to a world of your own</h2>
        <p><strong>We are the space between an idea and the next thing you can actually make.</strong> We help you inventory, prototype, test, and document a production path. You direct the project and, subject to agreed written terms and any third-party rights, retain your own project, accounts, audience, source files and final production decisions. You can continue independently, with your own team, or with a different provider.</p>
        <p>Like an agency pitch, this is an example of what we could make. We share the process in public so creators can discover each other organically, carry their own audience forward, and learn what a respectful fan experience looks like. This is not a client relationship, a demand for participation or an endorsement. People should be able to try an experience, leave freely, and decide whether it is worth returning to.</p>
        <figure className="editorial-media-figure">
          <Image src="/images/tollkeeper-shadow-host.webp" alt="Original illustrated design sheet for the Tollkeeper, a theater host in a tailored black coat and burgundy waistcoat, violet hat ribbon, antique ticket mask and brass lantern; front, profile, rear, expressive portraits and environment details." width={1536} height={1024} unoptimized />
          <figcaption className="editorial-note">The Tollkeeper / Shadow Host: an original fictional direction proposed under Loptr Lab’s creative direction with AI assistance. Not a Dallas XY likeness, licensed Pennywise character, finished rig, or artist-approved commission.</figcaption>
        </figure>
        <h3>What was actually done</h3>
        <p>We recovered our existing costume study, artwork, branching chapter, Float Chess and Float Cards engines. Our new private sample separates a neutral original host from the historic fan character; a local six-round card duel reuses the existing Float Cards engine and heuristic opponent rather than inventing a new game. The source repository passed 57 tests and its static build. The new sample’s scripted selection, reveal, restart and end-without-a-winner checks passed; native iPad and assistive-input testing remain outstanding.</p>
        <div className="editorial-grid editorial-grid-cards">
          <div className="editorial-card"><h3>Keep</h3><p>Document authorial intent, existing mechanics, credited research, your own original assets, and what is actually working. Preserve the historical fan study separately.</p></div>
          <div className="editorial-card"><h3>Change</h3><p>Replace permission-dependent character expression with an independently designed identity, story, costume and environment. Verify source ownership, contracts, contributions and clearances before distribution.</p></div>
        </div>
        <h3>What we can and cannot offer</h3>
        <ul>
          <li><strong>Can:</strong> evaluate a creator’s own material, help prototype original functionality, make original concept art, prepare a production brief, help test accessible controls, and document requirements for rights review.</li>
          <li><strong>Cannot promise:</strong> the right to sell, distribute, adapt or license Pennywise, Derry, IT or Dallas XY’s work, identity, recordings, footage or marks. The historic fan assets and music references are not production inputs for a paid project. Attribution, noncommercial intent and disclaimers are not substitutes for permission or a case-specific legal assessment.</li>
          <li><strong>Before any commercial release:</strong> identify rights holders, obtain applicable written permissions or qualified counsel’s assessment, confirm performer/voice/likeness consent, music composition and recording rights, artwork and software licenses, advertising/trademark boundaries, entity and payment readiness. Separate each contributor’s rights from the final deliverable. No cleared parody or satire protection is claimed.</li>
        </ul>
        <p className="editorial-note">Issue spotting, not legal advice. See the <a href="https://www.copyright.gov/fair-use/">U.S. Copyright Office fair use guidance</a> and <a href="https://www.copyright.gov/circs/circ14.pdf">derivative works guidance</a>. Do not treat a free test or a public promotional demo as automatic permission.</p>
        <h3>Choose your production and distribution path</h3>
        <ol>
          <li><strong>Self-service:</strong> start with the free creator kit, existing tutorial and source references. Keep a local working copy and choose the tools that suit you.</li>
          <li><strong>Vertical slice:</strong> agree on one playable loop, input instructions, a target device, reproducible acceptance tests and a source handoff. Use it to recruit testers or evaluate a publisher/funding conversation. A slice is not a complete game or guarantee of platform acceptance.</li>
          <li><strong>Creator-controlled release:</strong> publish a cleared browser build on your own domain or a chosen static host; keep repository and distribution credentials under your control. For an app store or game marketplace, prepare packaging, accessibility, policy, legal and release checks first.</li>
          <li><strong>Episodes, live events and merchandise:</strong> distribute original or appropriately licensed episodes on your own feed, optionally share on third-party channels, or hand off production-ready specifications to a vendor. Live exhibition/music, character merchandise and platform-specific revenue agreements require separate clearance and consent.</li>
        </ol>
        <div className="editorial-grid editorial-grid-cards">
          <div className="editorial-card"><h3>Learn and reproduce it</h3><p>Start with the same free materials we use, rather than paying for a process you can learn yourself.</p><p><Link href="/creator-readiness/">Creator Readiness gift kit and Spark</Link></p><p><a href="https://50ways.loptrlab.com/">50 Ways production learning path</a></p><p><a href="https://github.com/Loptr-Lab/training">Loptr Lab Training repository</a></p></div>
          <div className="editorial-card"><h3>Keep the source</h3><p>A scoped engagement includes an asset manifest, editable files, build instructions, test evidence, credits and limitations. The creator approves any publication or transfer.</p><p><a href="https://github.com/ibloud/sewers-and-shadows-bot">Historical game source and provenance</a></p><p><a href="https://atmosphere.loptrlab.com/#creative-briefs">Creative brief and work handoff</a></p></div>
        </div>
        <h3>Illustrative add-on scope and rates</h3>
        <ul>
          <li><strong>Custom revival:</strong> $75/hour for agreed incremental work, with written estimate and cap.</li>
          <li><strong>Original 2D character kit:</strong> from $350; scope includes turnaround, wardrobe, palette, expression and handoff brief.</li>
          <li><strong>3D model:</strong> from $800; separate body rig from $500 and facial rig from $500. File format and target engine agreed before work begins.</li>
          <li><strong>Original episode:</strong> from $400 for a bounded short production scope; final quote defines assets, performance, revisions and rights.</li>
        </ul>
        <p>As documented workflows become repeatable, the cost of self-service falls. More custom research and production require more approved labor, not a surcharge for using accessible controls or repairing our mistakes. These are proposed starting rates only. No services are open for booking; no payment, enrollment or ownership claim is required to explore the demo.</p>
      </section>
      <section className="editorial-card editorial-card-spaced" aria-labelledby="service-origin">
        <h2 id="service-origin">What this taught us to offer</h2>
        <p>We do not start with an expensive campaign. We show one meaningful change to an asset the creator already has. Then we scope the work they want help implementing.</p>
        <ul>
          <li><strong>Free 15-minute spark:</strong> one existing asset, one opportunity, one practical next step.</li>
          <li><strong>$150 Creative Project Blueprint:</strong> the separate bounded production-preparation brief.</li>
          <li><strong>$1,500 strategy brief:</strong> research, rights questions, baseline, 90-day plan and self-implementation handoff.</li>
          <li><strong>$4,000 guided pilot:</strong> one creator, one objective, one workstream and 90 days of limited, agreed testing and measurement.</li>
          <li><strong>$8,000 expanded pilot:</strong> two separately scoped and costed workstreams, such as content and commerce.</li>
        </ul>
        <p>These are proposed service prices, not an active checkout or a promise of revenue or delivery. We benchmark scope against Neighborhood Art Supply and The Futur, qualify the client first, then estimate labor, direct expenses, risk reserves and payment costs. The <Link href="/field-notes/one-billion-mission/#reactor-service-fees">full fee and break-even rationale</Link> explains the comparable offers, our costs and staged written agreements. The shop preparations remain hidden and unavailable until delivery and payment terms are ready.</p>
        <p>Our first experiment is the precursor to the model. The <Link href="/field-notes/hip-hop-lives-beyond-the-feed/">Scru Face Jean case</Link> applies the method to a real creator’s existing channels and independent catalogue. Neither example makes the artist our client. Participation is not for sale; professional work requires fair compensation and an agreed scope.</p>
        <Link className="button secondary" href="/field-notes/one-billion-mission/#reactor-service-fees">READ THE SERVICE MODEL</Link>
      </section>
      <p><strong>Play it forward:</strong> use what you have first. Make one useful thing, document it, measure what it changes, and give the next creator a practical example they can adapt.</p>
      <RelatedFieldNotes current="from-character-to-commerce" />
    </article>
    <SiteDirectoryFooter tagline="INDEPENDENT · FAN-LED · ACCESSIBLE · FIELD NOTES"/>
  </main>;
}
