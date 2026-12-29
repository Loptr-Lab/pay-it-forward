import ReactionSeries from "../../components/ReactionSeries";
/* eslint react/no-unescaped-entities: off */
import { SITE_ORIGIN, definePageMetadata } from "@/lib/site-metadata";
import Link from "next/link";
import Breadcrumbs from "../../components/Breadcrumbs";
import SiteDirectoryFooter from "../../components/SiteDirectoryFooter";
import type { Metadata } from "next";

const canonical = SITE_ORIGIN + "/field-notes/one-billion-mission/";

export const metadata: Metadata = definePageMetadata({
  title: "A Number I Lost, A Mission I Found | Play It Forward",
  description: "Chris Do’s 1 Billion Mission, creative ownership and a practical proposed pricing model for independent creator services.",
  alternates: { canonical },
  openGraph: {
    title: "A Number I Lost, A Mission I Found",
    description: "The mission to help creatives make a living doing what they love—without losing their soul—keeps coming into focus.",
    url: canonical,
    type: "article",
  },
});

export default function Page() {
  return <main>
    <header className="topbar page-pathways"><nav aria-label="Page pathways"><Link href="/field-notes/">Field Notes</Link><Link href="/adventure/">Explore</Link></nav></header>
    <article className="editorial-article">
      <Breadcrumbs items={[{label:"Home",href:"/"},{label:"Field Notes",href:"/field-notes/"},{label:"A Number I Lost, A Mission I Found",href:"/field-notes/one-billion-mission/"}]}/>
      <p className="eyebrow">FIELD NOTES 012 · CREATIVE INDEPENDENCE · THE JOURNEY</p>
      <h1 className="editorial-title">A NUMBER I LOST.<br/><em>A MISSION I FOUND.</em></h1>
      <p className="editorial-lede">Years ago, I signed up for Chris Do and <a href="https://thefutur.com/our-story">The Futur&apos;s 1 Billion Mission</a>. Somewhere in Gmail is the confirmation—and, apparently, my number. I can't find either. But the idea has become clearer with time.</p>

      <p>The mission was simple to say and difficult to accomplish: help one billion people make a living doing what they love, without losing their soul. The work around it—creative business, pricing, positioning, marketing, finding clients, and learning to value creative labor—was never just about getting better at selling. It was about making creative work sustainable.</p>

      <p>I remember signing up. I remember believing in the premise. I don't remember my participant number, and the email has disappeared into years of Gmail. That's a small mystery, not the point. The point is that the question has stayed with me while the shape of the answer has changed.</p>

      <h2>Making a living is only part of the equation</h2>
      <p>Learning to price work, find clients, communicate value, and build an audience matters. But a creative can learn all of those skills and still be dependent on systems they don't control: the platform that hosts their portfolio, the marketplace that sets the rules, the distributor that holds the relationship, the algorithm that determines visibility, or the service that can change its terms overnight.</p>
      <p>Creative independence is not simply a revenue target. It is also a question of ownership, agency, and resilience. What do you own when the work is finished? Can you move your audience relationship? Can you publish without permission from a gatekeeper? Can you choose the tools and services you need without surrendering the underlying work?</p>

      <h2>From education to infrastructure</h2>
      <p>That is where the journey we're documenting through Play It Forward and Loptr Lab has led. We are connecting the dots between learning a craft, making something worth sharing, understanding rights and ownership, building a home for the work, publishing it, finding audiences, and getting paid.</p>
      <p>Training is one part of that system. Creative business knowledge is another. So are open publishing standards, creator-controlled infrastructure, portable identity, direct relationships with listeners and fans, and the practical tools that help someone move from an idea to a sustainable practice.</p>
      <p>We are not trying to build another course that teaches someone how to become a better tenant of somebody else's platform. We want to help people become capable creators who can choose the platforms and services they use—and leave when those choices stop serving them.</p>

      <h2>Ownership is not isolation</h2>
      <p>Independence does not mean doing everything alone. Artists need collaborators, educators, administrators, distributors, communities, audiences, and sometimes labels or service providers. The question is whether those relationships support the creator's agency or quietly replace it.</p>
      <p>A good service earns its place by doing something useful. A good infrastructure layer makes it easier to create, protect, publish, distribute, and sustain the work. A healthy ecosystem makes those pieces interoperable and replaceable, so one relationship does not become a single point of failure.</p>

      <h2>The mission, in practical terms</h2>
      <p>One billion people making a living doing what they love, without losing their soul, is an enormous human ambition. Our contribution is smaller and more concrete: document the real steps, costs, tradeoffs, and experiments that help a creative person move toward independence.</p>
      <ul>
        <li><strong>Learn:</strong> develop the craft and the business skills needed to make work and communicate its value.</li>
        <li><strong>Create and own:</strong> retain the files, rights, identity, and records that make the work yours.</li>
        <li><strong>Host and publish:</strong> establish a durable home that is not tied to one platform's permission.</li>
        <li><strong>Connect and distribute:</strong> reach people through multiple networks, communities, and channels.</li>
        <li><strong>Sustain:</strong> build revenue and relationships without sacrificing creative agency.</li>
      </ul>
      <p>Our independent contribution focuses on music: help DIY artists sustain a livelihood while retaining creative control. <Link href="/field-notes/the-art-of-staying-independent/">The Art of Staying Independent</Link> examines different artist choices; <Link href="/music/devour/">DEVOUR</Link> demonstrates how small, organic acts of discovery can support complementary audiences. This is not a finished blueprint. It's the direction our field notes, pilots, and projects are helping us test in public. The point is to turn philosophy into working paths—and to be honest about where the path is still rough.</p>

      <section className="editorial-card editorial-card-spaced" aria-labelledby="reactor-service-fees">
        <p className="eyebrow">2027 · PLAY IT FORWARD TO THE REACTOR COMMUNITY · PROPOSED SERVICE MODEL</p>
        <h2 id="reactor-service-fees">Get paid to play: price the work, not the followers.</h2>
        <p>We can demonstrate a meaningful result in fifteen minutes, then offer a bounded paid service if the creator wants help implementing it. The creator keeps the sample and can decline or implement it independently. No pay-to-play, downline, compulsory membership, promised revenue or payment for favorable editorial coverage.</p>
        <h3>What comparable educators and agencies actually sell</h3>
        <p><a href="https://www.neighborhoodartsupply.com/artist-accelerator">Neighborhood Artist Accelerator</a> advertises $3,500 for twelve weeks of group coaching beginning January 2027. <a href="https://thecultcreatives.com/services">The Cult Creatives</a>, the agency behind Neighborhood Art Supply, lists $1,000/hour consulting and a much broader 90-day brand-build at $40,000. These advertised services are not identical to our pilot. Neighborhood Art Supply’s <a href="https://www.youtube.com/watch?v=C98Fuo4c5K0">premium music branding lesson</a> and <a href="https://www.youtube.com/watch?v=5-l_t10UabU">content strategy lesson</a> emphasize differentiation, a ladder of participation and repeatable production instead of constant spending.</p>
        <p><a href="https://www.youtube.com/watch?v=ivKnj9ffcmE">Chris Do’s value-based pricing lesson</a> and <a href="https://thefutur.com/watch/how-to-charge-for-creative-work-sales-masterclass">The Futur’s sales masterclass</a> reinforce one useful rule: understand the business problem and potential value before quoting. <a href="https://thefutur.com/podcast/chris-do-qualify-clients-before-writing-proposals">Qualify before writing proposals</a>, and agree on measurable objectives rather than setting a price from imagined earnings. Our focus is practical implementation and measurement, between education and full agency production.</p>
        <p><Link href="/field-notes/from-character-to-commerce/">The Dallas XY experiment</Link> is our service-origin case: from existing concept and merchandise to game design, rights questions and the first useful test. It precedes the reactor case studies without being part of their reading order.</p>
        <p><Link href="/creator-readiness/">Start with the free Creator Readiness 2027 gift kit</Link>. The gift stands on its own; these optional services are separate.</p>
        <h3>Proposed Loptr Lab fees (USD, not an active price list)</h3>
        <div className="editorial-grid editorial-grid-cards">
          <div className="editorial-card"><h4>Free · The 15-minute spark</h4><p>One goal, one existing asset or audience opportunity, one next step and an optional quote. No unpaid custom production; opt-in only. At a $75/hour acquisition assumption, fifteen minutes costs us $18.75, or $37.50 including fifteen minutes for prep/follow-up.</p></div>
          <div className="editorial-card"><h4>$1,500 · Strategy brief</h4><p>One source-backed channel audit, permissions checklist, 90-day roadmap, budget and handoff for the client to implement. Modeled direct labor $928, expenses $50, contingency $146.70 and processing $45; $330.30 contribution before overhead.</p></div>
          <div className="editorial-card"><h4>$4,000 · Guided 90-day pilot</h4><p>One creator, one agreed business objective and one bounded workstream: baseline and access review, approved assets or sample tests, limited distribution and measurement, handoff. This is the recommended starting implementation package, not full management.</p></div>
          <div className="editorial-card"><h4>$8,000 · Expanded 90-day pilot</h4><p>Two separately scoped and costed workstreams, e.g. music/content plus merch or events; $4,640 labor, $152.04 modeled direct expenses, $718.81 contingency, $240 processing, $2,249.15 contribution before overhead.</p></div>
        </div>
        <p><strong>Our $4,000 pilot economics:</strong> 58 hours at $40/hour = $2,320 labor; $76.02 modeled sample cost; 15% reserve on direct costs = $359.40; illustrative 3% processing = $120. Remaining contribution is $1,124.58 (28.1%) before acquisition, insurance, overhead, taxes and additional expenses. A $3,600 floor would leave $736.58 (20.5%). Neither price is justified by follower count. Confirm labor bids, capacity, rights, client value and exact scope before a signed quote; additional production, licensing, advertising, travel and vendor spend must be agreed separately.</p>
        <p><strong>Client economics matter too.</strong> Field Note 037’s 225-unit break-even assumes the illustrative internal $2,396.02 pilot cost, not a commercial service fee. At a $4,000 client price including modeled samples, the same $10.775358 contribution per unit and 80/20 mix (not actual margins) need 375 units to cover fees, 465 for approximately $1,010 surplus, and 605 for approximately $2,519 growth funding. Confirm real cost and conversion before choosing a goal. A client with a smaller addressable opportunity should choose the brief or self-implement.</p>
        <p>Proposed payment schedule: 40% to begin, 30% at an agreed midpoint and 30% at acceptance/handoff. Fund each phase and approved expenses before further work; changes require written scope and pricing. Clients retain their creative assets, accounts and editorial independence. Measure cost per useful action and paid editor hour alongside real revenue, consent and accessibility. No outcome or availability is guaranteed.</p>
        <p><Link href="/field-notes/hip-hop-lives-beyond-the-feed/#sample-download">Download the independent Scru case sample, EPK and scenario data</Link> · <Link href="/field-notes/reaction-economy/#reactor-dossiers">Explore the January reactor dossier series</Link>.</p>
      </section>

      <section className="editorial-card editorial-card-spaced" aria-labelledby="community-impact-case">
        <p className="eyebrow">COMMUNITY IMPACT · INDEPENDENT CASE STUDY</p>
        <h2 id="community-impact-case">What we do with influence</h2>
        <p>Colin Kaepernick and Know Your Rights Camp show how cultural visibility can become practical education, community support and creative agency. This is a separate community-impact example, not part of the Reactor Economy series or a Loptr Lab partnership. <Link href="/field-notes/what-we-do-with-influence/">Read the Atlanta recollection and community-impact case study.</Link></p>
      </section>

      <h2>And the number?</h2>
      <p>Maybe the email will turn up. Maybe someone at The Futur can find the record. I would love to recover the number—not as a credential, but as a breadcrumb connecting an old commitment to the work happening now.</p>
      <p>In the meantime, the mission is no longer just something I signed up to hear about. It has become a design constraint for what we're building: creative independence should be practical, accessible, and supported by infrastructure that respects the person doing the work.</p>
      <p><strong>Make a living doing what you love. Keep your soul. And, where possible, own the means by which your work reaches the world.</strong></p>

      <aside className="editorial-callout">
        <strong>Continue the journey</strong>
        <p>Explore the <Link href="/field-notes/">Play It Forward Field Notes</Link> and the wider <a href="https://atmosphere.loptrlab.com/">Loptr Lab Atmosphere</a> work on creative ownership, open infrastructure, and independent publishing.</p>
      </aside>
    <ReactionSeries current="one-billion-mission" />
    </article>
    <SiteDirectoryFooter tagline="INDEPENDENT · FAN-LED · ACCESSIBLE · FIELD NOTES"/>
  </main>;
}
