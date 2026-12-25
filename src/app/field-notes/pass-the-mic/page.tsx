import RelatedFieldNotes from "../../components/RelatedFieldNotes";
import { SITE_ORIGIN, definePageMetadata } from "@/lib/site-metadata";
import Link from "next/link";
import type { Metadata } from "next";
import Breadcrumbs from "../../components/Breadcrumbs";
import SiteDirectoryFooter from "../../components/SiteDirectoryFooter";

const path = "/field-notes/pass-the-mic/";
const title = "Pass the Mic: From a Sample Brief to Paid Work";
const description = "A 15-second music exercise and a concrete path from a first portfolio sample to one fairly scoped paid commission.";
const canonical = SITE_ORIGIN + path;

export const metadata: Metadata = definePageMetadata({
  title: title + " | PLAY IT FORWARD",
  description,
  alternates: { canonical },
  openGraph: { title, description, url: canonical, type: "article" },
});

export default function PassTheMic() {
  return (
    <main className="field-notes">
      <header className="topbar page-pathways">
        
        <nav aria-label="Page pathways">
          <Link href="/field-notes/">Field Notes</Link>
          <Link href="/artists/token/">Mortis by Candlelight</Link>
        </nav>
      </header>
      <article className="editorial-article editorial-article-spaced">
        <Breadcrumbs items={[{label:"Home",href:"/"},{label:"Field Notes",href:"/field-notes/"},{label:"Pass the Mic",href:path}]} />
        <p className="eyebrow">PLAY IT FORWARD · FIELD NOTES 029 · BREAK THIS BUILD 2027</p>
        <h1 className="editorial-title-wide">Pass the mic.</h1>
        <p className="editorial-lede-fluid">What can you make in 15 seconds with the equipment you already have?</p>
        <p><time dateTime="2026-12-19">December 19, 2026</time> · Production field note</p>
        <p>We put a short music sketch on the DUET Facebook page. It was a first pass: the synth sounded too much like a game cue, and we squeezed in four changes when one would do. Here is the brief we would give an artist next. The goal is to make the handoff visible, including where paid work would start.</p>

        <h2 id="sample-brief">The sample artist brief</h2>
        <p><strong>Scene:</strong> Violet has the room’s attention. She could fill the silence herself; instead, she makes room for the next voice. In <Link href="/artists/token/">Mortis by Candlelight</Link>, that choice also makes room for someone at the table. The cue is a development sketch, not a new story scene or a casting announcement.</p>
        <p><strong>Sound:</strong> A warm, swung drum pocket and a bass line that moves. At the turn, take an instrument away rather than adding a big effect. <a href="https://music.apple.com/us/song/1608444166">More Bounce</a> is a reference for the groove; <a href="https://www.youtube.com/watch?v=KZdwYtUDyS0">Venom</a> is a reference for the change in pressure. Use neither recording, melody, sample, nor voice.</p>
        <p><strong>Deliverable:</strong> A 30-second rough with a natural 15-second cut inside it. Try 0–7.5 seconds for the groove, 7.5–12.5 for an opening for the next voice, and 12.5–15 for the end card. “Still breathing. Pass the mic.” is optional; leave the bar empty if that works better. Agree on the rough, one consolidated notes round, and the final instrumental and separate vocal if used.</p>

        <h2 id="try-it">Try it with what you have</h2>
        <ol>
          <li><strong>Make one cue.</strong> Tap a rhythm on a desk and record it on your phone, use a free editor you already know, or build it on a tablet. An optional text-only version is a three-line cue sheet marking the groove, the opening, and the end.</li>
          <li><strong>Test one choice.</strong> Ask a willing listener where the mood turns without telling them first, or try both versions yourself. Change one thing and save both versions.</li>
          <li><strong>Keep a sample.</strong> Save a 15-second file or a cue sheet and one sentence about what changed. Keep it in your own files. No account, upload, submission, personal disclosure, or purchase is required.</li>
        </ol>
        <p><a href="https://loptrlab.com/training/independent-work.html#break-this-build-2027">Start Where You Are in Loptr Lab Training</a> covers the next steps, including equipment choices and finding benefits counseling before income changes. Leaving assistance is not the goal; more choices and steadier income are.</p>

        <h2 id="paid-work">Where paid work begins</h2>
        <p><a href="https://www.youtube.com/watch?v=dSswTYConIE&t=98s">Token’s account of a Doomsday campaign placement</a> describes a specific scene brief, confidentiality, and several demos before studio approval. <a href="https://www.youtube.com/watch?v=O1RAUOLTzBc">Marvel’s release</a> documents the promotional single and credits. We take a production lesson from it, not contract terms or a claim that any artist is involved here.</p>
        <p>A buyer would first name the job, the reviewer, the fee and payment date, the deadline, the revision limit, the credit, and exactly where the work can be used. Agree in writing before asking for a custom demo. Game, film and paid advertising are separate uses. If we pursue a catalog recording, we must clear the composition and that recording; see <Link href="/field-notes/keeping-a-promise/">our separate ROOKIE licensing diary</Link>.</p>
        <aside className="editorial-callout editorial-callout-spaced">
          <p><strong>Practice, not recruitment.</strong> This is a sample brief, not a job listing, a contest, or an offer of compensation. There is no paid PIXIE bounty unless a buyer and budget are confirmed. We will not use anyone’s practice file in production without a separate agreement.</p>
        </aside>

        <h2 id="2027-check">What we would report in 2027</h2>
        <p>Count how many opt-in learners finish a sample, how many people are paid for separately agreed work, and whether a buyer books a second job. Record time and costs alongside income. If no buyer funds the first job, leave the exercise open and report that the paid step is still unproven. Likes and views do not count as income.</p>
        <p><small>Creative direction: Dominique Devereaux / Loptr Lab. The temporary music and motion graphics were made with OpenAI assistant support, not Suno. No artist or label participation or endorsement is claimed.</small></p>
      </article>
      <RelatedFieldNotes current="pass-the-mic"/>
    <SiteDirectoryFooter tagline="START WHERE YOU ARE · PLAY IT FORWARD" />
    </main>
  );
}
