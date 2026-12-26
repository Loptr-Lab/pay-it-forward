import Link from "next/link";
import type { Metadata } from "next";
import { SITE_ORIGIN, definePageMetadata } from "@/lib/site-metadata";
import Breadcrumbs from "../../components/Breadcrumbs";
import RelatedFieldNotes from "../../components/RelatedFieldNotes";
import SiteDirectoryFooter from "../../components/SiteDirectoryFooter";

const title = "Access Across Borders: Croatia to Ninth Key";
const path = "/field-notes/access-across-borders/";
const description = "A practical international concert-travel example for disabled music fans: Croatia to Ninth Key in Brooklyn, with official passenger rights, venue access, budget and safe-return resources.";
export const metadata: Metadata = definePageMetadata({
  title: title + " | PLAY IT FORWARD", description,
  alternates: { canonical: SITE_ORIGIN + path },
  openGraph: { title, description, url: SITE_ORIGIN + path, type: "article", publishedTime: "2026-12-26" },
});

export default function Page() {
  return <main className="field-notes">
    <article className="editorial-article editorial-article-spaced">
      <Breadcrumbs items={[{label:"Home",href:"/"},{label:"Field Notes",href:"/field-notes/"},{label:title,href:path}]} />
      <p className="eyebrow">PLAY IT FORWARD · FIELD NOTES 039 · ACCESSIBILITY · <time dateTime="2026-12-26">DECEMBER 26, 2026</time></p>
      <h1 className="editorial-title-wide">ACCESS ACROSS<br/><em>BORDERS.</em></h1>
      <p className="editorial-lede-fluid">Buying a ticket is only one small part of attending a concert. For a disabled listener travelling from Croatia to see Ninth Key, the entire journey has to work: the reservation, airport, connections, hotel, venue and safe return.</p>
      <p>Accessibility should connect services that already exist, not make the listener buy another system or disclose a diagnosis to enjoy music. This is an independent planning example for any fan, not a booking service, a report of a specific individual’s health, or an artist partnership.</p>
      <div className="hero-actions"><Link className="button primary" href="/adventure/?template=international-concert&amp;artist=Ninth%20Key&amp;location=Zagreb%2C%20Croatia%20to%20Brooklyn%2C%20NY#make-an-adventure">BUILD YOUR TRAVEL PLAN</Link><a className="button secondary" href="https://www.ninthkey.fm/pages/tour">OFFICIAL NINTH KEY TOUR</a></div>

      <section className="editorial-card editorial-card-spaced" aria-labelledby="example-title" id="ninth-key">
        <p className="eyebrow">WORKED EXAMPLE · SOURCE CHECKED DECEMBER 26, 2026</p>
        <h2 id="example-title">A possible destination: Brooklyn, May 21, 2027</h2>
        <p>Ninth Key’s <a href="https://www.ninthkey.fm/pages/tour">official tour page</a> currently lists North American dates, including their own tour and the Rise of the Roach Tour. No Croatian or other European show was listed in that source at the time of review. <a href="https://www.barclayscenter.com/events/detail/papa-roach-2027">Barclays Center confirms Papa Roach with Ice Nine Kills and Ninth Key, Friday, May 21 at 7 p.m. local time</a>. An artist’s tour listing does not establish accessible ticket availability or a flight itinerary.</p>
        <p>Brooklyn is the first worked example, not necessarily the least expensive or best destination for every listener. Choose a different official date or wait for a closer show if the costs, travel time or access arrangements do not work.</p>
        <p><a href="https://www.barclayscenter.com/arena-info/disabled-a-to-z-guide">Barclays Center’s disability services guide</a> describes accessible seating, assistance and a sensory room. Request event-specific accommodations in writing at <a href="mailto:guestservices@barclayscenter.com">guestservices@barclayscenter.com</a> and ticket information via <a href="mailto:tickets@barclayscenter.com">tickets@barclayscenter.com</a>. Confirm actual availability and any companion seating, sightline, hearing support, quiet space, accessible restroom and re-entry policy before payment.</p>
        <p className="editorial-note">Date and venue information are a dated case study, not live inventory. Recheck the artist and venue directly before any non-refundable commitment.</p>
      </section>

      <h2 id="travel-checklist">One journey, six checkpoints</h2>
      <div className="editorial-grid editorial-grid-cards">
        <section className="editorial-card"><h3>1 · Check the show and your access</h3><p>Start with the official artist and venue pages. Ask for the seating and assistance you need, a written arrival procedure, permitted assistive devices, quieter space if requested, and refund or rescheduling terms. Keep a copy of the response. Do not assume all disability needs are the same.</p></section>
        <section className="editorial-card"><h3>2 · Departure from Croatia</h3><p><a href="https://www.zagreb-airport.hr/putnici/informacije-za-putnike/osobe-s-invaliditetom-i-poteskocama-u-kretanju-prm/169" lang="hr">Zagreb Airport: osobe s invaliditetom (hrvatski)</a> · <a href="https://www.zagreb-airport.hr/en/passengers/passenger-information-728/passengers-with-reduced-mobility-prm/84">English access guide</a>. Request airport and airline assistance when booking, ideally at least 48 hours ahead, and ask for written confirmation for each connecting flight and the return journey. Plan assistance for mobility aids, vision, hearing or communication as relevant. See <a href="https://europa.eu/youreurope/citizens/travel/transport-disability/reduced-mobility/">EU passenger rights</a> for the applicable transport and complaint procedures.</p></section>
        <section className="editorial-card"><h3>3 · Entry and travel rights</h3><p>Check the destination and transit entry rules for your citizenship rather than assuming residence in Croatia determines eligibility. Croatia is listed in the US <a href="https://travel.state.gov/content/travel/en/us-visas/tourism-visit/visa-waiver-program.html">Visa Waiver Program</a>; eligible Croatian passport holders using that program must have <a href="https://esta.cbp.dhs.gov/">official ESTA authorization</a> before travel; others may need an appropriate visa. Approval does not guarantee entry. Verify eligibility before non-refundable reservations. US <a href="https://www.transportation.gov/airconsumer/disabilitybillofrights">air passenger disability rights</a> cover US airlines and international flights to or from the US; check the airline’s aircraft and service information.</p></section>
        <section className="editorial-card"><h3>4 · A place to rest and a route home</h3><p>Choose changeable lodging with your required entrance, room, restroom and communication arrangements verified in writing; plan recovery time instead of a tight itinerary. In New York, use <a href="https://www.mta.info/accessibility">MTA accessibility planning</a> and <a href="https://www.mta.info/elevator-escalator-status">live elevator status</a> for both directions. Identify an accessible alternative ride, safe public pickup location and the cost of getting back after the show. Do not rely on an unverified lift, transfer, rideshare or paratransit reservation.</p></section>
        <section className="editorial-card"><h3>5 · Budget for the whole experience</h3><p>Separate airfare and assistance, transit, lodging plus taxes, venue ticket plus fees, meals, travel insurance, communication/roaming, equipment and contingency. Record quotes in EUR and the destination currency with date and conditions. Verify insurance for your needs and cancellation terms; do not assume standard cover. Set a maximum all-in budget before buying, and protect money for the return journey. There is no quoted fare, promised discount or confirmed itinerary here.</p></section>
        <section className="editorial-card"><h3>6 · The free exit and a Plan B</h3><p>Have an accessible alternative if assistance is unavailable, a route changes or the event is cancelled. Keep contact and booking details offline, with a trusted contact if you choose. For real emergencies use local emergency services (<a href="https://www.911.gov/calling-911/">911 in the US</a>; <a href="https://digital-strategy.ec.europa.eu/en/policies/112">112 in Croatia and the EU</a>). It is always okay to skip the concert, take a break or stay home. Listen via <a href="https://linktr.ee/therealninthkey">Ninth Key’s official music links</a> or organize a free, voluntary local listening gathering; no live broadcast is promised.</p></section>
      </div>

      <section className="editorial-card editorial-card-spaced" aria-labelledby="decision-title">
        <h2 id="decision-title">A five-minute decision test</h2>
        <p>Before you commit, record three things: what is confirmed by the provider, what needs a written answer, and what you can do if the plan changes. If any essential piece is missing, pause rather than pay. This is the principle behind our <Link href="/tour-resilience/">Tour Resilience / Plan B</Link> work: accessible travel is a chain of responsibilities, not a checkbox on a ticket.</p>
        <p><strong>Written access request:</strong> “Greetings, I am considering attending [show/date] and travelling internationally. Before I book, could you confirm [the assistance or accommodation I need], the arrival process, any cost and who to contact if the arrangements change? Please reply in writing. Thank you.” Send it directly to the responsible provider; keep personal information out of the public adventure.</p>
        <p><strong>Share only practical preferences.</strong> The <Link href="/adventure/#make-an-adventure">Adventure builder</Link> makes a prompt in your browser. You decide whether to copy it into your chosen assistant. It does not book travel, contact venues, collect health records or send an invitation. Omit diagnoses, passports, medical records, financial information and precise personal itineraries from any public feedback or copied prompt.</p>
        <Link className="button primary" href="/adventure/?template=international-concert#make-an-adventure">ADAPT THE TEMPLATE FOR ANY ARTIST</Link>
      </section>
      <p><strong>Play it forward:</strong> a useful guide gives one more listener the freedom to make their own decision, including the freedom not to travel.</p>
      <RelatedFieldNotes current="access-across-borders" />
    </article>
    <SiteDirectoryFooter tagline="INDEPENDENT · FAN-LED · ACCESSIBLE · FIELD NOTES" />
  </main>;
}
