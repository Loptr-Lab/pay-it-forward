import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { SITE_ORIGIN, definePageMetadata } from "@/lib/site-metadata";
import Breadcrumbs from "../../components/Breadcrumbs";
import RelatedFieldNotes from "../../components/RelatedFieldNotes";
import SiteDirectoryFooter from "../../components/SiteDirectoryFooter";

const title = "Mayhem On Air: Where’s the Action Plan?";
const path = "/field-notes/mayhem-on-air-action-plan/";
const description = "Phuck Godfellow’s original recruitment-poster satire challenges the attention economy with a practical 15 for 5 invitation: support independent creators, respect labor, and protect audience choice.";
const artwork = "/images/mayhem-on-air-action-plan.webp";
const alt = "Phuck Godfellow, a grinning yellow cartoon radio host in a green cap and headphones, broadcasts from a dark retro booth beside a brass microphone, tape reel and a corridor ending at a glowing yellow door. Poster text: Mayhem On Air. Where’s the action plan? 15 for 5.";

export const metadata: Metadata = definePageMetadata({
  title: title + " | PLAY IT FORWARD",
  description,
  alternates: { canonical: SITE_ORIGIN + path },
  openGraph: { title, description, type: "article", url: SITE_ORIGIN + path, publishedTime: "2026-12-26", images: [{ url: SITE_ORIGIN + artwork, width: 1200, height: 675, alt }] },
  twitter: { card: "summary_large_image", images: [{ url: SITE_ORIGIN + artwork, alt }] },
});

export default function Page() {
  return <main className="field-notes">
    <article className="editorial-article editorial-article-spaced">
      <Breadcrumbs items={[{label:"Home",href:"/"},{label:"Field Notes",href:"/field-notes/"},{label:title,href:path}]} />
      <p className="eyebrow">PLAY IT FORWARD · FIELD NOTES 044 · ORIGINAL SATIRE · <time dateTime="2026-12-26">DECEMBER 26, 2026</time></p>
      <header>
        <h1 className="editorial-title-wide">MAYHEM ON AIR.<br/><em>WHERE&apos;S THE ACTION PLAN?</em></h1>
        <p className="editorial-lede-fluid">We want you. Not your data. An original public-service-announcement parody from Phuck Godfellow, our fictional broadcaster in the Inpatient Corridors world.</p>
        <figure className="editorial-media-figure">
          <Image src={artwork} width={1200} height={675} alt={alt} unoptimized />
          <figcaption className="editorial-note">Original AI-assisted Loptr Lab illustration, using Phuck’s established character design. Fictional setting, no sponsor or artist endorsement. <a href={artwork}>Open the full-size concept image.</a></figcaption>
        </figure>
      </header>
      <section className="editorial-card editorial-card-spaced" aria-labelledby="broadcast">
        <h2 id="broadcast">We want you. Not your data.</h2>
        <p><strong>Phuck Godfellow, fictional broadcaster:</strong></p>
        <p>G&apos;day, Earthlings. Another bloke&apos;s discovered the word <em>symbiosis</em>. Magnificent. The quadraphonic waffle is coming through all four speakers, but where&apos;s the bloody action plan?</p>
        <p>Meanwhile, Captain Clout&apos;s been offered a shiny necklace and a window seat on a flight to the corporate kitchen. The menu says <em>To Serve Man</em>. Mate, that&apos;s a cookbook.</p>
        <p>So here&apos;s a radical notion: help someone build something useful. Give an independent developer a platform. Pay a tester for their time. Let the punters keep their work and their data. Stop confusing an audience with an ingredient.</p>
        <p className="editorial-note">Original recruitment-poster satire. Captain Clout is a fictional caricature of the attention economy, not an allegation about any real broadcaster. This is not a transcript of an actual broadcast or an artist’s remarks.</p>
      </section>
      <section className="editorial-card editorial-card-spaced" aria-labelledby="mission">
        <p className="eyebrow">YOUR MISSION · 15 FOR 5</p>
        <h2 id="mission">Take one practical step.</h2>
        <p>Find one independent creator or useful tool. Take one practical step to support them. And if you&apos;d rather help us build a better system, come break our build.</p>
        <p>That could mean sharing a creator’s official page with credit, purchasing their work if you choose, or volunteering a useful observation about the accessibility of a free playtest. Participation is optional. No payment, signup or data surrender is required to read this article or browse the host kit.</p>
        <div className="editorial-actions">
          <Link className="button primary" href="/#15-for-5">EXPLORE 15 FOR 5 ↗</Link>
          <a className="button secondary" href="https://duet.loptrlab.com/break/community-host-kit.html">OPEN THE COMMUNITY HOST KIT ↗</a>
        </div>
      </section>
      <h2 id="editorial-context">From discussion to useful work</h2>
      <p>The independent music conversation, including themes explored in our Ren-related Field Notes, raises a question larger than any one artist: how can cultural influence translate into concrete opportunities for the people creating, testing and sustaining the work? Here, the character expresses our own editorial position through fiction. It does not purport to establish another person’s intentions, private activities or participation in our project.</p>
      <p>We can start by <Link href="/field-notes/pass-the-mic/">scoping a paid creative brief</Link>, respecting licensing and attribution, and making it easier for audiences to support artists directly without becoming the product.</p>
      <p className="editorial-note">Independent fictional editorial, developed with AI assistance and human direction. <em>To Serve Man</em> refers to the cultural idea of the cookbook twist; no television footage or music is reproduced. No brand sponsorship, commercial relationship or recruitment offer is claimed.</p>
      <RelatedFieldNotes current="mayhem-on-air-action-plan" />
    </article>
    <SiteDirectoryFooter tagline="INDEPENDENT · FAN-LED · ACCESSIBLE · FIELD NOTES" />
  </main>;
}
