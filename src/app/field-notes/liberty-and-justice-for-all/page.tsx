import Link from "next/link";
import type { Metadata } from "next";
import { SITE_ORIGIN, definePageMetadata } from "@/lib/site-metadata";
import Breadcrumbs from "../../components/Breadcrumbs";
import RelatedFieldNotes from "../../components/RelatedFieldNotes";
import SiteDirectoryFooter from "../../components/SiteDirectoryFooter";

const title = "Liberty and Justice for All: From Noise to Care";
const path = "/field-notes/liberty-and-justice-for-all/";
const description = "A documented USO-inspired example of accessible entertainment, independent media and veterans’ dignity; Break the Grid’s playable status and next voluntary test.";
const project = "https://ceo.loptrlab.com/inpatient-corridors-review/";

export const metadata: Metadata = definePageMetadata({
  title: title + " | PLAY IT FORWARD",
  description,
  alternates: { canonical: SITE_ORIGIN + path },
  openGraph: { title, description, type: "article", url: SITE_ORIGIN + path, publishedTime: "2026-12-29" },
});

export default function Page() {
  return <main className="field-notes">
    <article className="editorial-article editorial-article-spaced">
      <Breadcrumbs items={[{label:"Home",href:"/"},{label:"Field Notes",href:"/field-notes/"},{label:title,href:path}]} />
      <p className="eyebrow">PLAY IT FORWARD · FIELD NOTE 047 · CIVIC EDITORIAL · <time dateTime="2026-12-29">DECEMBER 29, 2026</time></p>
      <h1 className="editorial-title-wide">LIBERTY AND JUSTICE<br/><em>FOR ALL.</em></h1>
      <p className="editorial-lede-fluid">One nation under God, with liberty and justice for all. Those words mean little if access to care and a place in community end when a person comes home. Instead of amplifying another spectacle, we can build something that makes participation possible.</p>
      <h2 id="connection">An entertainment precedent</h2>
      <p>The idea predates today’s headlines. In a <a href="https://bsky.app/profile/ibloud.xyz/post/3lh7bu2vq3c2i">February 2, 2025 post</a>, our founder explicitly asked readers to consider the USO and relief for veterans and their supporters. She then linked the USO and music as a means of connection in a <a href="https://bsky.app/profile/ibloud.xyz/post/3ltotoewdrk2g">July 11, 2025 public post</a>. Her <a href="https://bsky.app/profile/ibloud.xyz/post/3mnfultpsr22j">June 3, 2026 public note on the USO</a> highlighted its 1941 origins and role in providing recreation and connection; a <a href="https://bsky.app/profile/ibloud.xyz/post/3mrpgsv5u4s2d">July 28, 2026 post</a> renewed the appeal for accessibility and support for those who serve. The USO’s own <a href="https://www.uso.org/entertainment">entertainment</a> and <a href="https://www.uso.org/programs/uso-gaming">gaming programs</a> demonstrate that entertainment and games can be a way to connect people. Its services primarily support currently serving personnel and their dependents, with <a href="https://www.uso.org/stories/3145-who-is-eligible-to-use-the-uso-4-faqs-about-the-military-nonprofit">specific eligibility rules</a>. Loptr Lab’s independent browser experiences are open to adults without military eligibility or purchase; no USO partnership is claimed.</p>
      <h2 id="accountability">A new crisis does not erase existing obligations</h2>
      <p>On December 28, President Trump ordered U.S. strikes on Cuba. The administration asserted a threat; the <a href="https://www.mprnews.org/story/2026/12/28/us-has-launched-strikes-on-cuba-in-a-major-escalation-trump-says">Associated Press via MPR News</a> and <a href="https://www.reuters.com/world/americas/trump-says-us-military-launched-precision-strike-against-cuba-2026-12-28/">Reuters</a> documented the escalation and questions surrounding its justification. Congress and independent journalism should scrutinize the rationale, authority and consequences, rather than allow intense coverage to displace unresolved responsibilities at home.</p>
      <p>In July 2025, the VA itself forecast a reduction of nearly 30,000 staff by the fiscal year’s end through departures and hiring restrictions (<a href="https://news.va.gov/press-room/va-to-reduce-staff-by-nearly-30k-by-end-of-fy2025/">VA announcement</a>). Its Inspector General’s <a href="https://vaoig.gov/reports/national-healthcare-review/oig-report-veterans-health-administrations-responses-severe">FY2026 staffing-shortage report</a> reports that VHA officials identified practical nursing as a severe shortage at 59% of facilities. The OIG collected facility responses at one point in time and did not independently validate them. The VA also reports <a href="https://news.va.gov/press-room/more-than-381k-veterans-enrolled-in-va-healthcare-in-fy2026/">381,252 new veteran enrollments in FY2026</a>. These are distinct measures, not proof of how any one patient fared. Ask for actual access, wait times, staffing and outcomes.</p>
      <p>Media ownership and editorial influence also deserve scrutiny. The <a href="https://www.sec.gov/Archives/edgar/data/1564708/000156470826000175/nws-20260630.htm">News Corp 2026 annual report</a> and <a href="https://www.sec.gov/Archives/edgar/data/1754301/000119312525198394/d90919dex991.htm">Fox Corporation’s 2025 ownership disclosure</a> document the Murdoch-related voting arrangements. They do not show that President Trump bought News Corp or Fox. Distinguish ownership disclosures, actual editorial decisions and political allegations. Our <Link href="/field-notes/hip-hop-lives-beyond-the-feed/">Blacksky independent creator pilot</Link> offers a separate, constructive way to support community-controlled discovery without making the audience a political or commercial target.</p>
      <h2 id="choice">Care and patient choice are not slogans</h2>
      <p>Our founder publicly raised affordability, access and minority-owned dispensary concerns in a <a href="https://bsky.app/profile/ibloud.xyz/post/3lcus5xtqxs2y">December 9, 2024 post</a>. That documents an earlier advocacy concern, not responsibility for a legislative outcome or a verified medical claim. Minnesota’s <a href="https://www.house.mn.gov/NewLaws/story/2023/5516">2023 cannabis law</a> established adult-use legalization alongside changes to the medical program. Advocating for lawful access, evidence and respectful medical discussion is distinct from making a treatment claim. The <a href="https://www.ptsd.va.gov/professional/treat/cooccurring/marijuana_ptsd_vets.asp">VA National Center for PTSD</a> explains why the 2023 VA/DoD guideline recommends against using cannabis to treat PTSD: evidence of efficacy is lacking and there are risks. Individual care decisions belong with qualified clinicians and patients. No health record or person’s crisis needs to be exposed to have this conversation.</p>
      <section className="editorial-card editorial-card-spaced" aria-labelledby="play">
        <h2 id="play">Here is what we have built instead of another feed</h2>
        <p><strong>Break the Grid</strong>, formerly Inpatient Corridors, is an independent systems prototype. Two players can share one device and work together to build support, reduce pressure and leave safely. Consent is explicit; there is no timer, required purchase or health profile. Yellow Door is a separate browser story about participation and choice. The playable board does not require protected music, an artist relationship or access to someone’s private life.</p>
        <p>The original <a href={project+"PROJECT-BRIEF.html"}>project brief</a> and <a href={project+"STATUS-AND-PROVENANCE.html"}>status and provenance</a> identify the boundary. Source tests establish software behavior, not therapeutic effects or a completed veterans pilot. The next step is consent-led facilitator and accessibility review, one bounded playtest observation and one proposed revision. No clinical claims, benefits eligibility decisions, contracts or artist participation are inferred.</p>
        <div className="editorial-actions">
          <a className="button primary" href={project+"corridors/"}>PLAY COOPERATIVE CORRIDORS ↗</a>
          <a className="button secondary" href={project+"interactive/yellow-door/docs/"}>EXPLORE THE YELLOW DOOR ↗</a>
          <a className="button secondary" href={project+"review/"}>GIVE ONE OPTIONAL OBSERVATION ↗</a>
        </div>
        <p>For the <Link href="/#15-for-5">15 for 5</Link> invitation, spend five minutes on one experience, or share a useful resource from a verified source. No obligation, no medical disclosure, no artist endorsement.</p>
      </section>
      <p><strong>Need support now?</strong> The <a href="https://www.veteranscrisisline.net/about/how-it-works/">Veterans Crisis Line</a> is free, confidential and available around the clock: call 988 then press 1, text 838255 or <a href="https://www.veteranscrisisline.net/chat/">chat online</a>. You do not need to be enrolled in VA health care. For immediate danger contact emergency services. Our entertainment prototype is not diagnosis, treatment, emergency response or crisis care.</p>
      <p className="editorial-note">Loptr Lab’s independent civic editorial. Human-directed, AI-assisted source research and drafting. Public sources only; no private military, family or medical records, no sponsored or commissioned association. Source review: December 29, 2026.</p>
      <RelatedFieldNotes current="liberty-and-justice-for-all" />
    </article>
    <SiteDirectoryFooter tagline="INDEPENDENT · FAN-LED · ACCESSIBLE · FIELD NOTES" />
  </main>;
}
