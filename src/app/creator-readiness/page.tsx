import type { Metadata } from "next";
import Link from "next/link";
import { definePageMetadata, SITE_ORIGIN } from "@/lib/site-metadata";
import Breadcrumbs from "../components/Breadcrumbs";
import CreatorSpark from "../components/CreatorSpark";
import SiteDirectoryFooter from "../components/SiteDirectoryFooter";

export const metadata: Metadata = definePageMetadata({
  title: "Creator Readiness 2027 · Give Something Useful | PLAY IT FORWARD",
  description: "A free, reusable introduction kit for independent creatives. Build friendly interest through useful work, or create your own working brief with an optional, self-serve 14-minute Spark.",
  alternates: { canonical: SITE_ORIGIN + "/creator-readiness/" },
  openGraph: { type: "website" },
});

export default function CreatorReadiness() {
  return <>
    <main className="field-notes">
      <article className="editorial-article editorial-article-spaced creator-readiness">
        <Breadcrumbs items={[{label:"Home",href:"/"},{label:"Creator Readiness 2027",href:"/creator-readiness/"}]} />
        <header id="readiness-overview">
          <p className="eyebrow">PLAY IT FORWARD · CREATOR READINESS 2027</p>
          <h1>Give something useful.<br/><em>Let the work introduce you.</em></h1>
          <p className="editorial-lede-fluid">Make an easy introduction package another creative can actually use. Help them take a step toward their own goals, create friendly interest in what you do, and leave them free to pass the idea forward.</p>
          <p>No signup, sales funnel, purchase, reply or endorsement required. Make the gift useful even if the recipient never buys anything from you. You are not enrolled in anything by default.</p>
          <p><a className="button primary" href="/downloads/creator-readiness-gift-kit.md" download>GET THE FREE EDITABLE GIFT KIT ↓</a></p>
          <p>Found us independently and want to work out your own next step? <a href="#self-serve-spark">Try the optional 14-minute self-serve Spark.</a></p>
        </header>
        <section aria-labelledby="gift-path-title">
          <h2 id="gift-path-title">A gift, not a gate</h2>
          <p>One useful sample, one small next step, and a clear way to use the work without you. The recipient chooses whether to keep, adapt, decline or share what the rights allow. Their name, likeness, audience and feedback are not our property.</p>
          <figure className="editorial-card editorial-card-surface" aria-labelledby="gift-diagram-title">
            <figcaption id="gift-diagram-title" className="eyebrow">THE GIFT-FIRST PATH · ORIGINAL PROCESS DIAGRAM</figcaption>
            <ol className="creator-gift-path">
              <li><strong>01 · Make</strong><span>One useful introduction package</span></li>
              <li><strong>02 · Give</strong><span>Permission, credit and editable materials</span></li>
              <li><strong>03 · Choose</strong><span>Keep, adapt, share or decline</span></li>
            </ol>
            <p>Success means the recipient has something useful and retains the decision. A sale is not required.</p>
          </figure>
        </section>
        <section aria-labelledby="kit-title" id="gift-kit">
          <h2 id="kit-title">What belongs in a small introduction kit?</h2>
          <ul>
            <li>A short introduction: the creator, their service offering, one audience and one purpose.</li>
            <li>One useful sample or concept, a plain-language explanation, and a small next action.</li>
            <li>Editable source and a readable export, image descriptions or captions where relevant, and source credits.</li>
            <li>A rights and permission record: what may be used or shared, what is still a concept, and who must approve publication.</li>
            <li>A friendly contact route, only if the creator wants it. No collection of recipient data or automatic follow-up.</li>
          </ul>
          <p>Start with materials you have the right to use. Keep third-party art, music, private correspondence and unapproved concepts out of any shareable export unless specifically cleared. A gift is not an assignment of someone else’s rights.</p>
          <h3>Make it manually or with AI assistance</h3>
          <div className="route-cards route-cards-balanced">
            <div className="editorial-card"><h3>Manual route · free learning</h3><p>Write the introduction, assemble the sample, document permissions and export it in an accessible format with a tool you already have.</p><p><a href="https://loptrlab.com/training/">Free Training: choose a creative track</a> · <Link href="/field-notes/pass-the-mic/">Practice with a sample brief</Link>.</p></div>
            <div className="editorial-card"><h3>AI-assisted route · free learning</h3><p>Use AI to draft, organize or prototype, then review the claims, rights, edits and presentation yourself. Tool subscriptions are not required to follow the learning guide.</p><p><Link href="/field-notes/from-prompt-to-proof/">Free workflow lesson: From Prompt to Proof</Link> · <a href="https://loptrlab.com/training/">AI literacy and evaluation in Training</a>.</p></div>
          </div>
          <p>Same readiness standard either way: human approval, truthful claims, permission to share, accessible format, and an editable handoff. Identify AI assistance where relevant; do not present generated work as another person’s actual work or acceptance.</p>
        </section>
        <section aria-labelledby="examples-title">
          <h2 id="examples-title">See what a useful gift can look like</h2>
          <div className="route-cards route-cards-balanced">
            <div className="editorial-card"><h3>Music and reactor community</h3><p>Our public, independent Scru Face Jean case study offers a sample press kit, outreach context and an illustrative 90-day growth model. It is a proposal, not a claim that the recipient accepted it or achieved those results.</p><p><Link href="/field-notes/hip-hop-lives-beyond-the-feed/#sample-download">Explore the public sample and supporting data ↗</Link></p></div>
            <div className="editorial-card"><h3>Independent fashion and design</h3><p>A reusable design-pilot introduction could demonstrate a small concept board, a materials or process learning exercise and a clear rights checklist. Use original or permitted inputs; a private design gift stays private until its recipient agrees otherwise. This is an illustrative format, not a client engagement or endorsement.</p></div>
          </div>
        </section>
        <section aria-labelledby="readiness-measure-title">
          <h2 id="readiness-measure-title">Measure useful work, not just attention</h2>
          <p>Use the kit’s before-and-after checklist: count completed readiness items, track the time and out-of-pocket cost of producing one useful package, and check whether the recipient can use or adapt it independently. If the recipient volunteers feedback, record what helped them; no feedback is required.</p>
          <p>For optional paid pilots, agree beforehand on the baseline, actual costs, qualified inquiries or consent-based audience actions, and a review date. Report limitations and what did not work. Followers, clicks and projections are not proof of income or sustainable demand.</p>
        </section>
        <CreatorSpark />
        <section aria-labelledby="next-tier-title" id="service-path">
          <h2 id="next-tier-title">If the creator wants more help</h2>
          <p>Each stage stands on its own. A gift is complete without an upgrade, and a creator can stop at any point.</p>
          <ol>
            <li><strong>Free gift and readiness introduction.</strong> Use this kit yourself or pass it forward. An optional free fifteen-minute Spark identifies one useful result or next step without unpaid custom production; the <a href="#self-serve-spark">14-minute self-serve walkthrough</a> lets you prepare that brief yourself.</li>
            <li><strong>Separately scoped implementation.</strong> A strategy brief or guided pilot may help when there is an agreed objective, capacity and documented value. Read the <Link href="/field-notes/one-billion-mission/#reactor-service-fees">existing proposed creator-service model</Link> for the illustrative fees and cost assumptions. These are not active prices or a checkout; agree a written quote, scope, rights, labor and additional expenses first.</li>
            <li><strong>Your own operating and community destination.</strong> When ready, a creator may choose a separately scoped build connecting their own catalog, community, archive, direct relationships and publishing choices. Cost, maintenance, portability, permissions and hosting are a new decision, not automatically included in a pilot. <a href="https://webbys.world/">Webby’s World</a> is an independent example of a direct artist community destination; <Link href="/adventure/atlas/#webbys-world">find its existing entry in the Atlas</Link>. We did not build the site, and no affiliation or endorsement is implied.</li>
          </ol>
          <p>Free <a href="https://loptrlab.com/training/">Training</a> and <a href="https://ibloud.github.io/collaborate/">voluntary collaboration</a> remain available separately. Paid professional labor requires a written agreement. Neither a gift nor a payment buys endorsement, employment, ownership or publication approval.</p>
        </section>
        <section aria-labelledby="start-gift-title" className="editorial-card editorial-card-spaced">
          <h2 id="start-gift-title">One small thing you can do today</h2>
          <p>Choose one creative you appreciate and one practical thing you can make that would help them. Make it useful on its own, clear what can be shared, and give them room to decide.</p>
          <p>Play it forward.</p>
        </section>
      </article>
    </main>
    <SiteDirectoryFooter />
  </>;
}
