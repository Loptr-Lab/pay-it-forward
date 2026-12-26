import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { SITE_ORIGIN, definePageMetadata } from "@/lib/site-metadata";
import Breadcrumbs from "../../components/Breadcrumbs";
import RelatedFieldNotes from "../../components/RelatedFieldNotes";
import SiteDirectoryFooter from "../../components/SiteDirectoryFooter";

const title = "Who Gets to Steer? Choosing an Open Rules Foundation";
const path = "/field-notes/who-gets-to-steer/";
const description = "Why Loptr Lab is evaluating Fate Condensed, preserving Ink branches, and testing the airship bridge as a story about survival, freedom and accessible participation.";
const prototype = "https://loptrlab.com/50-ways.html";
const openingArt = "https://loptrlab.com/assets/50-ways/nebuchadnezzar-bridge.webp";

export const metadata: Metadata = definePageMetadata({
  title: title + " | PLAY IT FORWARD",
  description,
  alternates: { canonical: SITE_ORIGIN + path },
  openGraph: { title, description, url: SITE_ORIGIN + path, type: "article", publishedTime: "2026-12-26" },
});

export default function Page() {
  return <main className="field-notes">
    <article className="editorial-article editorial-article-spaced">
      <Breadcrumbs items={[{label:"Home",href:"/"},{label:"Field Notes",href:"/field-notes/"},{label:title,href:path}]} />
      <p className="eyebrow">PLAY IT FORWARD · FIELD NOTES 041 · GAME DESIGN · <time dateTime="2026-12-26">DECEMBER 26, 2026</time></p>
      <h1 className="editorial-title-wide">WHO GETS<br/><em>TO STEER?</em></h1>
      <p className="editorial-lede-fluid">An airship can escape a burning castle without anyone on board becoming free. We chose a proposed rules foundation that lets us explore both outcomes instead of making every story end with a winner and a loser.</p>
      <figure className="editorial-media-figure">
        <Image src={openingArt} alt="Violet grips the airship’s brass controls while Sebastien watches from the doorway and the sky castle burns beyond the windows." width={1200} height={900} unoptimized />
        <figcaption className="editorial-note">The Nebuchadnezzar, our original AI-assisted opening-scene concept for the existing <a href={prototype}>50 Ways to Leave Another browser prototype</a>. It illustrates the immediate narrative situation, not a finished vehicle model or game environment.</figcaption>
      </figure>
      <section className="editorial-card editorial-card-spaced" aria-labelledby="what-works">
        <h2 id="what-works">Start with the choices that already work</h2>
        <p>Violet is already at the controls when Sebastien arrives. In the browser review scene, the player can admit uncertainty, give the expected answer or ask him to explain his own intentions. The choices alter displayed trust, freedom and control, changing later dialogue and the resolution. Players can restart and optionally use the prototype PIXIE reader, which reads the scene and available choices aloud using the browser’s speech synthesis. The original text remains available independently of sound.</p>
        <a className="button primary" href={prototype}>TRY THE FREE BROWSER STORY</a>
        <p>This is a working educational branching prototype, not an airship simulation, a complete Ink runtime, or a Fate implementation. Its existing <a href="https://loptrlab.com/stories/50-ways-to-leave-another/prototype.ink">Ink source</a> and <Link href="/adventure/the-exit-is-still-free/">related free adventure</Link> illustrate why we preserve the authored branches. The later audition memory is a distinct scene, not evidence of an implemented bridge system.</p>
      </section>
      <h2 id="why-fate">Why Fate Condensed, and why not another engine?</h2>
      <p><a href="https://evilhat.com/product/fate-condensed/">Evil Hat’s Fate Condensed</a> provides a concise, setting-neutral foundation for situations in which character motives, capabilities and consequences matter. The smaller rules reference gives us a practical starting point for writers, developers and new players. Its optional countdown and consequence tools suggest ways to express pressure and risk without turning everything into combat or a points competition. We chose it for evaluation, not as a mandatory replacement for our existing games.</p>
      <div className="editorial-grid editorial-grid-cards">
        <section className="editorial-card"><h3>Authored story · Ink</h3><p><a href="https://www.inklestudios.com/ink/">Ink, by inkle</a>, is a narrative language designed to express branching stories and integrate into games. Our scripts already record choices and changing meanings. Preserve that authoring path; do not require writers to become systems programmers.</p></section>
        <section className="editorial-card"><h3>Rules to evaluate · Fate Condensed</h3><p>Test a small, versioned rules adapter for resolving uncertainty and consequences. Keep narrative meaning separate from the immediate physical outcome. No Fate mechanics have been wired into the public bridge prototype.</p></section>
        <section className="editorial-card"><h3>Existing infrastructure · Veiled Dominion</h3><p>Keep experimental rules, save-state records and validation in the <a href="https://github.com/Loptr-Lab/veiled-dominion-engine">existing engine repository</a>. Its browser projects and four-player strategy rules retain their own boundaries. This is a proposed compatible experiment, not a merged gameplay change or a new shared canon.</p></section>
      </div>
      <h2 id="bridge-systems">What we still need to build: the bridge</h2>
      <p>Our next proposed experiment treats the airship as a small, understandable shared system. The player should be able to read its condition, make a choice and understand what that choice changed. These are original design questions, not adopted Fate mechanics, engineering specifications or promises of a flight simulator.</p>
      <ul>
        <li><strong>Lift and fuel:</strong> visible indicators of whether the ship can remain aloft and how much time or energy a choice consumes.</li>
        <li><strong>Crew and repair:</strong> what help is available, what can be repaired and which task requires collaboration or an alternative.</li>
        <li><strong>Trust:</strong> does the crew share truthful information and cooperate voluntarily?</li>
        <li><strong>Freedom and survival:</strong> getting the ship out of danger is a different outcome from Violet retaining control of her own life. A successful rescue does not compel a relationship or surrender.</li>
      </ul>
      <p>First test one scene with a deliberately small set of choices. Show the reasons for changing state, preserve a no-action or safe-exit route, and replay choices against a fixed starting state. Measure comprehension rather than treating completion or obedience as success. If the bridge helps players understand the story, we can expand it later. No third-party vehicle, multiplayer or production rendering integration is implied.</p>
      <h2 id="historical-references">Music, story and shared responsibility: the precedents</h2>
      <p>For our founder, Abney Park’s <a href="https://www.abneypark.com/airshippirates/">Airship Pirates</a> is a personally meaningful creative reference. Its publisher describes an airship roleplaying setting developed from the band’s music; the <a href="https://www.abneypark.com/airshippirates/system.html">published system description</a> identifies its own Heresy Engine lineage. It demonstrates that a music-led world can grow into tabletop participation. We are not adopting its lore, rules text, artwork or recordings, and we do not claim a relationship or permission.</p>
      <p><a href="https://gunsoficarus.com/gameplay/airship-combat/">Guns of Icarus Alliance</a> offers a separate, verified game reference: it describes cooperative four-person airship crews with specialized responsibilities. For our story, shared responsibility is the useful design idea, not competitive combat or a recreation of that game. Violet’s ship, story and objectives remain our own creative development.</p>
      <h2 id="accessibility">Accessibility is a design responsibility, not a rulebook feature</h2>
      <p>Evil Hat’s separately published <a href="https://evilhat.com/product/fate-accessibility-toolkit/">Fate Accessibility Toolkit</a> describes advice informed by disabled contributors, including welcoming disabled players and representing disabled characters. Its published product description makes it a relevant evaluation reference. We have not purchased or incorporated the toolkit, copied its text, or established any additional open-license permissions for it.</p>
      <p>Our next version must test plain-language choices, non-color state labels, keyboard operation, optional narration, adjustable text, reduced motion, no mandatory timed input and a clear way to disengage. Invite disabled players to test on their own devices and preferred assistive technologies under a fairly compensated, agreed pilot scope. Automated browser tests are not proof of physical iPad or VoiceOver accessibility.</p>
      <h2 id="rights-and-commercial">Open rules do not mean a free commercial production</h2>
      <p>The <a href="https://faterpg.com/official-licensing-fate">official Fate licensing page</a> identifies downloadable system reference documents and directs creators to the original files for reuse. <a href="https://faterpg.com/official-licensing-fate/cc">Its CC-BY 3.0 guidance</a> provides a route to adapt the designated Fate Condensed rules text, subject to its required attribution. Credit Evil Hat Productions and the listed creators: PK Sullivan, Lara Turner, Fred Hicks, Richard Bellingham, Robert Hanz and Sophie Lagacé. Record the precise SRD version, license notice and any adaptations before implementing or distributing it. No Fate text or logo is reproduced here. Ink’s MIT-licensed software is a separate dependency; preserve any applicable notices when using it.</p>
      <p>Rules, code, original story, music, visual references and the rights to distribute each belong in separate provenance records. An open rules license does not give us Abney Park’s music, a third party’s name, trademark, illustration or setting, or a blanket license to the separately published accessibility book. Before a paid commercial evaluation, review rights and scope, budget human design and accessibility labor, obtain separate approvals and document the limits of the proposed service. Playing the public prototype remains free and voluntary; there is no commercial product, partnership, investment offer or promise of payment here.</p>
      <p><strong>Our principle:</strong> choose infrastructure that lets people create, play, learn and leave on their own terms. The system should support the story instead of deciding what freedom means for the person inside it.</p>
      <p className="editorial-note">Independent Loptr Lab editorial development record. Sources checked December 26, 2026. Text prepared with AI assistance and subject to founder review.</p>
      <RelatedFieldNotes current="who-gets-to-steer" />
    </article>
    <SiteDirectoryFooter tagline="INDEPENDENT · FAN-LED · ACCESSIBLE · FIELD NOTES" />
  </main>;
}
