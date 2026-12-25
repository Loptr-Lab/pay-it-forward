import RelatedFieldNotes from "../../components/RelatedFieldNotes";
import { SITE_ORIGIN, definePageMetadata } from "@/lib/site-metadata";
import Link from "next/link";
import type { Metadata } from "next";
import Breadcrumbs from "../../components/Breadcrumbs";
import SiteDirectoryFooter from "../../components/SiteDirectoryFooter";

const title = "Build the Experience Before You Market the Product";
const path = "/field-notes/build-the-experience-before-you-market/";
const canonical = SITE_ORIGIN + path;
const description = "The Road to Wembley: an event-led pre-alpha case study in reusable creative work, accessible fan participation and evidence before scaling.";

export const metadata: Metadata = definePageMetadata({
  title: title + " | PLAY IT FORWARD",
  description,
  alternates: { canonical },
  openGraph: { title, description, url: canonical, type: "article" },
});

export default function Page() {
  return <main className="field-notes">
    <header className="topbar page-pathways"><nav aria-label="Page pathways"><Link href="/">Home</Link><Link href="/field-notes/">Field Notes</Link><a href="https://loptrlab.com/training/">Loptr Lab Training ↗</a></nav></header>
    <article className="editorial-article editorial-article-spaced">
      <Breadcrumbs items={[{label:"Home",href:"/"},{label:"Field Notes",href:"/field-notes/"},{label:title,href:path}]}/>
      <p className="eyebrow">PLAY IT FORWARD · FIELD NOTES 020 · 6 DECEMBER 2026</p>
      <h1 className="editorial-title-wide">BUILD THE EXPERIENCE<br/><em>BEFORE YOU MARKET THE PRODUCT.</em></h1>
      <p className="editorial-lede-fluid">A concert announcement can become more than a social media campaign. It can become a deadline for a small, playable experiment that builds an artist’s creative world, documents its value, and lets people participate on their own terms.</p>

      <p>When Ren announced Wembley, the natural reaction might have been to share the announcement and move on. Instead, the work around Play It Forward started turning the public event into a creative brief. What could a traveler discover on the way to the show? Could music, a remembered London visit, a secret garden and an existing fictional universe be connected through choices rather than through advertising?</p>
      <p>This field note is a retrospective on the independent Road to Wembley experiment, not an announcement of a relationship with Ren, his management, the festival or any venue. The concert belongs to the artist. The prototype and the development questions belong to the independent creator. That distinction is essential to the method.</p>

      <h2>The pattern: event-led transmedia pre-alpha</h2>
      <p>The repeatable system visible in this work is <strong>event-led transmedia pre-alpha</strong>: notice a cultural moment, look for an authentic connection in an existing creative archive, turn it into the smallest interactive experience worth testing, and leave behind assets and evidence that survive the event itself. This is a proposed descriptive name for the pattern, not a claim to have invented an established marketing discipline.</p>
      <p>Pre-alpha is a stage of development, not a promise that everything is ready. In this case, it creates a bounded place to test a story, a technical implementation and an audience invitation before investing in a large production. Marketing becomes one application of the creative work, rather than the reason to manufacture disposable content.</p>

      <h2>What actually happened in the Wembley experiment</h2>
      <ol>
        <li><strong>Choose an anchor.</strong> Ren’s <a href="https://www.youtube.com/watch?v=nzUqnJb5Xaw">public concert announcement</a> supplied a real-world horizon. The <a href="https://www.ovoarena.co.uk/events/detail/ren">venue event listing</a> remains the source for show information. The event is a reason to create now, not permission to speak for the artist.</li>
        <li><strong>Recover the material already available.</strong> A remembered stay at Wolf’s Tavern, Room #5 and the Secret Garden became the starting point. <a href="https://github.com/ibloud/battle-the-beast">Battle the Beast</a> supplied a documented historical precedent for nonlinear narrative, music as navigation and thresholds between realms. Only transferable design principles enter the original work; franchise expression remains separate.</li>
        <li><strong>Build the smallest playable world.</strong> <Link href="/tour-resilience/london/#road-to-wembley">The Road to Wembley</Link> connects travel discovery to <Link href="/adventure/the-exit-is-still-free/">The Exit Is Still Free</Link>. Ink lets the author test different outcomes before commissioning a full game. A festival reference becomes a false lead, while London history becomes the basis of original riddles.</li>
        <li><strong>Use real constraints as design tests.</strong> The first version assumed access to Room #5 and its garden. The review exposed the flaw: a guest may be elsewhere, a venue may be inaccessible, or a player may find nothing. The portable clue gives equal narrative access, while a missed-discovery ending respects people who choose to move on. Accessibility is an architectural decision, not a feature to add after release.</li>
        <li><strong>Resolve the story before asking for another action.</strong> The Obsidian Realm ends at an optional DUET invitation. The Yellow Door introduces a separate listening adventure, with a visitor rather than a presumed insider, optional community membership and the concert announcement. The Unclaimed Crown offers surrender or mutual rejection of the throne; both close the immediate emotional conflict. A player does not owe a click, purchase or another chapter to receive an ending.</li>
        <li><strong>Translate the work into reusable formats.</strong> The same material can become a story map, a playable prototype, an original manga-style teaser, a creator lesson and an investor overview. The <Link href="/adventure/atlas/">Adventure Atlas</Link> distinguishes routes, independent realms and proposed expansion. Each format has a purpose, rather than merely repeating the same promotion.</li>
        <li><strong>Review before release.</strong> The <a href="https://github.com/Loptr-Lab/pay-it-forward/pull/95">development PR</a> records the revisions. At the reviewed story revision, structural checks reported 27 reachable scenes, 67 choices and seven endings. The later Derry threshold revision adds one scene and five choices: 28 reachable scenes, 72 choices, seven endings. Derry is a separate review record, and the Forensics Trail remains an optional evidence exercise, not a required narrative branch. The portfolio world map groups independent projects by their purpose and status. These are implementation observations, not audience outcomes. Browser acceptance, physical iPad and VoiceOver testing, editorial review and rights clearance remain separate gates.</li>
      </ol>

      <h2>Why this is a marketing system rather than just a campaign</h2>
      <p>The work moves back and forth between story, technical design, audience experience and distribution. A problem with a travel route produces a better narrative choice. A story decision produces a new visual asset. A prototype becomes evidence for a potential partner or investor. An audience response, when one is actually received, can inform a later revision.</p>
      <p>The useful distinction is between borrowing attention and building value. A public event may create attention. The creator’s own characters, writing, reusable code, documented decisions and relationships create assets that can continue after the event. The test is whether the work would still make sense if the artist never saw it, never shared it or declined any future collaboration.</p>

      <h2>Commerce should belong to the experience</h2>
      <p>A story object can lead to a real product. A listening sequence can lead to an artist’s official music, membership or merchandise. A travel adventure can lead to an accommodation listing. In this prototype, these destinations are optional; external merchants retain checkout. No affiliation, commission or sales attribution is claimed. Future creator or venue partnerships require agreed terms and permissions.</p>
      <p>For an artist with a Bandcamp catalog, the same structure could start with a song already released. An original story or visual companion might invite someone to listen, explore the catalog, discover the people who made it and optionally buy a recording or a meaningful physical object. The story must still function for a fan who buys nothing.</p>
      <p>Music and images also require stewardship. A review teaser can explore an editing idea with a supplied soundtrack, but that does not establish permission for public release. Verify the relevant composition, recording, visual and other rights before publishing; choose original or appropriately cleared material when permission is unavailable. A film or song reference is not a license.</p>

      <h2>How another independent artist can start</h2>
      <p>Begin with one event or release and one audience question. Set an affordable time and spending cap. Inventory existing songs, original artwork, stories and technical assets. Decide what belongs to you, what is merely referenced and what requires permission. Then make one short experience that can be completed without payment, private access or a social account.</p>
      <p>Choose a small review group. Ask them to complete the experience without coaching, identify where they got stuck, describe the story in their own words and tell you whether the next action felt meaningful. Fix broken navigation, confusing endings, inaccessible controls and misleading commercial claims before inviting a larger audience. Publish a concise development record, then reuse the same cleared assets for the platforms where your listeners already gather.</p>
      <p>Scale only when the evidence supports it. An artist should not have to build an expensive game to learn whether a two-minute interactive scene, an illustrated story or a listening companion works. The smallest useful prototype is enough to start.</p>

      <h2>Evidence for the next investment decision</h2>
      <ul>
        <li><strong>Creative:</strong> Can people understand the characters, resolve the story and distinguish the original world from external references?</li>
        <li><strong>Technical:</strong> Do all reachable paths have a meaningful exit? Do keyboard, screen-reader and mobile tests pass?</li>
        <li><strong>Audience:</strong> Do consenting testers complete the experience, return voluntarily or find the music relevant? Record actual observations rather than treating clicks as loyalty.</li>
        <li><strong>Commercial:</strong> Do people choose the optional artist or merchant destination? Actual sales and referral arrangements must be verified separately.</li>
        <li><strong>Sustainability:</strong> How many hours, revisions and actual costs did the experiment require? Which assets can be reused without new licensing or technical debt?</li>
      </ul>
      <p>These are proposed measures. The current project has a documented prototype and revision history, not demonstrated conversion, revenue, market fit or return on investment. Do not present a campaign’s theoretical funnel as a proven business model.</p>

      <h2>The larger lesson</h2>
      <p>Independent artists do not need to wait for a label, a publisher or a sponsor to start investigating their own creative potential. They can use a cultural moment as a reason to make a small thing, preserve what they learn, and invite people into a world that remains theirs to develop. The point of pre-alpha is not to make unfinished work look finished. It is to learn early enough that the next decision costs less and means more.</p>
      <p>The exit is still open. That principle applies to the player, the artist, and the business relationship.</p>

      <h2>Inspect the working example</h2>
      <p><Link href="/tour-resilience/london/#road-to-wembley">Road to Wembley</Link> · <Link href="/adventure/the-exit-is-still-free/">Playable adventure</Link> · <Link href="/adventure/atlas/">Adventure Atlas</Link> · <Link href="/adventure/">Build your own adventure</Link></p>
      <p>Related field notes: <Link href="/field-notes/from-prompt-to-proof/">From Prompt to Proof</Link>, <Link href="/field-notes/who-defines-victory/">Who Defines Victory?</Link>, <Link href="/field-notes/when-the-pass-is-the-clue/">When the Pass Is the Clue</Link>, and <Link href="/field-notes/the-art-of-staying-independent/">The Art of Staying Independent</Link>. Historical design precedents: <a href="https://github.com/ibloud/battle-the-beast/blob/main/docs/VEILED_DOMINION_LINEAGE.md">Battle the Beast lineage</a> and <a href="https://github.com/Loptr-Lab/training/blob/main/docs/NARRATIVE_CONTINUITY_INK.md">Narrative Continuity Under Code Change</a>.</p>
    </article>
    <RelatedFieldNotes current="build-the-experience-before-you-market"/>
    <SiteDirectoryFooter tagline="INDEPENDENT · FAN-LED · ACCESSIBLE · FIELD NOTES"/>
  </main>;
}
