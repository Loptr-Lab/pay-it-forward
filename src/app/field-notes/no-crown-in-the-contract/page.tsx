import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { SITE_ORIGIN, definePageMetadata } from "@/lib/site-metadata";
import Breadcrumbs from "../../components/Breadcrumbs";
import RelatedFieldNotes from "../../components/RelatedFieldNotes";
import SiteDirectoryFooter from "../../components/SiteDirectoryFooter";

const title = "No Crown in the Contract";
const path = "/field-notes/no-crown-in-the-contract/";
const description = "A year-end music-led statement for creators building enduring franchise IP: protect human voices, pay for work, preserve public-domain source material, and make room for the next generation.";
const artwork = "/images/mayhem-on-air-action-plan.webp";
const alt = "Phuck Godfellow, a yellow cartoon radio host in a green cap and headphones, broadcasts beside a brass microphone and reel-to-reel recorder. Poster: Mayhem On Air. Where’s the action plan? 15 for 5.";
export const metadata: Metadata = definePageMetadata({
  title: title + " | PLAY IT FORWARD",
  description,
  alternates: { canonical: SITE_ORIGIN + path },
  openGraph: { title, description, type: "article", url: SITE_ORIGIN + path, publishedTime: "2026-12-27", images: [{ url: SITE_ORIGIN + artwork, width: 1200, height: 675, alt }] },
  twitter: { card: "summary_large_image", images: [{ url: SITE_ORIGIN + artwork, alt }] },
});

const verse = [
  "Flash in the pan? We built the stove.",
  "Clout don’t feed a crew, but the work can grow.",
  "You brought a chain; I brought the chain of title.",
  "Read the split before the cut goes viral.",
  "No throne in the booth, no tantrum in the deal.",
  "Put the terms in ink; make the handshake real.",
  "Don’t rent a voice just to sell its soul.",
  "Pay for the work, don’t buy control.",
  "A prompt’s a sketch; a take ain’t proof.",
  "Let the artist choose what leaves the booth.",
  "Don’t pinch the hook; respect where it came.",
  "Let the next voice sign its own name.",
  "Twenty-six laid bricks; twenty-seven we build.",
  "Bring in the next one, get the next one skilled.",
  "Fifteen to choose, five to make it real.",
  "No crown in the contract; put hands on the wheel.",
];
const hook = [
  "No crown in the contract.",
  "The work outlives the hype.",
  "No throne in the booth.",
  "Put the terms in black and white.",
];

export default function Page() {
  return <main className="field-notes">
    <article className="editorial-article editorial-article-spaced">
      <Breadcrumbs items={[{label:"Home",href:"/"},{label:"Field Notes",href:"/field-notes/"},{label:title,href:path}]} />
      <p className="eyebrow">PLAY IT FORWARD · FIELD NOTES 045 · YEAR-END STATEMENT · <time dateTime="2026-12-27">DECEMBER 27, 2026</time></p>
      <header className="editorial-portrait-spotlight">
        <div>
          <h1 className="editorial-title-wide">NO CROWN<br/><em>IN THE CONTRACT.</em></h1>
          <p>We are walking into 2027 with the work, not the hype. A music-led statement for the people who build stories designed to outlive any one performer, platform or personality.</p>
          <p className="editorial-note">Original draft, not a diss about a specific person. In production review: the sample-led audio is not yet ready for public release.</p>
        </div>
        <figure className="editorial-spot-art">
          <Image src={artwork} width={1200} height={675} alt={alt} unoptimized />
          <figcaption className="editorial-note">Existing Mayhem On Air concept art; original AI-assisted illustration directed by Loptr Lab. From <Link href="/field-notes/mayhem-on-air-action-plan/">Where’s the Action Plan?</Link></figcaption>
        </figure>
      </header>

      <section className="editorial-card editorial-card-spaced" aria-labelledby="verse-title">
        <p className="eyebrow">IN DEVELOPMENT · ORIGINAL WORDS</p>
        <h2 id="verse-title">One beat. Sixteen bars. A statement.</h2>
        <p>Production target: 124 BPM, a driving electro breakbeat, an assertive club-floor delivery, a radio interlude and a wider hook. The first private timing sketch used original synthesis only (62.12 seconds). The second private production proof is 78.55 seconds: human-recorded one-shot drums with original synthesizer bass and stabs. The radio break at 54.19–61.94 seconds is deliberately unvoiced; the archival media server returned an error, and there is no verified historical voice in the mix. Neither version is approved for public release.</p>
        <h3>Verse</h3>
        {Array.from({length:4},(_,i)=><p className="editorial-verse" key={i}>{verse.slice(i*4,i*4+4).map(line=><span key={line}>{line}<br/></span>)}</p>)}
        <h3>Hook (repeat twice)</h3>
        <p className="editorial-verse">{hook.map(line=><span key={line}>{line}<br/></span>)}</p>
      </section>

      <h2>We are not trying to sign everybody.</h2>
      <p>This is for the composers, performers, songwriters, music supervisors and producers who want to work with businesses developing enduring story worlds and franchise IP. Bring your own voice. Respect the scene, the agreed brief and the other people whose work makes it possible. An artist’s independent practice remains theirs; collaboration should be negotiated, not assumed.</p>
      <p>A franchise is not an extension of any one person’s ego. Continuity, composition and recording rights, production schedules and audience trust matter after the promotional cycle ends. Creative disagreement belongs in the review room, where a team can choose a revision, alternate cue or respectful exit.</p>

      <section className="editorial-card editorial-card-spaced" aria-labelledby="production">
        <p className="eyebrow">PRODUCTION METHOD · HUMAN DIRECTION</p>
        <h2 id="production">From the floppy disk to the future.</h2>
        <ol>
          <li>Start with the scene objective, emotional change, tempo range and cue length. An original AI-assisted audition can test the brief before approaching talent; it never replaces the final artist’s creative decisions.</li>
          <li>Build a sampler from genuinely public-domain material, not an indiscriminate scrape of a commercial music or generation platform. Catalogue each individual sound, creator, date, archive, item identifier, source and public-domain evidence. Keep the source file and edit boundaries, processing history and credits separate from the mix.</li>
          <li>Let collaborators propose their own lyrics, arrangement, instruments and performance. Negotiate compensation, credit, approvals, underlying IP, publishing, master and intended sync use before production. No borrowed hooks, unauthorized voices, or claims that a generated demo clears the final release.</li>
          <li>Preserve the craft: export an auditable cue map, a small one-shot sampler pack with source manifest, editable project guidance and compatible audio assets. If offered commercially later, charge for documented new production, curation, training or support, never imply exclusive ownership of public-domain sounds.</li>
        </ol>
        <h3>What we tested</h3>
        <p>Before: the original synthetic timing sketch demonstrated structure, not an archival sampling process. After: the second draft retained a fresh original arrangement and replaced the percussion with four documented human-played CC0 one-shots. This is evidence of a different production process, not proof that the mix is better.</p>
        <p>A 58.000-second WAV excerpt from that second draft was tested in Suno’s native Audio Upload on a free-plan account. The service rejected it: <q>This audio matches an existing recording. Our system matched this upload to a known recording. If you own the rights, please contact support@suno.com.</q> No audition was created, no credits spent, and no audio was altered to evade the check. This notification does not establish who owns any matched recording or why the match occurred. We requested review on December 27, 2026, using the source license and manifest. The upload remains stopped.</p>
        <p>An AI-generated support response on December 27 described the matching system as audio-level fingerprinting rather than a license-aware check, said it could not identify the matched recording or provide a source-documentation review queue, and mentioned artist verification in development without a release date. The response explicitly warned that AI can make mistakes. These are attributed support explanations, not human-confirmed policy or proof of the cause of this particular match. We are seeking human confirmation.</p>
        <p><strong>Production lesson:</strong> lawful permission to use a CC0 sound and similarity to a recording in an automated fingerprint system are separate questions. Retain the exact one-shot source records, license and hashes; do not alter a recording merely to bypass a check. No public upload, synchronization clearance, or completed audition is claimed.</p>
        <h3>Source review: what could be used, and what stays out</h3>
        <p><a href="https://citizen-dj.labs.loc.gov/">Citizen DJ</a> is a Library of Congress experiment in sample discovery. Its <a href="https://citizen-dj.labs.loc.gov/public-domain-2022/">2022 public-domain audio release</a> explains the pre-1923 recording cutoff. The <a href="https://github.com/LibraryOfCongress/citizen-dj/blob/master/guide.md">sampling ethics guide</a> separates rights and respectful use. A broad “free to reuse” catalog statement does not automatically establish public-domain status for this particular production.</p>
        <ul>
          <li><strong>Historical voice candidate:</strong> <a href="https://www.loc.gov/item/99391604/">Social and industrial justice</a>, Theodore Roosevelt, original Edison cylinder, August 1912. His historical campaign speech addresses working conditions and a living wage. The originally published 1912 recording is within the U.S. pre-1923 public-domain class; retain the <a href="https://www.loc.gov/collections/theodore-roosevelt-films/articles-and-essays/sound-recordings-of-theodore-roosevelts-voice/">full source transcript and historical context</a>. Confirm exact spoken excerpt, media-file provenance, edit timecodes and international release boundary before inserting. Not yet sampled; no current political endorsement is suggested.</li>
          <li><strong>Human-played drum source used in the private second draft:</strong> <a href="https://github.com/sfzinstruments/virtuosity_drums">Virtuosity Drums</a>, recorded by Versilian Studios and Karoryfer Samples, performed by Austin McMahon, dedicated to the public domain under <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a>. Four isolated percussion hits (kick, center snare, closed and open hi-hat) are drawn from the modern recording sessions, not historical recordings or a borrowed song. The <a href="https://github.com/sfzinstruments/virtuosity_drums/blob/9f04cf9a734527edfbb0a4eee1f674e45bbf71bc/LICENSE">pinned source license</a> and <a href="https://github.com/sfzinstruments/virtuosity_drums/tree/9f04cf9a734527edfbb0a4eee1f674e45bbf71bc/Samples">sample tree</a> establish the source. Credit Austin McMahon, Virtuosity Musical Instruments, Versilian Studios and Karoryfer Samples. Preserve each file path, hash and processing record in the private sampler manifest.</li>
          <li><strong>Hold for rights verification:</strong> the Library’s <a href="https://www.loc.gov/item/afccal000004/">Speech by Amelia Earhart</a> on women and technology is a compelling reading reference, and Citizen DJ identifies that collection as reusable. Its catalog recording date is unknown, however, and we have not established this recording’s public-domain status. It is not an approved sample. Likewise, the <a href="https://citizen-dj.labs.loc.gov/items/loc-tony-schwartz/27755/">Tony Schwartz “Listening game #2”</a> is a reuse-granted collection, not verified public-domain material for our stricter production rule. Neither appears in the draft.</li>
        </ul>
        <p className="editorial-note">Original words: AI-assisted proposal based on Dominique Devereaux / IBLoud IVXX’s creative direction. The second draft includes human-performed CC0 drum one-shots, not archival speech, a borrowed composition or a named artist’s voice. This is a production proof with client approval pending, not final synchronization clearance or a completed release.</p>
      </section>

      <section className="editorial-card editorial-card-spaced" aria-labelledby="new-year">
        <p className="eyebrow">2027 · YOUR MISSION</p>
        <h2 id="new-year">Build something worth handing over.</h2>
        <p>Take one useful action in five minutes. Share a creator’s official page with credit. Write a paid brief with clear terms. Test the accessibility of a free project and report what actually happened. Keep the door open for another person to make their own version of the future.</p>
        <div className="editorial-actions">
          <Link className="button primary" href="/#15-for-5">EXPLORE 15 FOR 5 ↗</Link>
          <Link className="button secondary" href="/field-notes/pass-the-mic/">READ THE CREATIVE BRIEF ↗</Link>
        </div>
      </section>
      <RelatedFieldNotes current="no-crown-in-the-contract" />
    </article>
    <SiteDirectoryFooter tagline="INDEPENDENT · FAN-LED · ACCESSIBLE · FIELD NOTES" />
  </main>;
}
