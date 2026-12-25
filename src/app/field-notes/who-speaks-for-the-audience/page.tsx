import RelatedFieldNotes from "../../components/RelatedFieldNotes";
import { SITE_ORIGIN, definePageMetadata } from "@/lib/site-metadata";
import Link from "next/link";
import type { Metadata } from "next";
import Breadcrumbs from "../../components/Breadcrumbs";
import SiteDirectoryFooter from "../../components/SiteDirectoryFooter";

const title = "Plan B: Who Speaks for the Audience?";
const path = "/field-notes/who-speaks-for-the-audience/";
const description = "Turning ticketing frustration into collective audience representation, accessible participation and independent accountability.";
const published = "2026-12-11";
const canonical = SITE_ORIGIN + path;
const image = SITE_ORIGIN + "/wolfs-gambit/road-to-wembley.webp";
export const metadata: Metadata = definePageMetadata({ title: title + " | PLAY IT FORWARD", description, alternates: { canonical }, openGraph: { title, description, url: canonical, type: "article", publishedTime: published, images: [{url:image,alt:"Illustrated Road to Wembley journey"}] }, twitter: {card:"summary_large_image", title, description, images:[image]} });

export default function Page() {
  return <main className="field-notes">
    <header className="topbar page-pathways"><nav aria-label="Page pathways"><Link href="/">Home</Link><Link href="/field-notes/">Field Notes</Link><Link href="/tour-resilience/">Plan B</Link></nav></header>
    <article className="editorial-article editorial-article-spaced">
      <Breadcrumbs items={[{label:"Home",href:"/"},{label:"Field Notes",href:"/field-notes/"},{label:title,href:path}]}/>
      <p className="eyebrow">PLAY IT FORWARD · FIELD NOTES 023 · AUDIENCE ADVOCACY</p>
      <h1>{title}</h1>
      <p>Dominique Devereaux / I. B. Loud · <time dateTime={published}>December 11, 2026</time></p>
      <p className="editorial-lede-fluid">Turning ticketing frustration into collective representation.</p>
      <p>When ticketing infrastructure fails, disappointed audiences often turn towards the one person they feel connected to: the artist. But the artist should not become the customer service department for an entire industry.</p>
      <p>Recent fan reports surrounding the Wembley ticket sales describe unsuccessful waiting-room experiences, unsuccessful purchase attempts and concerns about resale listings. These are attributed experiences, not an independently verified technical diagnosis or proof of scalping. Behind those reports are people for whom music represents more than entertainment. It can offer community, emotional expression and a meaningful connection during difficult periods of their lives. Their experiences deserve to be heard.</p>
      <h2>The audience needs representation</h2>
      <p>On April 17, 2026, the UK&apos;s <a href="https://publications.parliament.uk/pa/cm5901/cmselect/cmcumeds/1628/report.html">fan-led review of live and electronic music</a> recommended establishing a Music Fans Association to strengthen audience representation in industry decision-making. The Music Fans&apos; Voice survey gathered responses from 8,108 fans, providing evidence about ticketing fairness, accessibility, safety and inclusion. The groundwork already exists. We should support it rather than create another isolated campaign. Follow the <a href="https://committees.parliament.uk/work/9161/fanled-review-of-live-and-electronic-music/">parliamentary review</a> and its <a href="https://publications.parliament.uk/pa/cm5902/cmselect/cmcumeds/549/report.html">government response</a>; a recommendation is not proof that an association has been established.</p>
      <h2>Document the failure</h2>
      <p>Affected audiences can contribute useful evidence without attacking the artist or disclosing sensitive personal information. Record the provider, sale date and time, queue errors, advertised prices, accessibility barriers and observed resale listings. Keep original evidence privately; redact names, minors&apos; details, payment information, barcodes and account identifiers before sharing. Separate firsthand experiences from assumptions about causes.</p>
      <ul><li>How was ticket inventory allocated?</li><li>What happens when waiting rooms or payment systems fail?</li><li>How are automated purchases detected and genuine customers protected?</li><li>How are disabled audiences accommodated?</li><li>What remedies exist when infrastructure fails?</li></ul>
      <h2>Direct the evidence where it belongs</h2>
      <ul><li><a href="https://fanfairalliance.org/">FanFair Alliance</a>: UK campaign against exploitative resale. <a href="https://fanfairalliance.org/have-your-say/">Have Your Say</a> accepts accounts of ticket touting for moderated public publication; omit private or identifying details. <a href="https://fanfairalliance.org/declaration/">The FanFair Declaration</a> sets out commitments for music businesses, including face-value resale and measures against touting. Its <a href="https://fanfairalliance.org/fanfair-alliance-urges-3-pro-consumer-measures-to-end-mass-scale-ticket-touting/">three-point proposal</a> addresses legislation, platform promotion and industry practice.</li><li><a href="https://musicfansvoice.uk/">Music Fans&apos; Voice</a>: published audience survey results and fan-led review; not a live ticket complaint service.</li><li><a href="https://attitudeiseverything.org.uk/audiences/share-your-feedback-with-us/">Attitude is Everything</a>: confidential accessibility feedback for industry improvement, not individual casework or complaint resolution.</li><li><a href="https://www.gov.uk/guidance/tell-the-cma-about-a-competition-or-market-problem">Competition and Markets Authority</a>: market-wide concerns, not individual ticket resolution.</li><li>Official ticketing and venue complaint channels: individual service issues and available remedies. A failed purchase does not guarantee compensation or a ticket.</li></ul>
      <p>FanFair&apos;s public testimony dates back to 2016 and includes reports of rapid sellouts and high-priced resale. These accounts illustrate a longstanding concern, not proof of the cause of the Wembley failures. FanFair cannot guarantee replacement tickets or repair primary-sale software. Play It Forward may evaluate the declaration and its relevance to Atmosphere Tickets; no signature, partnership or implementation is claimed.</p>
      <p>Share reports with relevant organizations voluntarily and respectfully. Do not target individual staff, repeatedly contact performers or publish another person&apos;s story without consent.</p>
      <h2>Plan B: Participation without a ticket</h2>
      <p>Play It Forward continues to explore independent local experiences, accessible participation, licensed satellite screenings where authorized, and free interactive storytelling. These alternatives are not substitutes for consumer rights. They preserve cultural participation while the industry addresses its responsibilities. No artist participation, additional performance or licensing agreement is assumed.</p>
      <p><Link href="/tour-resilience/#minneapolis-pilot">Explore the existing Minneapolis pilot</Link> · <Link href="/adventure/the-exit-is-still-free/">Play the free adventure</Link></p>
      <h2>Our invitation</h2>
      <p>We invite audiences, accessibility specialists, independent artists, venues, consumer organizations and technology developers to examine how ticketing infrastructure can become more transparent, resilient and accountable. Submit public, non-sensitive design feedback through the <a href="https://github.com/Loptr-Lab/pay-it-forward/issues">existing project issue tracker</a>. Use official private complaint routes for personal case records. No new complaint database is being established.</p>
      <p>Artists should be free to create. Audiences should have a meaningful voice. Infrastructure providers should be accountable for the services they deliver.</p>
      <p><strong>The audience is not the problem. The artist is not the help desk. Fix the infrastructure.</strong></p>
      <h2>Continue reading</h2>
      <p><Link href="/field-notes/who-pays-when-the-software-fails/">Field Notes 021: Who Pays When the Software Fails?</Link> · <Link href="/field-notes/when-the-audience-becomes-the-infrastructure/">Field Notes 022: When the Audience Becomes the Infrastructure</Link> · <Link href="/tour-resilience/#audience-voice">Plan B: audience advocacy</Link></p>
      <p><em>Independent audience advocacy. No affiliation, endorsement, artist commitment or finding of legal wrongdoing is implied.</em></p>
    </article>
    <RelatedFieldNotes current="who-speaks-for-the-audience"/>
    <SiteDirectoryFooter tagline="INDEPENDENT · FAN-LED · ACCESSIBLE · FIELD NOTES"/>
  </main>;
}
