import Link from "next/link";
import type { Metadata } from "next";
import Breadcrumbs from "../../components/Breadcrumbs";
import SiteDirectoryFooter from "../../components/SiteDirectoryFooter";

const title = "From Prompt to Proof";
const path = "/field-notes/from-prompt-to-proof/";
const canonical = "https://loptr-lab.github.io/pay-it-forward" + path;
const description = "A small, measurable AI-video pilot can turn a creator-tool promise into a useful lesson in accessible production and human judgment.";

export const metadata: Metadata = {
  title: title + " | PLAY IT FORWARD",
  description,
  alternates: { canonical },
  openGraph: { title, description, url: canonical, type: "article" },
};

export default function Page() {
  return <main className="field-notes">
    <header className="topbar"><Link className="wordmark" href="/">PIF<span>✳</span></Link><nav aria-label="Main navigation"><Link href="/">Home</Link><Link href="/field-notes/">Field Notes</Link><a href="https://loptrlab.com/training/">Loptr Lab Training ↗</a></nav></header>
    <article className="editorial-article editorial-article-spaced">
      <Breadcrumbs items={[{label:"Home",href:"/"},{label:"Field Notes",href:"/field-notes/"},{label:title,href:path}]}/>
      <p className="eyebrow">PLAY IT FORWARD · FIELD NOTES 019 · 2 DECEMBER 2026</p>
      <h1 className="editorial-title-wide">FROM PROMPT<br/><em>TO PROOF.</em></h1>
      <p className="editorial-lede-fluid">A creative tool earns a place in the process when we can show what it helped make, what still needed human judgment, and what another creator can learn from the attempt.</p>

      <p>I first noticed OiiOii in a video ad while watching <a href="https://youtu.be/9xmsVxev6FE">a YouTube video</a>. I could not retrieve that same ad playback afterward. The Google Ads Transparency Center listing and the ad thumbnail I saved identify the pitch: “Make Kids AI Music Videos,” with consistent characters and synced scenes. The listing names HOGI. AI HK LIMITED as the advertiser and Sinointeractive Digital Marketing Co., Ltd. as the funder. That record identifies the ad; it does not verify the product’s performance.</p>

      <p>OiiOii’s own creator page describes a recurring short-video workflow built around character design, a script with a hook and payoff, music, and scene editing. Those are useful claims to test. They are not yet our results. The ad uses a children’s music-video example; our pilot should use original Loptr Lab material and should not copy its characters or creative.</p>

      <h2>The next step in my creative practice</h2>
      <p>My earlier experiments asked what AI could help generate and how a human coach could keep the work connected to a person’s intention. The work has since widened into stories, interactive systems, and tools designed around agency and access. This next experiment asks a different question: can a creator tool make one small production workflow easier to repeat without taking creative control away from the creator?</p>
      <p><strong>Human-Centered Creative Systems Architect</strong> is one useful description of that work—not a credential, but a plain-language title for connecting creative intent, accessible tools, and systems other people can inspect and learn from.</p>

      <h2>A small TikTok pilot</h2>
      <ol>
        <li><strong>Choose one original idea.</strong> Use a short music-led moment or story from our own work. Write the intended audience, feeling, and one-sentence takeaway before opening the generator.</li>
        <li><strong>Make a short, repeatable brief.</strong> Ask for a vertical clip with one recurring character, three connected scenes, a clear opening hook, and a specific musical cue. Keep the same brief for a baseline made with our existing workflow.</li>
        <li><strong>Review the result as an editor.</strong> Check whether the character remains recognizably the same, scenes follow the story, edits meet the beat, and captions are readable with sound off. Note every correction we had to make.</li>
        <li><strong>Record the work, not just the output.</strong> Save the prompt, version, export, active production time, revision count, tool cost or trial limit, and any rights or privacy questions we need answered.</li>
        <li><strong>Publish only after human review.</strong> If the clip is ready, post it to the new Loptr Lab TikTok account and preserve the date and the performance measures TikTok actually makes available. Views alone will not show whether the workflow was accessible, repeatable, or worth using.</li>
      </ol>
      <p>We have not run or published this pilot yet. The account link and measured results belong in a later update once the account and first test are ready. That keeps a proposed experiment separate from evidence.</p>

      <h2>What this teaches</h2>
      <p>The mini lesson is not “let AI make the video.” It is: name the creative task, turn a product promise into observable requirements, make a controlled sample, inspect the output, and decide what the tool did or did not improve. Character consistency and music synchronization are the ad’s claims; our checklist adds creator control, accessibility, time, revision effort, rights, and repeatability.</p>
      <p>This is a good candidate for Loptr Lab training because it gives learners a real artifact to examine. They can compare the brief, draft, corrections, final clip, and evidence record. The lesson follows Loptr Lab’s training approach: start from the work, identify barriers and requirements, compare options, verify claims, and keep human judgment in the loop. OiiOii is a test candidate—not a required tool or an endorsement.</p>
      <p><a href="https://www.oiioii.ai/use-cases/content-creators" target="_blank" rel="noreferrer">OiiOii’s content-creator use case ↗</a> · <a href="https://creatorstoolbox.com/products/oiioii" target="_blank" rel="noreferrer">Creator’s Toolbox listing ↗</a> · <a href="https://adstransparency.google.com/advertiser/AR04147301587309559809/creative/CR16219429464851873793?region=US" target="_blank" rel="noreferrer">Google Ads Transparency Center record ↗</a> · <a href="https://loptrlab.com/training/" target="_blank" rel="noreferrer">Start with your work: Loptr Lab training ↗</a></p>

      <h2>Evidence boundary</h2>
      <p>The Google listing and screenshot document the ad’s visible headline and attribution. OiiOii’s pages document what the company and directory say the service does. Neither source establishes output quality, pricing beyond a trial, commercial-use permissions, or suitability for our workflow. Those remain open questions for the pilot. The ad appeared during a video according to my viewing experience; the placement itself could not be recovered on a later visit.</p>
      <p className="editorial-muted">Independent field note. No endorsement, partnership, or affiliation with OiiOii, HOGI. AI HK LIMITED, or Sinointeractive Digital Marketing Co., Ltd. is implied.</p>
    </article>
    <SiteDirectoryFooter tagline="INDEPENDENT · FAN-LED · ACCESSIBLE · FIELD NOTES"/>
  </main>;
}
