import RelatedFieldNotes from "../../components/RelatedFieldNotes";
import { SITE_ORIGIN, definePageMetadata } from "@/lib/site-metadata";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import SiteDirectoryFooter from "../../components/SiteDirectoryFooter";
import Breadcrumbs from "../../components/Breadcrumbs";

const path = "/field-notes/nice-jacket-wheres-my-check/";
const title = "NICE JACKET. WHERE’S MY CHECK?";
const description = "Phuck Godfellow’s unofficial workwear satire shows how a creator can test a public pitch before a partnership, preserve transparency, and make play accessible without giving labor away.";
const artwork = "/images/phuck-unofficial-workwear-concept.webp";
const alt = "Unofficial, unpaid spec concept: Phuck Godfellow, a fictional esports broadcaster, stands at a microphone wearing a dark green canvas jacket, black pants and cream shoes. NICE JACKET. WHERE’S MY CHECK? Play is free. Production isn’t. Not sponsored.";

export const metadata: Metadata = definePageMetadata({
  title: title + " | PLAY IT FORWARD",
  description,
  alternates: { canonical: SITE_ORIGIN + path },
  openGraph: { title, description, type: "article", images: [{ url: SITE_ORIGIN + artwork, width: 1122, height: 1402, alt }] },
  twitter: { card: "summary_large_image", images: [{ url: SITE_ORIGIN + artwork, alt }] },
});

export default function NiceJacketWheresMyCheck() {
  return <main className="field-notes">
    
    <article className="editorial-article editorial-article-spaced">
      <Breadcrumbs items={[{label:"Home",href:"/"},{label:"Field Notes",href:"/field-notes/"},{label:"Nice Jacket. Where’s My Check?",href:path}]} />
      <p className="eyebrow">PLAY IT FORWARD · FIELD NOTES 034 · <time dateTime="2026-12-23">DECEMBER 23, 2026</time></p>
      <h1 className="editorial-title-wide">NICE JACKET.<br/><em>WHERE’S MY CHECK?</em></h1>
      <p className="editorial-lede-fluid">Play is free. Production isn’t. Phuck Godfellow has a nice jacket and a perfectly reasonable question.</p>
      <section className="editorial-card editorial-card-spaced" aria-labelledby="concept-label">
        <h2 id="concept-label">Unofficial satire / unpaid spec ad</h2>
        <p><strong>AI-generated outfit visualization, not a product photograph or product review.</strong> This independent concept was not commissioned, sponsored, paid for or endorsed by Carhartt or Carhartt WIP. The illustrated jacket patch is decorative concept artwork, not evidence of an official garment or a brand relationship.</p>
        <figure className="editorial-media-figure">
          <Image src={artwork} alt={alt} width={1122} height={1402} unoptimized />
          <figcaption className="editorial-note">Original AI-assisted Loptr Lab satire; no official brand creative was used. The subject and its dialogue are fictional. <a href={artwork}>Open the full-size concept image.</a></figcaption>
        </figure>
      </section>
      <h2 id="the-pitch">The pitch, before the partnership</h2>
      <p>Phuck Godfellow, our fictional Mayhem broadcaster, wears his ambition on his sleeve. We are testing whether a character can introduce a wardrobe, a creative brief and a playable world without pretending a sponsor already exists. The joke belongs to our character. The work behind it is real: writing, character design, costume research, music, editing, accessibility and production review. A portfolio sample is evidence of capability, not a promise to produce finished work for free.</p>
      <h2 id="wardrobe">From the fictional to the wearable</h2>
      <p>Our styling reference is Carhartt WIP&apos;s <a href="https://us.carhartt-wip.com/en-us/products/og-detroit-jacket-raven-black-stone-canvas-1129">OG Detroit Jacket (Winter), Raven/Black (stone canvas)</a>, a loose-fit, heavyweight cotton canvas jacket with quilted lining and adjustable cuffs, paired with its <a href="https://us.carhartt-wip.com/en-us/products/single-knee-pant-black-rinsed-1332">black Single Knee Pant</a>, a relaxed straight canvas pant inspired by workwear. These are published product references, not a custom outfit we commissioned or garments we have tested. The artwork interprets the silhouette; it is not an exact digital representation. Keep Mayhem&apos;s original green-and-gold identity distinct from the brand&apos;s official marks.</p>
      <p>There is a useful industry precedent: <a href="https://us.carhartt-wip.com/en-us/journal/fcrb-x-carhartt-wip">F.C.Real Bristol x Carhartt WIP</a> developed a fictional football club conceived in 1999 into a 2026 apparel capsule and public table-football events. We are not connected to that project. Its lesson is that fictional culture can invite tangible participation. Our own version needs real player feedback.</p>
      <h2 id="test-plan">Show evidence, not inflated reach</h2>
      <p>First test the original concept shots, wardrobe silhouette and sound in private. Keep source links, permissions, versions, credits, rejected takes and actual work hours. Offer captions, transcripts, readable print and reduced motion. Then invite a small public playtest.</p>
      <ul>
        <li><strong>Clarity:</strong> Did people recognize the satire, understand the lack of sponsorship and identify the fictional character?</li>
        <li><strong>Participation:</strong> Record only aggregate playtest-link visits, voluntary completions and access barriers. Views are not customers; no new ad tracker, private player dossier or forced account.</li>
        <li><strong>Cost:</strong> Calculate actual cost per completed review, including creator hours, equipment and accessibility work. Agree on paid scope, term, media rights and usage fees before a sponsor receives commercial assets. Do not invent return on investment from views.</li>
      </ul>
      <p><a href="https://www.carhartt.com/SponsorshipHome">Carhartt&apos;s sponsorship guidance</a> asks sports and entertainment properties to establish an audience and a tangible opportunity. Carhartt WIP is a separate company with its own <a href="https://us.carhartt-wip.com/en-us/contact">US contact route</a>. These are possibilities for future outreach, not confirmed partners, offers or requests for free products.</p>
      <section className="editorial-card editorial-card-spaced" aria-labelledby="fifteen-for-five">
        <p className="eyebrow">15 FOR 5 · YOUR CHOICE</p>
        <h2 id="fifteen-for-five">Give it fifteen seconds, then five minutes.</h2>
        <p>Take fifteen seconds to look at the concept, then five minutes to explore Mayhem or the existing free DUET playtest. Leave one useful observation if you wish. Play is not contingent on buying clothes, donating, signing up or posting. Support for production is entirely optional.</p>
        <div className="editorial-actions">
          <a className="button primary" href="https://loptrlab.com/mayhem/">EXPLORE MAYHEM ↗</a>
          <a className="button secondary" href="https://duet.loptrlab.com/break/duet/play/">PLAY DUET FREE ↗</a>
          <Link className="text-link" href="/#15-for-5">BACK TO 15 FOR 5 ↗</Link>
        </div>
      </section>
      <h2 id="credits">Keep the record straight</h2>
      <p>If a commercial relationship later exists, disclose it prominently, preserve the original test record and agree in writing which uses are authorized. See the <a href="https://www.ftc.gov/node/60343">FTC&apos;s disclosure guidance</a>. This is a practical exercise in distinguishing public evidence from a pitch, and a pitch from paid engagement. It does not report a partnership or a measured campaign outcome.</p>
      <p>Related Field Notes: <Link href="/field-notes/pass-the-mic/">Pass the Mic</Link> · <Link href="/field-notes/from-prompt-to-proof/">From Prompt to Proof</Link> · <Link href="/field-notes/build-the-experience-before-you-market/">Build the Experience Before You Market the Product</Link>.</p>
    </article>
    <RelatedFieldNotes current="nice-jacket-wheres-my-check"/>
    <SiteDirectoryFooter tagline="INDEPENDENT · FAN-LED · ACCESSIBLE · FIELD NOTES" />
  </main>;
}
