import RelatedFieldNotes from "../../components/RelatedFieldNotes";
import { SITE_ORIGIN, definePageMetadata } from "@/lib/site-metadata";
import Link from "next/link";
import type { Metadata } from "next";
import Breadcrumbs from "../../components/Breadcrumbs";
import SiteDirectoryFooter from "../../components/SiteDirectoryFooter";

const title = "From Prompt to Proof";
const path = "/field-notes/from-prompt-to-proof/";
const canonical = SITE_ORIGIN + path;
const description = "A 2027 Play It Forward plan for testing creative tools, sharing a gentle holiday message, and bringing people back to community and artist-led projects.";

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
        <li><strong>Career and audience care:</strong> What routines and rest boundaries support my own wellbeing, and what human resources will I share when an audience member needs more support than I can provide?</li>
        <li><strong>The evidence:</strong> What will tell me whether this helped—time spent, revisions, cost, audience responses, meaningful connections, or something else?</li>
        <li><strong>The boundary:</strong> What am I not willing to sacrifice—ownership, rest, privacy, accessibility, or creative control?</li>
      </ul>
      <p>Then give the year a gentle rhythm. In the first quarter, choose the work and make a prototype. In the second, share it with a clear invitation and learn from responses. In the third, deepen one or two reciprocal connections—with artists, venues, or local communities—with consent and credit. In the fourth, publish what worked and what did not, thank contributors, review costs, and decide what deserves another year. Adjust the pace to your own capacity.</p>

      <h2>A campaign for the days that feel like any other day</h2>
      <p>Not everyone celebrates the holidays. Not everyone shares traditional beliefs. Some people are perfectly content treating the day as just another day. And if this season feels lonely, you are not alone.</p>
      <p>If you would welcome company or a way to connect, choose what fits you: ask a local church, shelter, or school about its established volunteer opportunities; contact a neighborhood venue about hosting a low-pressure gathering; or share a favorite band whose music might make someone’s evening feel less empty. These are invitations, not obligations or substitutes for professional support. Check with organizations and venues first, respect their safeguarding rules, and make participation accessible and voluntary.</p>
      <p><a href="https://www.heartsupport.com/about" target="_blank" rel="noreferrer">HeartSupport</a> is a particularly relevant music-scene resource. It describes its mission as uniting fans through music so they can support one another’s mental health. Its <a href="https://www.heartsupport.com/howwehelp" target="_blank" rel="noreferrer">How We Help page</a> describes concert outreach, its Support Wall, and volunteer peer-support training. Its <a href="https://www.heartsupport.com/get-support" target="_blank" rel="noreferrer">Support Calls</a> pair adult music fans with trained volunteer peers for weekly calls over a year. HeartSupport explicitly says Support Calls are peer support, not therapy or a crisis line; check the current eligibility and details before sharing the program.</p>
      <p>HeartSupport’s About page also describes a licensed mental-health professional who offers education and training to artists and industry professionals on discussing mental-health concerns and using their platforms for advocacy. That makes HeartSupport relevant to audience care and responsible advocacy—not a general career-coaching or audience-growth service. Creators considering volunteering can review the <a href="https://www.heartsupport.com/volunteer" target="_blank" rel="noreferrer">current volunteer roles and commitments</a>; choose only a role that fits your capacity and complete the organization’s training.</p>
      <p>PIXIE is a companion, not a replacement for a qualified human being. Her role is to help someone find and reach the human support they need, including assistance from a capable person until they can provide for themselves or an authorized guardian is available. She is not an emergency service and does not replace professional care.</p>
      <p>For immediate emotional support in the United States, call or text <a href="https://988lifeline.org/get-help/" target="_blank" rel="noreferrer">988</a> to reach a trained crisis counselor; you do not have to be suicidal to contact the Lifeline. If someone is in immediate physical danger or has a medical emergency, call 911 or go to an emergency department. For treatment referrals, <a href="https://findtreatment.gov/" target="_blank" rel="noreferrer">FindTreatment.gov</a> is SAMHSA’s locator. These links are U.S.-specific; people elsewhere should use their local emergency number and qualified crisis services.</p>
      <p>Made-Sick’s resource directory helps people discover resources but does not certify a provider or endorse suitability. Our current directory search did not return an exact match for a U.S. life-threatening mental-health crisis resource, so this campaign points to official 988 and SAMHSA services for that need.</p>

      <h2>Make one asset, then distribute with care</h2>
      <p>The campaign can begin with one human-reviewed, captioned short video and a simple landing page. From that core message, prepare platform-ready versions: a short video, a concise Bluesky post, and a text or image version where it fits. Schedule posts in a batch so the creator does not have to keep returning to each app. Every version should lead first to the relevant community invitation and qualified support information. A crisis-support post should not turn someone’s distress into a sales pitch.</p>
      <p>Our connected Metricool brand already lists TikTok, Bluesky with the Made-Sick identity, Instagram, and Facebook. TikTok or Facebook can be distribution endpoints; neither needs to become the place where the project lives. Posts can point back to Play It Forward, Loptr Lab, Made-Sick, and artist or venue pages on properties we control. Store links can support other creator posts when relevant, without making shopping the call to action in this campaign.</p>
      <p><a href="https://repurpose.io/" target="_blank" rel="noreferrer">Repurpose.io’s product page</a> describes workflows that publish a post across multiple platforms, schedule destinations, back up content to Google Drive, and provide analytics and a link-in-bio product. The page labels some features beta and advertises a free plan with 20 repurposed posts. These are vendor claims, not results from our own use. Repurpose.io is a candidate to evaluate, not a connected service or an endorsement. Before relying on it, test a small batch, confirm account permissions and destination formatting, and compare its current free limits and privacy terms with the scheduling tools we already have.</p>
      <p>For any paid, gifted, or otherwise compensated recommendation, disclose the relationship clearly in the post or video itself. Follow the <a href="https://www.ftc.gov/business-guidance/resources/disclosures-101-social-media-influencers" target="_blank" rel="noreferrer">FTC’s influencer disclosure guidance</a>, and do not make health-treatment claims that are not supported by reliable evidence.</p>

      <h2>A mini lesson: turn a product promise into a test</h2>
      <ol>
        <li><strong>Write the brief yourself.</strong> Choose one original idea, one intended audience, and one takeaway. If OiiOii helps make the campaign asset, give it the approved message, consistent original character direction, captions, and a clear request for human review.</li>
        <li><strong>Review before rendering.</strong> OiiOii’s blog recommends examining the storyboard and revising individual shots. Treat that as a workflow to investigate: does the tool let you correct what is wrong without starting over?</li>
        <li><strong>Check the result against your purpose.</strong> Is the message compassionate and inclusive? Is the text legible, the caption accurate, and the resource information correct? Does it invite rather than pressure?</li>
        <li><strong>Record the whole attempt.</strong> Keep the brief, draft, final export, production time, revision count, current cost or trial limit, distribution effort, link visits, and unresolved rights or privacy questions.</li>
        <li><strong>Share only after human review.</strong> Schedule approved versions to channels that are connected and useful. Measure whether people reach the owned landing page or local invitation, not only views and likes. We have not run or published this campaign test yet.</li>
      </ol>
      <p>OiiOii remains a candidate for a focused production test—not a required tool, an endorsement, or the center of the campaign. The point is to see whether a tool saves meaningful effort while the human creator retains the story, the care, and the final decision.</p>

      <h2>My advice to artists starting 2027</h2>
      <p>Begin with the work you want to make and the relationship you want to build. Keep your plan usable if a platform changes, a tool becomes expensive, or an algorithm stops showing your posts. Use AI where it removes a real production barrier; keep the decisions that define your voice with you. Build one small thing, invite people in without pressure, and document what the attempt teaches you.</p>
      <p>This is also why the experiment can lead into <a href="https://loptrlab.com/training/" target="_blank" rel="noreferrer">Loptr Lab training</a>: learners can practice identifying the task, setting access requirements, comparing a tool with a familiar workflow, and checking claims against evidence. The aim is not to learn one product by heart. It is to learn how to choose tools without handing them the steering wheel.</p>
      <p><a href="https://www.oiioii.ai/blog/how-to-create-animated-video-ai" target="_blank" rel="noreferrer">OiiOii: “How to Create an Animated Video with AI in 5 Steps” ↗</a> · <a href="https://www.oiioii.ai/blog/ai-educational-video-generator" target="_blank" rel="noreferrer">OiiOii: “AI Educational Video Generator” ↗</a> · <a href="https://www.oiioii.ai/blog" target="_blank" rel="noreferrer">OiiOii blog ↗</a> · <a href="https://creatorstoolbox.com/products/oiioii" target="_blank" rel="noreferrer">Creator’s Toolbox listing ↗</a> · <a href="https://repurpose.io/" target="_blank" rel="noreferrer">Repurpose.io ↗</a></p>

      <h2>Evidence boundary</h2>
      <p>The ad listing documents its visible headline and attribution. Creator’s Toolbox is a directory listing. The OiiOii blog is first-party product guidance. Repurpose.io’s claims above come from its own product page. None of these sources independently establish output quality, ongoing free access, commercial-use permissions, or suitability for our workflow. Those remain questions for a small, reviewed test. The ad appeared during a video according to my viewing experience; that exact placement could not be recovered later.</p>
      <p className="editorial-muted">Independent field note. No endorsement, partnership, or affiliation with OiiOii, HOGI. AI HK LIMITED, Sinointeractive Digital Marketing Co., Ltd., Repurpose.io, or the creators whose work may be shared through Play It Forward is implied. This article is not mental-health care or a substitute for qualified human support.</p>
    </article>
    <RelatedFieldNotes current="from-prompt-to-proof"/>
    <SiteDirectoryFooter tagline="INDEPENDENT · FAN-LED · ACCESSIBLE · FIELD NOTES"/>
  </main>;
}
