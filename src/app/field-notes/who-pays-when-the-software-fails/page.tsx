import RelatedFieldNotes from "../../components/RelatedFieldNotes";
import { SITE_ORIGIN, definePageMetadata } from "@/lib/site-metadata";
import Link from "next/link";
import type { Metadata } from "next";
import Breadcrumbs from "../../components/Breadcrumbs";
import SiteDirectoryFooter from "../../components/SiteDirectoryFooter";

const title = "Who Pays When the Software Fails?";
const path = "/field-notes/who-pays-when-the-software-fails/";
const canonical = SITE_ORIGIN + path;
const description = "After the first Wembley pre-sale: ticketing reliability, artist leverage, accessibility, compliance remedies and the wider economic cost of digital exclusion.";
const published = "2026-12-08";

export const metadata: Metadata = definePageMetadata({
  title: title + " | PLAY IT FORWARD",
  description,
  alternates: { canonical },
  openGraph: { title, description, url: canonical, type: "article", publishedTime: published, images: [{url:SITE_ORIGIN + "/wolfs-gambit/road-to-wembley.webp",alt:"Illustrated Road to Wembley journey"}] },
  twitter: { card: "summary_large_image", title, description, images: [SITE_ORIGIN + "/wolfs-gambit/road-to-wembley.webp"] },
});

export default function Page() {
  return <main className="field-notes">
    <header className="topbar page-pathways"><nav aria-label="Page pathways"><Link href="/">Home</Link><Link href="/field-notes/">Field Notes</Link><Link href="/tour-resilience/london/">Road to Wembley</Link></nav></header>
    <article className="editorial-article editorial-article-spaced">
      <Breadcrumbs items={[{label:"Home",href:"/"},{label:"Field Notes",href:"/field-notes/"},{label:title,href:path}]}/>
      <p className="eyebrow">PLAY IT FORWARD · FIELD NOTES 021 · ROAD TO WEMBLEY</p>
      <h1>{title}</h1>
      <p>Dominique Devereaux / I. B. Loud · <time dateTime={published}>December 8, 2026</time></p>
      <p className="editorial-lede-fluid">Creative independence means little if audiences cannot access the experience.</p>
      <p>Following the first pre-sale for Ren&apos;s March 2027 Wembley performance, we are witnessing a distinction that deserves greater attention across the creative industries: the difference between creative control and infrastructure control.</p>
      <p>The Patreon ticket allocation sold out. That is an achievement worth celebrating. Yet some genuine customers reported being identified as bots, encountering technical difficulties and spending considerable time attempting to complete a transaction.</p>
      <p>In a public statement reposted by a community member, Connor, Ren&apos;s manager, described encountering similar difficulties himself. He recognized both the necessity of protecting ticket sales from exploitation and the frustration caused when those protections interfere with legitimate participation. He also described the team&apos;s reliance on external ticketing infrastructure and thanked AEG and AXS for their assistance. His account is attributed testimony, not an independent technical audit.</p>
      <p>That distinction matters. The artist creates the demand. The infrastructure provider is responsible for delivering its contracted service. When infrastructure fails, the artist and the audience should not automatically absorb every consequence.</p>
      <h2>Where ticket sales stand</h2>
      <p>As of December 8, the Patreon allocation is reported sold out, not the entire show. The artist pre-sale is scheduled for December 9 at 10 AM UK time; the venue lists a December 10 pre-sale and December 11 general sale, both at 10 AM UK time (4 AM US Central). These are scheduled releases, not a guarantee of availability. Check the <a href="https://www.ovoarena.co.uk/events/detail/ren">official venue listing</a> before making travel or purchase decisions.</p>
      <h2>When security becomes exclusion</h2>
      <p>Anti-bot technology serves a legitimate purpose. But its effectiveness cannot be measured exclusively by how many automated transactions it prevents. It must also be measured by how many genuine customers it incorrectly excludes, how quickly those customers can recover access and whether alternative purchasing routes are genuinely accessible.</p>
      <p>AXS&apos;s published troubleshooting guidance includes changing browsers, internet connections and disabling certain privacy features. These may be practical troubleshooting measures. They are not substitutes for reliable software engineering. The customer should not become the unpaid quality-assurance department for a commercial platform.</p>
      <p>For the next release, affected customers can use the official support channel and preserve dated screenshots of errors, device/browser details and any order information privately. Do not share credentials, payment details or ticket barcodes publicly. A failed attempt to buy a scarce ticket does not by itself prove a technical fault or a legal violation.</p>
      <h2>The cost extends beyond the ticket</h2>
      <p>One customer in the public discussion reported paying £214.45 for three standing tickets with an underlying price of £165. That represents £49.45 in additional charges. This is an individual report, not independently audited pricing evidence or proof of unlawful fees. But the transaction illustrates a larger question: what value and accountability accompany the fees consumers pay?</p>
      <p>According to UK Music, music tourism generated £11.2 billion in spending during 2025. A live performance supports much more than the artist. It supports accommodation, transportation, hospitality, production crews, security personnel, local businesses and an extensive supply chain.</p>
      <p>A failed transaction can interrupt that economic journey before it begins. Even when another customer purchases the available ticket, the original customer&apos;s wasted time and exclusion do not disappear.</p>
      <p>Consider an illustrative scenario: 10,000 customers spending 45 unnecessary minutes at an assumed value of £15 per hour would represent 7,500 hours and £112,500 of consumer time. A separate scenario in which 100 trips are genuinely forgone at £250 of ancillary local spending per trip would represent £25,000 of potential local spending exposure. These are hypothetical calculations, not measured losses at Wembley or recoverable damages. Replacement buyers and spending elsewhere may offset local losses; time costs and gross spending should not be added as if they were equivalent measures of national economic loss.</p>
      <h2>Artists should negotiate infrastructure accountability</h2>
      <p>Artists have spent decades negotiating ownership of masters, publishing rights, distribution arrangements and creative freedom. Technology procurement deserves the same scrutiny.</p>
      <p>Ticketing agreements should address capacity testing, accessibility, transparent pricing, false-positive detection, incident recovery, independent audits and measurable remedies when contracted performance standards are not met. An artist should be able to request evidence that a platform performs as represented.</p>
      <ul>
        <li>Require representative load and accessibility testing before the sale.</li>
        <li>Specify false-positive measurements, human review and an equivalent assisted booking route.</li>
        <li>Require incident records, root-cause analysis, corrective-action deadlines and verification of the fix.</li>
        <li>Negotiate enforceable service levels, appropriate service credits, audit rights and termination or migration provisions for persistent failures.</li>
      </ul>
      <p>Where contractual or statutory obligations are breached, appropriate remedies may include corrective action, compensation, service credits or termination, subject to the circumstances and applicable law. Under English law, section 13 of the Supply of Goods and Services Act 1982 may imply reasonable care and skill in relevant business-to-business service contracts. The contracting party, agreement, evidence, causation and liability limitations determine what remedies are actually available. The artist may need to act through the promoter or another contracting party.</p>
      <p>This is not about eliminating anti-bot protection. It is about ensuring that protection works for the people it is supposed to protect.</p>
      <h2>Compliance should begin before the doors open</h2>
      <p>The UK&apos;s Equality Act 2010, Consumer Rights Act 2015 and Digital Markets, Competition and Consumers Act 2024 provide mechanisms for examining barriers to participation and unfair commercial practices. Depending on the circumstances, reasonable adjustments, contractual service remedies and regulatory enforcement may be relevant. These laws do not guarantee a ticket or compensation simply because an allocation sells out.</p>
      <p>The CMA&apos;s 2025 Ticketmaster undertakings demonstrate that established industry practices can be challenged and changed. Those undertakings concern Ticketmaster, not AXS, and establish no finding about this Wembley sale.</p>
      <p>We should not wait until a failure becomes a national controversy before asking whether the software serves its intended audience. Accessibility, security, reliability and consumer protection belong in the acceptance criteria before a system is approved for commercial use.</p>
      <h2>Why we are building the Road to Wembley</h2>
      <p>Our independent Road to Wembley experiment is not dependent upon obtaining a concert ticket, securing Ren&apos;s endorsement or establishing a relationship with his management.</p>
      <p>The concert is a cultural reference point for a broader investigation into creative infrastructure, artist development, accessible participation and economic agency.</p>
      <p>Through Play It Forward, we are exploring how independent creators can build experiences that preserve meaningful participation even when someone cannot afford a product, access a venue or complete a commercial transaction. That is also why <Link href="/adventure/the-exit-is-still-free/">The Exit Is Still Free</Link> remains playable without a purchase.</p>
      <p>We cannot demand accountability from the wider industry without applying the same standards to our own work.</p>
      <p>The ultimate measure of technological progress is not how efficiently a system processes the people it admits. It is also how responsibly it treats the people it leaves behind.</p>
      <p><strong>The exit is still free. Access should not be an afterthought.</strong></p>
      <p><Link href="/tour-resilience/london/#road-to-wembley">Road to Wembley</Link> · <Link href="/field-notes/build-the-experience-before-you-market/">Previous: Field Notes 020</Link></p>
      <p><em>Independent educational commentary, not legal advice. No affiliation with Ren, his management, AEG, AXS or OVO Arena Wembley is claimed. Reported technical difficulties do not establish a legal violation. The actual technical cause, scale and economic losses remain unknown.</em></p>
      <h2>December 9 follow-up: a separate path to access</h2><p>Public exhibition of a concert feed is a potential licensed extension, not a workaround for ticketing or an announced Wembley broadcast. <Link href="/field-notes/when-the-audience-becomes-the-infrastructure/">Field Notes 022</Link> examines Minneapolis as an independent local pilot, including territorial restrictions, licensing, accessible ticketing and a fallback that does not require Ren.</p>
      <h2>Sources and further reading</h2>
      <ul>
        <li><a href="https://www.reddit.com/r/ren/comments/1yg3iv2/from_connor_rens_manager/">Public repost of statement attributed to Connor, December 8, 2026</a> (including attributed customer accounts).</li>
        <li><a href="https://www.ovoarena.co.uk/events/detail/ren">OVO Arena Wembley: official event and ticket releases</a></li>
        <li><a href="https://axssupportuk.axs.com/hc/en-gb/articles/14183854434460-The-website-has-identified-me-as-a-bot">AXS anti-bot troubleshooting guidance</a> · <a href="https://axssupportuk.axs.com/hc/en-gb/requests/new">AXS support</a></li>
        <li><a href="https://www.ukmusic.org/research-reports/this-is-music-2026/">UK Music: This Is Music 2026</a></li>
        <li><a href="https://www.gov.uk/government/news/cma-secures-changes-from-ticketmaster-following-oasis-tickets-investigation">CMA: Ticketmaster undertakings, September 2025</a></li>
        <li><a href="https://www.legislation.gov.uk/ukpga/2010/15/section/29">Equality Act 2010, section 29</a></li>
        <li><a href="https://www.legislation.gov.uk/ukpga/2015/15/section/49">Consumer Rights Act 2015, section 49</a></li>
        <li><a href="https://www.legislation.gov.uk/ukpga/2024/13/part/4">Digital Markets, Competition and Consumers Act 2024, Part 4</a></li>
        <li><a href="https://www.legislation.gov.uk/ukpga/1982/29/section/13">Supply of Goods and Services Act 1982, section 13</a></li>
      </ul>
    </article>
    <RelatedFieldNotes current="who-pays-when-the-software-fails"/>
    <SiteDirectoryFooter tagline="INDEPENDENT · FAN-LED · ACCESSIBLE · FIELD NOTES"/>
  </main>;
}
