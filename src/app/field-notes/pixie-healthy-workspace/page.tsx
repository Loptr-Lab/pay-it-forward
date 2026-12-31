import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { SITE_ORIGIN, definePageMetadata } from "@/lib/site-metadata";
import Breadcrumbs from "../../components/Breadcrumbs";
import RelatedFieldNotes from "../../components/RelatedFieldNotes";
import SiteDirectoryFooter from "../../components/SiteDirectoryFooter";

const title = "A Workspace Worth Working In: The PIXIE Reviewer Case Study";
const path = "/field-notes/pixie-healthy-workspace/";
const description = "Four independent technology creators illustrate how a hypothetical sponsor could fund accessible workspace testing around actual utility rather than audience size alone.";

export const metadata: Metadata = definePageMetadata({
  title: title + " | PLAY IT FORWARD",
  description,
  alternates: { canonical: SITE_ORIGIN + path },
  openGraph: { title, description, url: SITE_ORIGIN + path, type: "article", publishedTime: "2026-12-31" },
});

const reviewers = [
  {
    name: "The Blind Life · Sam Seavey",
    channel: "https://www.youtube.com/@theblindlife",
    subscribers: "90K",
    role: "Accessibility and independent use",
    video: "wH28MNlV8fs",
    videoName: "Can This Giant Android Tablet Help With Low Vision?",
    date: "October 31, 2026",
    views: "12.9K views",
    audience: "Assistive technology, accessible input and low-vision technology tutorials. His public channel also features accessibility keyboards and working-blind resources.",
    why: "An accessibility-first sponsor should prioritize the person who can challenge whether a cue is legible, practical, optional and usable with normal assistive settings. A smaller specialist community may yield better evidence than a larger generic tech channel.",
    test: "Try keeping work in focus with sound off, larger text or keyboard input; accept, decline, snooze and stop a cue. Document barriers, not the user's medical details. Arrange compensated native VoiceOver testing separately with willing users.",
  },
  {
    name: "Smart Home Solver · Reed",
    channel: "https://www.youtube.com/@SmartHomeSolver",
    subscribers: "741K",
    role: "Everyday automation and routine design",
    video: "qPtJMSctyEw",
    videoName: "15 Home Automations I Turned Off (And Why)",
    date: "March 7, 2026",
    views: "140.7K views",
    audience: "Home automation tutorials, practical smart-home setups and beginner guides. Reed has published both successful routines and examples he abandoned.",
    why: "A sponsor interested in helpful, repeatable routines could reach people already seeking automation guidance. His willingness to discuss unwanted automation is particularly relevant to privacy and interruption limits.",
    test: "Evaluate fictional presence, quiet hours and user-selected song cues; verify that declining or disconnecting stops repeated prompts. Keep lights operable manually. Use only existing supported devices and local mock events.",
  },
  {
    name: "David Zhang",
    channel: "https://www.youtube.com/channel/UC1ELUfyiYnQQhtPWBS9Dmbg",
    subscribers: "402K",
    role: "Creative desk design and productivity",
    video: "Xzp3fF6AL88",
    videoName: "Dream Desk Setup 5.0 | Big Screen Productivity and Gaming",
    date: "September 26, 2020",
    views: "4.83M lifetime views",
    audience: "Workspace gear, home office builds, gaming and productivity technology. The older desk video identifies LG as its sponsor; current availability and recent upload cadence require separate confirmation.",
    why: "A furniture or display sponsor could value a demonstrable, aesthetically thoughtful workspace improvement. The historical video is evidence of interest, not a current campaign forecast or a promise that Zhang is accepting work.",
    test: "Compare a desk already owned with an affordable manual riser or model-approved frame. Explain cable management, reachable controls and a no-purchase alternative; the user retains all physical controls.",
  },
  {
    name: "The Hook Up",
    channel: "https://www.youtube.com/@TheHookUp",
    subscribers: "587K",
    role: "Independent technical benchmark, not sponsored review",
    video: "y7MxFS8jgDk",
    videoName: "10 LED Wafer Lights Tested - The Best and Worst Recessed Lighting",
    date: "December 23, 2026",
    views: "39.7K views",
    audience: "Comparative, measurement-oriented consumer technology and smart-home coverage, including lighting performance, efficiency and budget.",
    why: "His channel explicitly says its reviews are unsponsored. A sponsor would learn from this independent methodological benchmark, not purchase a review or imply he will participate. Respect that boundary even if the channel has substantial reach.",
    test: "Use his approach as a reference for an independently commissioned comparison of steady lighting, useful brightness and controls, power, recovery and cost. No claim that he will test PIXIE.",
  },
];

export default function Page() {
  return <main className="field-notes">
    <article className="editorial-article editorial-article-spaced pixie-workspace-case">
      <Breadcrumbs items={[{label:"Home",href:"/"},{label:"Field Notes",href:"/field-notes/"},{label:title,href:path}]} />
      <p className="eyebrow">PLAY IT FORWARD · FIELD NOTES 048 · CASE STUDY · <time dateTime="2026-12-31">DECEMBER 31, 2026</time></p>
      <h1 className="editorial-title-wide">A WORKSPACE<br/><em>WORTH WORKING IN.</em></h1>
      <p className="editorial-lede-fluid">What if a technology sponsor funded people to build a better everyday creative workspace instead of paying them simply to make an advertisement?</p>
      <p>Dominique Devereaux&apos;s PIXIE concept starts with the person, not another device: stay in the flow of work, choose a gentle reminder, take a break or keep going, and retain control of the equipment you already own. A favorite song selected by the user can accompany a voluntary change of pace. Accessibility, quiet hours and a simple stop control must work before any sponsorship conversation.</p>
      <aside className="editorial-card editorial-card-surface editorial-card-spaced">
        <p className="eyebrow">PROPOSAL ONLY · NO REVIEWER OR SPONSOR ENGAGED</p>
        <p>The <a href="https://github.com/ibloud/pixie-holdings/pull/83">PIXIE healthy workspace research (public pull request, under review)</a> is a documented prototype proposal. It is not connected to hardware or health information. No product has been purchased, no device moves automatically and no medical or productivity outcome has been established.</p>
      </aside>
      <h2 id="creator-fit">Four distinct audiences, four useful questions</h2>
      <p>Public, rounded YouTube subscriber and video-view snapshots were checked December 31, 2026 using cached official YouTube pages. Video counts are cumulative, not comparable time-window metrics. Audience interests are inferred from actual editorial topics, not private analytics, demographics, income, disability status, guaranteed attention or cross-channel unique reach.</p>
      {reviewers.map(reviewer => <section className="editorial-card pixie-reviewer-card" key={reviewer.video} aria-labelledby={reviewer.video + "-reviewer"}>
        <div className="pixie-workspace-row">
          <div className="pixie-workspace-copy">
            <p className="eyebrow">{reviewer.role}</p>
            <h3 id={reviewer.video + "-reviewer"}>{reviewer.name}</h3>
            <p><strong>{reviewer.subscribers} public subscribers</strong> · <a href={reviewer.channel}>Official channel ↗</a></p>
            <p>{reviewer.audience}</p>
            <p><strong>Why this fit matters:</strong> {reviewer.why}</p>
          </div>
          <figure className="pixie-workspace-figure">
            <a href={`https://www.youtube.com/watch?v=${reviewer.video}`}>
              <Image src={`https://i.ytimg.com/vi/${reviewer.video}/hqdefault.jpg`} alt={`Official video thumbnail: ${reviewer.videoName}`} width={480} height={360} unoptimized loading="lazy" referrerPolicy="no-referrer" />
            </a>
            <figcaption className="editorial-note">
              <a href={`https://www.youtube.com/watch?v=${reviewer.video}`}>{reviewer.videoName}</a>
              <span>{reviewer.date} · {reviewer.views}</span>
              <span>Official YouTube thumbnail.</span>
            </figcaption>
          </figure>
        </div>
        <p className="pixie-reviewer-test"><strong>Proposed test contribution:</strong> {reviewer.test}</p>
      </section>)}
      <p className="editorial-note">Thumbnails are retrieved from YouTube when visible; opening a video is voluntary and leaves this site. No video player, autoplay, tracking pixel, account connection or download of another creator&apos;s work is added. Links and evidence remain readable if thumbnails are unavailable. None of these creators has agreed to review, promote or endorse PIXIE. Historical Access Tech Live is another relevant editorial reference (2.73K public subscribers in its cached <a href="https://www.youtube.com/@AccessTechLive">channel listing</a>), but the listed uploads were a year old; current broadcast status was not verified, so we selected the recently active Blind Life.</p>
      <aside className="editorial-card editorial-card-spaced pixie-workspace-ad" aria-labelledby="workspace-house-ad" id="workspace-house-ad-example">
        <div className="pixie-workspace-row">
          <div className="pixie-workspace-copy">
            <p className="eyebrow">PHUCK GODFELLOW · FICTIONAL HOUSE AD</p>
            <h2 id="workspace-house-ad">Good habits. Great deal.</h2>
            <p>Have a useful way to improve an everyday creative workspace? Tell us about the problem, the equipment you already own, or a small test you would like to explore.</p>
            <p><a className="button secondary" href="mailto:questions@loptrlab.com">MESSAGE US TODAY ↗</a></p>
            <p className="editorial-note">Optional editorial intermission. Fictional house ad, unpaid editorial example; no sponsor or endorsed product. No purchase, form, subscription or participation required.</p>
          </div>
          <figure className="pixie-workspace-figure">
            <Image src="/images/pixie-workspace-phuck-house-ad.webp" alt="Original retro television advertisement illustration: Phuck Godfellow, grinning in orange sunglasses, headset and plaid jacket, holds a vintage phone and presents an adjustable desk and chair. The artwork reads Good Habits. Great Deal. Message Us Today. Play It Forward, fictional house ad." width={960} height={540} unoptimized loading="lazy" />
            <figcaption className="editorial-note">Original AI-assisted Loptr Lab illustration based on the approved Phuck Godfellow character asset; a fictional sales-host parody. No real phone number or commercial product is depicted.</figcaption>
          </figure>
        </div>
      </aside>
      <h2 id="decision">Which creator would a hypothetical sponsor choose?</h2>
      <div className="editorial-grid editorial-grid-cards">
        <div className="editorial-card"><h3>Start with usefulness</h3><p>First test whether a person can complete the task and remain in control. Include disability-led input and manually operated options. A relevant smaller audience can reveal what a million impressions cannot.</p></div>
        <div className="editorial-card"><h3>Extend to practical adoption</h3><p>Once the prototype passes its accessibility and safety gates, consider a Reed-style home-automation demonstration and a Zhang-style desk design. Media kit, recent comparable median views, audience interest, costs and creator availability would need direct verification before commission.</p></div>
        <div className="editorial-card"><h3>Respect review independence</h3><p>Use an independent, reproducible test method. Pay for agreed work, never a positive score. The Hook Up is a methodology example, explicitly not a sponsorship prospect for reviews.</p></div>
      </div>
      <h2 id="pilot">A bounded test before buying reach</h2>
      <ol>
        <li><strong>Baseline:</strong> one quiet-cue workflow using equipment already owned, no automatic desk motion and no camera or microphone data collection. Record time, completion, meaningful barriers and actual cost.</li>
        <li><strong>Invitation:</strong> propose a small paid accessibility review, only under written terms and with the reviewer&apos;s agreement. Cap the scope before requesting quotes. No purchase or filming required from a reader.</li>
        <li><strong>Acceptance:</strong> compare the same tasks with and without cues: accept, decline, dismiss, continue work, change position voluntarily, seated alternative, cancel safely, and recover offline. Document failures and interruptions as carefully as success.</li>
        <li><strong>Publish evidence:</strong> with consent, share an accessible guide, aggregate useful completions, barriers fixed, actual costs and limitations. No raw presence traces, recordings, health records or compulsory habit tracking; no guaranteed reach or medical claim.</li>
        <li><strong>Funding decision:</strong> obtain a written quote with labor, equipment, repair, captioning and support separated. Report cost per completed useful test (actual approved spend divided by completed tests), not invented ROI. No spending or sponsorship commitment has been made. A second round requires evidence of useful work and a separate approval.</li>
      </ol>
      <p>Potential sponsor categories are supported desk components, repairable furniture, lighting and accessible audio. The PIXIE research proposal documents example products and safety limits. Sponsor selection is a decision about fit and verified costs, not which company can buy ownership of user data. Use the <a href="https://support.google.com/youtube/answer/7577916">YouTube guidance on unique viewers</a> to avoid treating subscribers as current reach. Any future material connection must be clearly disclosed; see <a href="https://support.google.com/youtube/answer/154235">YouTube paid-promotion rules</a>. Readers and reviewers may decline, and the evaluation remains editable and independent.</p>
      <p><Link href="/creator-readiness/">Start with the free Creator Readiness guide</Link> and <Link href="/field-notes/from-prompt-to-proof/">read the original From Prompt to Proof workflow</Link>. A small useful result precedes promotion.</p>
      <RelatedFieldNotes current="pixie-healthy-workspace" />
    </article>
    <SiteDirectoryFooter tagline="INDEPENDENT · FAN-LED · ACCESSIBLE · FIELD NOTES" />
  </main>;
}
