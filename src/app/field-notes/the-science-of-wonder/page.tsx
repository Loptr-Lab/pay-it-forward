import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { SITE_ORIGIN, definePageMetadata } from "@/lib/site-metadata";
import Breadcrumbs from "../../components/Breadcrumbs";
import RelatedFieldNotes from "../../components/RelatedFieldNotes";
import ScullyEffectVideo from "../../components/ScullyEffectVideo";
import SiteDirectoryFooter from "../../components/SiteDirectoryFooter";

const title = "The Science of Wonder: When the Scully Effect Meets YouTube";
const path = "/field-notes/the-science-of-wonder/";
const description = "From music-led stories and the desert rose to women in science, evidence-based learning, creative ownership and a proposed playable science challenge.";
const specimen = "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Adenium_obesum_-_Marie_Selby_Botanical_Gardens_-_Sarasota,_Florida_-_DSC01083.jpg/500px-Adenium_obesum_-_Marie_Selby_Botanical_Gardens_-_Sarasota,_Florida_-_DSC01083.jpg";
const specimenSource = "https://commons.wikimedia.org/wiki/File:Adenium_obesum_-_Marie_Selby_Botanical_Gardens_-_Sarasota,_Florida_-_DSC01083.jpg";
const kew = "https://powo.science.kew.org/taxon/urn%3Alsid%3Aipni.org%3ANames%3A76369-1";
const roseRealm = "https://ibloud.github.io/ecosystem/projects/deaths-daughter/#manuscript";
const threshold = "https://loptrlab.com/training/threshold.html";

export const metadata: Metadata = definePageMetadata({
  title: title + " | PLAY IT FORWARD", description,
  alternates: { canonical: SITE_ORIGIN + path },
  openGraph: { title, description, url: SITE_ORIGIN + path, type: "article", publishedTime: "2026-12-26" },
});

export default function Page() {
  return <main className="field-notes">
    <article className="editorial-article editorial-article-spaced">
      <Breadcrumbs items={[{label:"Home",href:"/"},{label:"Field Notes",href:"/field-notes/"},{label:title,href:path}]} />
      <p className="eyebrow">PLAY IT FORWARD · FIELD NOTES 042 · SCIENCE, MUSIC &amp; CULTURE · <time dateTime="2026-12-26">DECEMBER 26, 2026</time></p>
      <header className="editorial-spotlight editorial-portrait-spotlight">
        <div>
          <h1 className="editorial-title-wide">THE SCIENCE<br/><em>OF WONDER.</em></h1>
          <p className="editorial-lede-fluid">What if the YouTube Effect taught us to play science? A song can make us curious about a desert rose; a woman scientist can help us ask why it survives. A game can give us a reason to test the answer ourselves.</p>
          <p>For Loptr Lab, wonder is not the enemy of evidence. We can show how music, folklore and scientific inquiry became part of an original story, and then let a new learner choose where to begin.</p>
          <a className="button primary" href="#play-the-question">TRY THE FREE 15-MINUTE CHALLENGE</a>
        </div>
        <figure className="editorial-spot-art">
          <Image src={specimen} alt="A living desert rose specimen with a thick swollen base, branching gray stems and bright pink blossoms in a shallow pot." width={500} height={676} unoptimized />
          <figcaption className="editorial-note">Adenium obesum, Marie Selby Botanical Gardens, Sarasota, Florida (2017). Photo: Daderot, <a href={specimenSource}>Wikimedia Commons</a>, <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0 1.0</a>. Real plant, not fantasy terrain.</figcaption>
        </figure>
      </header>

      <h2 id="music-to-science">Follow the trail, from a song to a question</h2>
      <p>Our founder’s public creative record gives this idea a history. The Scully Effect and Women of Science Tarot are comparative references for this article, not claims that they originated the story.</p>
      <div className="editorial-grid editorial-grid-cards">
        <section className="editorial-card"><h3>2024 · Music opens a door</h3><p>The <a href="https://bsky.app/profile/ibloud.xyz/post/3kohpy3vhvl2y">Keep Dreaming</a> and <a href="https://bsky.app/profile/ibloud.xyz/post/3koiywfio2o2r">desert-themed GerryLand</a> posts document a music-led imaginative starting point.</p></section>
        <section className="editorial-card"><h3>2025 · The missing pieces</h3><p>A <a href="https://bsky.app/profile/ibloud.xyz/post/3lt4yq42u5224">July reflection</a> connects a reactor community with fictional Gaia and Urban Alien Adventures. On <a href="https://bsky.app/profile/ibloud.xyz/post/3lvb6l2nuuk2v">July 31</a>, Dominique recalls childhood PBS, science videos, the grounding perspective of cosmic scale, and the comfort of mythology. A <a href="https://bsky.app/profile/ibloud.xyz/post/3m6zrzouhrc2h">December entry</a> identifies sentient Gaia as fiction. The memory is valuable without turning a story into a factual claim.</p></section>
        <section className="editorial-card"><h3>2026 · Discovery becomes play</h3><p>The <a href="https://bsky.app/profile/ibloud.xyz/post/3mjzvxdr4pc2a">April 21 Sting and Jaguar advertising reference</a> considers how a song reaches new listeners. On April 22, a <a href="https://bsky.app/profile/ibloud.xyz/post/3mk4rarrta22a">Stevie Knight Patreon and reactor-community appreciation</a> leads into the <a href="https://bsky.app/profile/ibloud.xyz/post/3mk4sfuhdl22v">“Desert Rose” / Adenium botanical reference</a>, then a <a href="https://bsky.app/profile/ibloud.xyz/post/3mk4svdzsbk2q">fictional UAA communication challenge</a> involving low-tech invention, esports and performance. That sequence documents the positive side of discovery: an audience can follow a cultural reference into a new subject and a creative task.</p></section>
      </div>
      <p>A later <a href="https://bsky.app/profile/ibloud.xyz/post/3mmyif5bvf22m">May 29 reflection</a> considers dreams, ancestral intuition and spiritual symbolism. We preserve those personal and cultural meanings without treating intuition, an aura, or a dream as evidence for a physical mechanism.</p>

      <h2 id="women-in-science">The Scully Effect asks who gets to be a scientist</h2>
      <ScullyEffectVideo />
      <p>Dana Scully of <em>The X-Files</em> is a familiar example of a fictional woman who investigates extraordinary claims by demanding evidence. The <a href="https://geenadavisinstitute.org/wp-content/uploads/2024/01/x-files-scully-effect-report-geena-davis-institute.pdf">Geena Davis Institute’s 2018 Scully Effect study</a> used a weighted, opt-in US survey of 2,021 women age 25 and older. Of respondents familiar with Scully, 63% credited her with greater confidence in succeeding in a male-dominated profession. Among medium/heavy viewers, 24% reported having worked in STEM compared with 16% of non/light viewers. These are self-reports and associations, not proof that watching the show caused a career decision.</p>
      <div className="editorial-grid editorial-grid-cards">
        <section className="editorial-card"><h3>Representation</h3><p>Brewer and Ley’s <a href="https://udspace.udel.edu/handle/19716/37393">randomized experiment with 311 university students</a> found that one of Emily Graslie’s <em>The Brain Scoop</em> YouTube videos improved perceptions of scientists and awareness of gender bias. It did not demonstrate an increase in science interest or establish a career outcome.</p></section>
        <section className="editorial-card"><h3>Learning</h3><p>A <a href="https://link.springer.com/article/10.1007/s40573-024-00171-6">2024 study of 102 secondary-school students</a> found greater learning gains with explanatory videos than text-only material in a particular 60-minute science lesson; more video choice did not significantly improve gains. That is evidence about that lesson, not our game.</p></section>
        <section className="editorial-card"><h3>Choice, not conversion</h3><p>A <a href="https://doi.org/10.1038/s41562-026-02421-8">large randomized 2026 Ecuador study</a> of online role-model interviews found context-dependent changes in major choice, including effects moving girls away from STEM. Representation alone cannot fix every structural barrier. Measure what learners actually understand and whether their choices are informed, not how many select a prescribed career.</p></section>
      </div>
      <p>Put real women’s work where learners can find it. Emily Graslie demonstrates museum science communication; <a href="https://sciencereligiondialogue.org/resources/profiles-listing/baxter/">Dr. Raven Baxter’s science-communication profile</a> offers another crossover between culture and education. The <a href="https://startalkmedia.com/show/cosmic-queries-astro-lore-with-moiya-mctier/">StarTalk conversation with astrophysicist and folklorist Moiya McTier</a> is an especially useful model for distinguishing human stories about the sky from evidence about how it works. Related episodes include <a href="https://startalkmedia.com/show/hidden-figures-with-margot-lee-shetterly-and-janelle-monae/">Hidden Figures</a> and <a href="https://startalkmedia.com/show/tuning-science-tv-mayim-bialik/">science on television with Mayim Bialik</a>.</p>

      <h2 id="symbol-and-evidence">A desert rose can be three different things</h2>
      <p><strong>Botany:</strong> <a href={kew}>Kew’s Plants of the World Online</a> identifies Adenium obesum as a semisucculent shrub of African and Arabian dry habitats. <a href="https://plants.ces.ncsu.edu/plants/adenium-obesum/">NC State Extension</a> describes the thick succulent base, drought tolerance and propagation routes. Its sap is poisonous and excess moisture can cause rot; this is a reading and simulation exercise, not advice to handle, ingest or experiment on the living plant.</p>
      <p><strong>Symbol:</strong> a desert rose can evoke endurance, fragility and life under pressure. Our <a href={roseRealm}>Death’s Daughter Rose Mountain location study</a> uses a rose fused into a mountain, with a guarded bud at the threshold. It is original fictional environment art, not an Adenium specimen, a scientific depiction of mineral formation, or evidence for a supernatural event.</p>
      <p><strong>Learning device:</strong> the <a href="https://mitpress.mit.edu/9780262539937/women-of-science-tarot/">Women of Science Tarot</a> by Massive Science, with artwork by Matteo Farinella, represents 56 women in STEM on the minor arcana and uses scientific concepts in the major arcana to prompt storytelling. Its <a href="https://massivesci.com/tarot/">original project</a> shows how a symbolic format can create an educational entry point. A card can prompt a question; it cannot predict an outcome or establish a scientific fact. We do not reproduce its cards, art or text.</p>

      <section className="editorial-card editorial-card-spaced" id="play-the-question" aria-labelledby="question-title">
        <p className="eyebrow">FREE 15-MINUTE EXERCISE · PAPER OR SCREEN · NO ACCOUNT REQUIRED</p>
        <h2 id="question-title">Play the question: can the rose survive?</h2>
        <p>This free tabletop-style challenge is complete enough to try by reading the steps. It is not a new shipped game or a validated scientific simulation. Imagine an Adenium in a dry fictional landscape; compare two model conditions while holding the others fixed.</p>
        <ol>
          <li><strong>Observe (2 minutes):</strong> look at the photo and note the swollen base. What might it help the plant do?</li>
          <li><strong>Check (3 minutes):</strong> read the linked Kew and NC State records. Which claim can those sources support?</li>
          <li><strong>Choose (2 minutes):</strong> give two otherwise identical imaginary plants different drainage levels. Predict which condition is more likely to cause rot.</li>
          <li><strong>Test and revise (3 minutes):</strong> check the Extension account of over-wet soil. Compare your prediction with the source, and change it if the evidence warrants. This qualitative model does not predict real growth rates.</li>
          <li><strong>Reflect (5 minutes):</strong> state one botanical fact, one question you still have, and one symbolic meaning of survival in the story. Keep the fact and interpretation separate.</li>
        </ol>
        <p>There is no timer, score, purchase, posting requirement or required plant handling. Pause or use text, audio or a trusted helper at your own pace. A future accessible browser version should test keyboard operation, large text and optional narration with actual learners. Pay specialist reviewers and testers under agreed terms; measure comprehension and confidence separately.</p>
        <a className="button secondary" href={threshold}>EXPLORE THE EXISTING THRESHOLD TRAINING</a>
      </section>
      <h2 id="connect-the-evidence">Use the source trails that already exist</h2>
      <p>Our proposed Threshold and PIXIE bridge adds only the missing connection between story questions and reliable sources, not another science network. Read public resources without mandatory sign-in. If participants want to share, use a source link, title, author or institution, date, DOI where applicable, what it supports, and what remains uncertain.</p>
      <div className="editorial-grid editorial-grid-cards">
        <section className="editorial-card"><h3>Find a science conversation</h3><p><a href="https://atproto.science/">ATProto Science</a> and its <a href="https://atproto.science/projects/">projects</a> already explore research interoperability. <a href="https://astrosky.eco/">AstroSky</a> is a separate astronomy community; <a href="https://bsky.app/profile/bossett.social/feed/for-science">For Science</a> offers a curated discovery feed. Follow the evidence back to its source.</p></section>
        <section className="editorial-card"><h3>Keep an attributable trail</h3><p><a href="https://semble.so/explore">Semble’s public alpha</a> explores collaborative link collections and annotations within the <a href="https://cosmik.network/">Cosmik</a> social-knowledge effort. Optional public source trails could complement a private learner’s notes. Do not publish diagnoses, private reflections or another person’s work.</p></section>
        <section className="editorial-card"><h3>Validate the record</h3><p><a href="https://openalex.org/">OpenAlex</a> provides CC0 scholarly metadata; <a href="https://www.crossref.org/documentation/retrieve-metadata/rest-api/">Crossref’s REST documentation</a> explains DOI metadata access. Metadata is not a licence to reproduce articles or abstracts, and a social identity does not establish scientific qualifications. These are proposed connections, not current integrations.</p></section>
      </div>

      <h2 id="evergreen-creative-work">How can science storytelling sustain creative work?</h2>
      <p><a href="https://kurzgesagt.org/who-we-are">Kurzgesagt</a> offers a useful independent precedent: source-led research, subject-expert review and a recognizable illustration and animation practice underpin its <a href="https://kurzgesagt.org/what-we-do?visit=videos">video work</a>. Its <a href="https://shop-us.kurzgesagt.org/collections/calendar/products/12-027-human-era-calendar">12,027 Human Era Calendar</a> puts ancestral stories alongside scientific explanations, the <a href="https://shop-us.kurzgesagt.org/collections/calendar/products/space-video-artbook">Space Video Artbook</a> develops an enduring product from production materials, and <a href="https://store.steampowered.com/app/2719750/Star_Birds/">Star Birds</a> extends the creative vocabulary into a game collaboration with Toukana. The shop <a href="https://shop-us.kurzgesagt.org/pages/about-us">reports that it funds around 60% of its YouTube channel</a>; that is its own funding description, not a published profit figure or benchmark for us.</p>
      <p>Our opportunity is smaller: build one source-reviewed, accessible scene and reusable visual vocabulary, then test whether learners understand it. Keep the basic experience free. If people value the work, optional original prints, educational cards or an agreed workshop could help fund future research, writing and compensated testing. Do not borrow a creator’s branding, scientific illustrations or music without permission. This is a business-model precedent, not a partnership or forecast.</p>

      <section className="editorial-card editorial-card-spaced" id="startalk-question" aria-labelledby="startalk-title">
        <h2 id="startalk-title">A question for a future StarTalk conversation</h2>
        <p>Could music, mythology and a playable model help a learner move from awe to a testable scientific question, without confusing personal meaning with evidence? How would we measure that transition, especially for girls and women historically missing from science’s popular image?</p>
        <p>That is the question we want to explore. No episode, interview, collaboration or outreach is represented as confirmed.</p>
      </section>
      <p className="editorial-note">Source check: December 26, 2026. Historical links are the founder’s public creative record. Educational findings are attributed to the cited studies and limited to their methods; the story and proposed pilot are independent Loptr Lab development. Text drafted with AI assistance, with human editorial review required. No artist recordings, lyrics or protected tarot imagery reproduced.</p>
      <RelatedFieldNotes current="the-science-of-wonder" />
    </article>
    <SiteDirectoryFooter tagline="INDEPENDENT · FAN-LED · ACCESSIBLE · FIELD NOTES" />
  </main>;
}
