import { SITE_ORIGIN, definePageMetadata } from "@/lib/site-metadata";
import Link from "next/link";
import SiteDirectoryFooter from "../components/SiteDirectoryFooter";

export const metadata = definePageMetadata({ alternates: { canonical: SITE_ORIGIN + "/privacy/" }, title: "Privacy & Data | PLAY IT FORWARD", description: "Read how PLAY IT FORWARD handles website data, external services and privacy choices before exploring the project." });

export default function PrivacyPage() {
  return <main className="experience-page">
    <header className="experience-nav page-pathways"><nav aria-label="Page pathways"><Link href="/">Home</Link><Link href="/adventure/">Fan adventure</Link><Link href="/route/">Tour map</Link></nav></header>
    <article className="quest-intro">
      <p className="eyebrow">LEGAL · PRIVACY · TRANSPARENCY</p><h1>PRIVACY<br/><em>&amp; DATA.</em></h1>
      <p><strong>Last updated: December 29, 2026.</strong> PLAY IT FORWARD is an independent, experimental fan-adventure project. This page describes the site&apos;s current data practices; it is not legal advice or a compliance certification.</p>
      <h2>What the site collects</h2><p>The site does not provide user accounts, checkout, or a server-side submission system. The Radio Builder processes tracklists and DJ notes in the browser. Optional draft saving stores one show in local browser storage until deleted or replaced. CSV and JSON downloads stay on your device; share links encode show content and anyone holding the link can read it. PIXIE is a local page-navigation helper—not a live AI chat. Its prompts are not sent to a service or saved by this site. The optional <Link href="/creator-readiness/#self-serve-spark">Creator Readiness Spark</Link> keeps answers only in the open page’s memory, not local or session storage, a share URL, an AI service or a submission endpoint. Refreshing clears progress. A copy or downloadable plain-text brief is created only on request. A separate optional email link opens the visitor’s own email app with a generic subject; the site does not attach or transmit the brief.</p>
      <h2>Hosting and analytics</h2><p>The site is published through GitHub Pages. We removed the site-wide Microsoft Clarity analytics script on December 23, 2026; Play It Forward no longer loads it or intentionally records visitor sessions or heatmaps. Earlier versions included Clarity; its historical retention and settings have not been independently audited, and removal of the script does not delete previously collected records or existing browser cookies. Hosting providers may still process technical data under their own policies.</p>
      <h2>External links and embeds</h2><p>Links to maps, music services, social platforms, ticketing, publications, and other sites take you to third-party services with their own privacy practices. Opening those services may disclose connection information to them. Embedded or optional third-party content may also load their own resources.</p>
      <h2>Choices</h2><p>You can browse without signing in, buying anything, posting, or using PIXIE. You can use browser privacy controls to clear prior cookies or restrict third-party resources. Outside media or links may still have their own tracking and privacy practices.</p>
      <h2>Contact and corrections</h2><p>For privacy questions or correction requests, contact the project through the public repository. Do not include sensitive personal information in public issues.</p>
      <p><a href="https://www.microsoft.com/en-us/privacy/privacystatement" target="_blank" rel="noreferrer">Microsoft Privacy Statement ↗</a> · <a href="https://pages.github.com/" target="_blank" rel="noreferrer">GitHub Pages ↗</a></p>
      <p className="disclaimer">Independent project. No artist, label, venue, platform, or service endorsement is implied.</p>
    </article><SiteDirectoryFooter tagline="PRIVACY · INDEPENDENT · FAN-LED" />
  </main>;
}