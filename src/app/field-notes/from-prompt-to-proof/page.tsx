import Link from "next/link";
import type { Metadata } from "next";
import Breadcrumbs from "../../components/Breadcrumbs";
import SiteDirectoryFooter from "../../components/SiteDirectoryFooter";

const title = "From Prompt to Proof";
const path = "/field-notes/from-prompt-to-proof/";
const canonical = "https://loptr-lab.github.io/pay-it-forward" + path;
const description = "A practical 2027 plan for artists to test creator tools, invite meaningful participation, and build a sustainable Play It Forward practice.";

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
      <p className="editorial-lede-fluid">Start 2027 with a plan you can play forward: make something, invite people in, learn from the result, and keep the work sustainable.</p>

      <p>I first noticed OiiOii in a video ad while watching <a href="https://youtu.be/9xmsVxev6FE" target="_blank" rel="noreferrer">a YouTube video</a>. I could not retrieve that same ad playback afterward. The <a href="https://adstransparency.google.com/advertiser/AR04147301587309559809/creative/CR16219429464851873793?region=US" target="_blank" rel="noreferrer">Google Ads Transparency Center record</a> and the thumbnail I saved identify the pitch: “Make Kids AI Music Videos,” with consistent characters and synced scenes. The listing names HOGI. AI HK LIMITED as the advertiser and Sinointeractive Digital Marketing Co., Ltd. as the funder. That record documents the ad; it does not verify the product’s performance.</p>

      <h2>What the product pages say—and what we need to test</h2>
      <p>The <a href="https://creatorstoolbox.com/products/oiioii" target="_blank" rel="noreferrer">Creator’s Toolbox listing</a> describes OiiOii as an AI animation team that handles a production pipeline. It labels pricing “Free,” while its FAQ says “free to try”; the directory also notes that prices and availability can change. Artists should check OiiOii’s own current plans, limits, export options, and terms before relying on it.</p>
      <p>OiiOii’s <a href="https://www.oiioii.ai/blog" target="_blank" rel="noreferrer">blog</a> describes a five-step workflow: shape the story, establish recurring characters, define scenes, generate animation, then add music and edit. Its education guide offers a useful principle: AI should support the production layer while the creator still decides what the lesson or story means. These are the company’s descriptions of its own product, not independent performance findings.</p>
      <p>The ad’s children’s music-video example is a prompt for testing a workflow, not a template to copy. Our demonstration should use original Loptr Lab material, with the creator choosing the story, character, music, and final edit.</p>

      <h2>Gods of Mayhem introduces Play It Forward</h2>
      <p>Through <em>Gods of Mayhem</em>, I’m introducing Play It Forward as a way to carry music discovery into participation: a fan can listen, explore a story or a city, and choose whether to take part. The initiative is independent; no artist partnership or endorsement is implied.</p>
      <p>A company and its tools should serve the people doing the creative work. A bigger output count is not automatically progress. The useful question is whether an artist can keep their agency, reach people who care, and sustain the effort without turning every week into a content treadmill.</p>

      <h2>Build your own Play It Forward plan for 2027</h2>
      <p>Start with one project and one season. Write down your answers before choosing a platform or paying for a tool:</p>
      <ul>
        <li><strong>The work:</strong> Which song, story, show, or creative world do I want to move forward?</li>
        <li><strong>The people:</strong> Who might value it, and what do I know about how they want to participate?</li>
        <li><strong>The invitation:</strong> What is one clear, optional action a person can take without buying something or giving away their work?</li>
        <li><strong>The small experiment:</strong> What can I make in two weeks with a time and money limit I can afford?</li>
        <li><strong>Access and rights:</strong> What captions, readable visuals, permissions, credits, or alternatives will people need?</li>
        <li><strong>The evidence:</strong> What will tell me whether this helped—time spent, revisions, cost, audience responses, meaningful connections, or something else?</li>
        <li><strong>The boundary:</strong> What am I not willing to sacrifice—ownership, rest, privacy, accessibility, or creative control?</li>
      </ul>
      <p>Then give the year a gentle rhythm. In the first quarter, choose the work and make a prototype. In the second, share it with a clear invitation and learn from responses. In the third, deepen one or two reciprocal connections—with artists, venues, or local communities—with consent and credit. In the fourth, publish what worked and what did not, thank contributors, review costs, and decide what deserves another year. Adjust the pace to your own capacity.</p>

      <h2>A mini lesson: turn a product promise into a test</h2>
      <ol>
        <li><strong>Write the brief yourself.</strong> Choose one original idea, one intended audience, and one takeaway. Ask for a short vertical piece with one recurring character, three connected scenes, and a musical cue.</li>
        <li><strong>Review before rendering.</strong> OiiOii’s blog recommends examining the storyboard and revising individual shots. Treat that as a workflow to investigate: does the tool let you correct what is wrong without starting over?</li>
        <li><strong>Compare the result to your own baseline.</strong> Check character continuity, story clarity, beat alignment, caption readability with sound off, and how much human editing was still needed.</li>
        <li><strong>Record the whole attempt.</strong> Keep the brief, draft, final export, production time, revision count, current cost or trial limit, and unresolved rights or privacy questions.</li>
        <li><strong>Share only after human review.</strong> If ready, post the clip on the new Loptr Lab TikTok account and record the measures that account actually provides. Separate the creative result from platform reach; neither alone proves the tool is right for every artist.</li>
      </ol>
      <p>We have not run or published this pilot yet. The account link and measured results belong in a later update, after the first test. For now, OiiOii is a candidate tool for a focused experiment—not a required tool, an endorsement, or the plan itself.</p>

      <h2>My advice to artists starting 2027</h2>
      <p>Begin with the work you want to make and the relationship you want to build. Keep your plan usable if a platform changes, a tool becomes expensive, or an algorithm stops showing your posts. Use AI where it removes a real production barrier; keep the decisions that define your voice with you. Build one small thing, invite people in without pressure, and document what the attempt teaches you.</p>
      <p>This is also why the experiment can lead into <a href="https://loptrlab.com/training/" target="_blank" rel="noreferrer">Loptr Lab training</a>: learners can practice identifying the task, setting access requirements, comparing a tool with a familiar workflow, and checking claims against evidence. The aim is not to learn one product by heart. It is to learn how to choose tools without handing them the steering wheel.</p>
      <p><a href="https://www.oiioii.ai/blog/how-to-create-animated-video-ai" target="_blank" rel="noreferrer">OiiOii: “How to Create an Animated Video with AI in 5 Steps” ↗</a> · <a href="https://www.oiioii.ai/blog/ai-educational-video-generator" target="_blank" rel="noreferrer">OiiOii: “AI Educational Video Generator” ↗</a> · <a href="https://www.oiioii.ai/blog" target="_blank" rel="noreferrer">OiiOii blog ↗</a> · <a href="https://creatorstoolbox.com/products/oiioii" target="_blank" rel="noreferrer">Creator’s Toolbox listing ↗</a></p>

      <h2>Evidence boundary</h2>
      <p>The ad listing documents its visible headline and attribution. Creator’s Toolbox is a directory listing. The OiiOii blog is first-party product guidance. None of these sources independently establish output quality, ongoing free access, commercial-use permissions, or suitability for our workflow. Those remain questions for the pilot. The ad appeared during a video according to my viewing experience; that exact placement could not be recovered later.</p>
      <p className="editorial-muted">Independent field note. No endorsement, partnership, or affiliation with OiiOii, HOGI. AI HK LIMITED, Sinointeractive Digital Marketing Co., Ltd., or the creators whose work may be shared through Play It Forward is implied.</p>
    </article>
    <SiteDirectoryFooter tagline="INDEPENDENT · FAN-LED · ACCESSIBLE · FIELD NOTES"/>
  </main>;
}
