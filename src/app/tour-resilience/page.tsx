import { SITE_ORIGIN, definePageMetadata } from "@/lib/site-metadata";
import Link from "next/link";
import Breadcrumbs from "../components/Breadcrumbs";
import SiteDirectoryFooter from "../components/SiteDirectoryFooter";
import RoutingReview from "./RoutingReview";
import type { Metadata } from "next";

export const metadata: Metadata = definePageMetadata({
  title: "Tour Resilience & Local Creators | PLAY IT FORWARD",
  description: "A framework for tour contingencies, fan travel and local creators: verified updates, alternatives, creator sustainability and rights-cleared stories.",
  alternates: { canonical: SITE_ORIGIN + "/tour-resilience/" },
});

const routePressure = [
  { endDate: "2026-11-24", dates: "NOV 23 → 24", route: "Glasgow → Manchester", flag: "CONSECUTIVE SHOW DAYS", note: "No show-day travel buffer. Confirm the overnight, transport mode, load-in, soundcheck and crew call." },
  { endDate: "2026-11-30", dates: "NOV 29 → 30", route: "Paris → Brussels", flag: "CONSECUTIVE SHOW DAYS", note: "Cross-border move with no calendar day between shows. Confirm transport and border/document requirements for the full party and equipment." },
  { endDate: "2026-12-05", dates: "DEC 4 → 5", route: "Prague → Vienna", flag: "CONSECUTIVE SHOW DAYS", note: "Validate the actual travel plan, venue access and production schedule before treating the route as feasible." },
  { endDate: "2026-12-09", dates: "DEC 7 → 9", route: "Berlin → Hamburg → Utrecht", flag: "THREE CONSECUTIVE SHOW DAYS", note: "Repeated travel and performance load. Consider local crews, content hand-offs, protected rest and contingency coverage." },
  { endDate: "2026-12-07", dates: "DEC 5 → 7", route: "Vienna → Berlin", flag: "ONE CALENDAR DAY BETWEEN", note: "A nominal buffer is not automatically recovery time. Verify travel, sleep, work calls and equipment movement." },
];

const steps = [
  ["1 · VERIFY", "Confirm disruption with the carrier, railway, official venue, promoter or tour manager. Capture timestamp, source and what is confirmed versus uncertain."],
  ["2 · PROTECT PEOPLE", "Check immediate safety, accessibility, medication, food, rest, lodging and document requirements. Do not expose private itinerary or live location publicly."],
  ["3 · CHECK THE DEADLINE", "Identify the critical arrival time: crew call, soundcheck, doors, support, show, equipment hand-off or next departure. Assign one decision owner."],
  ["4 · COMPARE ALTERNATIVES", "Evaluate rebooking, rail, coach, ground transport, alternate airport, split-party travel or a local production substitute. Compare total cost, arrival reliability, safety and fatigue—not just speed."],
  ["5 · ACT + ESCALATE", "Use the authorized booking/production contact. Record decision, costs, confirmation numbers and who has been notified. Do not promise a workaround until confirmed."],
  ["6 · COMMUNICATE", "Publish only verified changes through official channels. Give fans clear choices: updated timing, ticket guidance, local alternatives or remote participation. Never speculate."],
];

export default function TourResiliencePage() {
  return <main className="experience-page">
    <header className="experience-nav page-pathways"><nav aria-label="Page pathways"><Link href="/adventure/">Fan adventure</Link><Link href="/route/">Tour map</Link><Link href="/tour-side-quests/">Side quests</Link><Link href="/every-day/#makers">Production</Link><Link href="/">Home</Link></nav></header>
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Tour Map", href: "/route/" }, { label: "Plan B Tour", href: "/tour-resilience/" }]} />
    <section className="experience-hero">
      <p className="eyebrow">PLAY IT FORWARD · TOUR OPERATIONS + FAN EXPERIENCE</p>
      <h1>THE TOUR.<br/><em>PLAN B.</em></h1>
      <p className="experience-lede">Tour schedules are human systems—not just pins on a map. Resilience means helping the crew, artist, fans and local creators adapt when travel, production, health or timing changes.</p>
      <p className="disclaimer">This is a planning framework, not a live travel-monitoring service or a statement that any listed routing is impossible. Dates are based on the current public tour schedule; routing feasibility must be verified by authorized tour staff.</p>
      <div className="hero-actions"><Link className="button primary" href="/route/">VIEW TOUR MAP ↗</Link><Link className="button secondary" href="/tour-side-quests/">CITY SIDE QUESTS ↗</Link><Link className="button secondary" href="/adventure/#make-an-adventure">BUILD YOUR ADVENTURE ↗</Link><a className="button secondary" href="#virginia-residency">VIRGINIA RESIDENCY PITCH ↗</a></div>
    </section>

    <section className="route-stops" id="minneapolis-pilot" aria-labelledby="minneapolis-title">
      <p className="eyebrow">REAL-WORLD SCENARIO · PROPOSED FOR REVIEW</p><h2 id="minneapolis-title">MINNEAPOLIS: ONE PERFORMANCE, MORE COMMUNITIES.</h2>
      <p>Plan B can support a local, artist-independent event with original music, cinematic storytelling and the free adventure. An authorized Wembley satellite screening is an optional extension, not a confirmed broadcast or an event announcement. No Ren participation, venue booking or licensing agreement is assumed.</p>
      <div className="route-cards route-cards-balanced">
        <article className="route-card"><h3>Independent baseline</h3><p>Local creators, accessible admission and original rights-cleared content. The online adventure remains free. Validate venue, compensation, insurance and budget before launch.</p></article>
        <article className="route-card"><h3>Licensed screening only</h3><p>Obtain public exhibition, US territorial, audiovisual, music and promotional permissions in writing. A household stream or ordinary venue music license is not sufficient. Honor blackout and exclusivity conditions; negotiate an authorized exception or delayed screening.</p></article>
        <article className="route-card"><h3>Admission and failure recovery</h3><p>Confirm venue ticketing terms, accessibility, capacity, all-in pricing, refunds, feed redundancy and consent. Atmosphere Tickets is a proposed candidate subject to readiness and contractual approval. No screening admission sales before clearance.</p></article>
        <article className="route-card"><h3>Keep the exit free</h3><p>If permission is denied or the screening is unavailable, the separately viable local program and free story remain. For a paid screening disruption, honor the disclosed refund or authorized replay terms; no forced substitution.</p></article>
      </div>
      <div className="hero-actions"><Link className="button primary" href="/field-notes/when-the-audience-becomes-the-infrastructure/">READ FIELD NOTES 022 ↗</Link><Link className="button secondary" href="/adventure/the-exit-is-still-free/">PLAY THE FREE ADVENTURE ↗</Link></div>
    </section>

    <section className="route-stops" id="optional-spatial-experience" aria-labelledby="optional-spatial-title">
      <p className="eyebrow">REMOTE PARTICIPATION · COMPARATIVE RESEARCH · NOT AN EVENT ANNOUNCEMENT</p>
      <h2 id="optional-spatial-title">A WORLD WITH MORE THAN ONE ENTRANCE.</h2>
      <p>MSquared describes a BBC classical concert with simultaneous physical and virtual participation in its <a href="https://msquared.io/blog/msquared-is-ready-for-business-heres-what-we-re-building-in-2025">platform retrospective</a>. This is a precedent to study, not proof of provider fit, accessibility, cost or a confirmed integration. An optional browser-based spatial experience could complement the existing independent Minneapolis program and free adventure without making a 3D environment, VR headset, wallet or account compulsory.</p>
      <p>Preserve an equivalent accessible, low-bandwidth route; captions, keyboard and screen-reader access, optional motion and audio, private participation, moderation, clear exit and failure recovery. AT Protocol may support independent discovery and optional portable identity, not live simulation or ticket authority. Retain the existing rights, artist approval, funding and venue gates; use original or cleared placeholders only. No artist participation or new broadcast license is implied.</p>
      <p>Technical research: <a href="https://github.com/ibloud/pixie-device-stewardship/pull/90">Atmosphere infrastructure and spatial-world review</a>. Continue with the existing local-first proof and free adventure; no purchase or platform dependency is approved.</p>
    </section>

    <section className="route-stops" id="virginia-residency" aria-labelledby="virginia-residency-title">
      <p className="eyebrow">REAL-WORLD SCENARIO · PRODUCER PITCH · PROPOSED FOR REVIEW</p>
      <h2 id="virginia-residency-title">THE BARD&apos;S VOYAGE: VIRGINIA BEACH + NORFOLK.</h2>
      <p className="route-note">What if an independent artist could tell their story, record music and reach audiences from one production base instead of traveling from city to city? This Hampton Roads residency proposal uses a shore-based studio and theater with a short maritime shoot or performance. Ren is an illustrative artist fit, not an attached performer, client or endorsement. No venue, sponsor, date or artist participation is confirmed.</p>
      <p><strong>Producer proposition:</strong> finance a small, rights-cleared proof of concept first; expand to an artist-led residency only after a producer, artist and venue agree on scope, creative control and funding. The ship is a cinematic location, not accommodation, a medical facility or a substitute for immigration authorization.</p>
      <div className="route-cards route-cards-balanced">
        <article className="route-card"><h3>1 · Use what we already have</h3><p>Play It Forward supplies the public pitch, free interactive story, creator briefs, field notes and audience pathways. Use the existing narrative and original or cleared assets for a short sizzle reel, a one-page treatment, a sample scene and a working adventure link. Do not use Ren&apos;s music, likeness or story in a new production without permission. Existing AI-assisted story and music workflows can help prototype; disclose their use and clear all underlying rights.</p><p><Link className="text-link" href="/adventure/the-exit-is-still-free/">FREE STORY PROTOTYPE ↗</Link> · <Link className="text-link" href="/every-day/#makers">PRODUCTION RESOURCES ↗</Link></p></article>
        <article className="route-card"><h3>2 · Build a local proof of concept</h3><p>Commission a Hampton Roads producer, sound engineer and camera crew with a local consenting performer. Record a short original narrative and acoustic session on shore; capture a permitted waterfront sequence. Deliver a 3–5 minute proof of concept, captioned trailer, costed schedule, rights log and accessibility report. Test the audience experience without Ren, Wembley footage or a ship booking.</p></article>
        <article className="route-card"><h3>3 · Assemble the residency</h3><p>Seek a private shore-based accommodation and studio quote, protected rest days, short optional recording sessions, accessible transport and an agreed cancellation plan. Approach <a href="https://thez.org/rentals/">Zeiders American Dream Theater</a> for a rehearsal, filmed storytelling or controlled audience session; obtain separate studio and crew quotes. Keep lodging and private schedules confidential.</p></article>
        <article className="route-card"><h3>4 · Take the story to the water</h3><p><a href="https://www.americanrover.com/private-events/">American Rover</a> advertises seasonal private charters for up to 120 guests and permits outside entertainment subject to restrictions. Its published daytime rate starts at $1,000 per hour with a two-hour minimum; this is a charter-only benchmark, not a production quote. <a href="https://nauticus.org/book-an-event/nauticus-collection/">Nauticus</a> offers the Schooner Virginia and docked Battleship Wisconsin as alternative event locations. Confirm commercial filming, sound, power, loading, accessibility, safe capacity, insurance and weather alternatives before booking. If underway filming is impractical, shoot dockside or on land.</p></article>
        <article className="route-card"><h3>5 · Reach more than one audience</h3><p>Record a clean multitrack and backup video locally. Test an authorized private or public stream only after music, performer, venue, recording, territorial and platform rights are cleared. Minneapolis is an optional licensed satellite audience, not a prerequisite. Use independent admission only when venue contracts permit it; evaluate Atmosphere Tickets rather than promising an untested ticketing system. Provide captions, accessible entry, clear refunds and a licensed replay or local fallback if the feed fails.</p><p><a className="text-link" href="#minneapolis-pilot">MINNEAPOLIS AUDIENCE PILOT ↗</a></p></article>
        <article className="route-card"><h3>6 · Preserve artist control</h3><p>The artist chooses the narrative, recording schedule, performance terms, approval process and release decision. Negotiate ownership of masters, footage, publishing and limited licenses; define consent, compensation, expenses, credits, editorial review and cancellation in writing. A qualified US immigration professional must confirm work authorization for every proposed activity before travel or booking. A private charter, unpaid session or livestream is not automatically exempt.</p></article>
      </div>
      <div className="discovery-prompt discovery-prompt-wide"><span>PRODUCER ASK · NOT A FUNDRAISING OR BOOKING ANNOUNCEMENT</span><strong>Fund the smallest demonstrable version, not an unconfirmed headline act.</strong><p>First secure a local production lead and itemized quotes for crew, studio, equipment, postproduction, rights, insurance, permits, accessibility, transport and contingency. Then price the optional ship and theater days, accommodation and artist fee separately. The advertised $2,000 minimum daytime charter benchmark excludes all these costs. Seek production partners or in-kind contributions with written deliverables and no claim on the artist&apos;s creative control. No nonrefundable commitments or ticket sales until funding and permissions are secured.</p><p>Approach the <a href="https://www.film.virginia.org/locations/">Virginia Film Office</a> for location and local crew guidance, and review its <a href="https://www.film.virginia.org/incentives/application/">incentive application requirements</a> before production; eligibility and awards are not guaranteed. Confirm permits with <a href="https://www.norfolk.gov/3317/Film-and-Photoshoot-Permit-Requests">Norfolk</a> and <a href="https://cvb.virginiabeach.gov/resort-management/special-events-film">Virginia Beach</a> as applicable.</p></div>
      <div className="route-cards route-cards-balanced">
        <article className="route-card"><h3>Decision gate · Proof</h3><p>Producer reviews the sample, budget, production schedule, chain of title and audience test. Continue only if the independent local version is viable and funded.</p></article>
        <article className="route-card"><h3>Decision gate · Artist invitation</h3><p>Only then present a private, nonbinding offer through authorized representation with flexible terms and no obligation to tour, broadcast or disclose private information. If declined, continue with original local stories and the free adventure.</p></article>
      </div>
      <p className="route-note">Build in public: invite local producers, maritime event operators, recording engineers, accessibility reviewers and rights-cleared distribution partners to review the scoped proposal through <a href="https://github.com/Loptr-Lab/pay-it-forward/issues">the existing project issue tracker</a>. Public feedback is not a booking or a commitment to unpaid production work. Publish decisions and aggregate test results, never sensitive artist information.</p>
    </section>

    <section className="route-stops" id="audience-voice" aria-labelledby="audience-voice-title">
      <p><Link href="/field-notes/a-break-not-an-exit/">A Break, Not an Exit: quieter spaces, venue partnerships and a practical cost model ↗</Link></p>
      <p className="eyebrow">CURRENT ADVISORY · TICKETING + ACCESSIBILITY · DECEMBER 15, 2026</p>
      <h2 id="audience-voice-title">WHERE AUDIENCE ACCESS<br/>NEEDS A HUMAN CHECK.</h2>
      <p className="route-note">Ren · OVO Arena Wembley · March 27 and April 24, 2027. March 27 is sold out; the April 24 second show is now reported sold out by Dominique on December 15. A third date and a separate disability-access-only show remain unconfirmed here. <Link href="/tour-resilience/london/#wembley-ticket-access">Current ticketing and accessibility guide, status attribution and official links.</Link> Fans have reported waiting-room and purchase failures across AXS and Ticketmaster, alongside concerns about resale listings. The cause, scale and inventory allocation have not been independently established. A sellout alone does not establish a fair or unfair purchasing process.</p>
      <div className="route-cards route-cards-balanced">
        <article className="route-card"><h3>Ticketing · both shows reported sold out</h3><p>Follow the artist and <a href="https://www.ovoarena.co.uk/events/detail/ren">official Wembley listing</a> for show and accessibility updates. We do not recommend resellers or direct fans to resale listings.</p></article>
        <article className="route-card"><h3>Accessibility · proposal only</h3><p>The artist has reportedly discussed exploring a dedicated performance for disabled audiences. Date, capacity, eligibility, access arrangements and tickets remain unconfirmed. Do not make travel or purchase commitments on that basis.</p></article>
        <article className="route-card"><h3>Audience voice · evidence and escalation</h3><p>Save dated error messages and queue details privately. Contact the relevant provider through <a href="https://axssupportuk.axs.com/hc/en-gb/requests/new">AXS support</a> or <a href="https://help.ticketmaster.co.uk/">Ticketmaster support</a>; share accessibility barriers with <a href="https://attitudeiseverything.org.uk/audiences/share-your-feedback-with-us/">Attitude is Everything</a> and systemic market concerns with the <a href="https://www.gov.uk/guidance/tell-the-cma-about-a-competition-or-market-problem">CMA</a>. No personal case records in public issues.</p></article>
        <article className="route-card"><h3>Artist welfare · protect creative time</h3><p>Direct service complaints to providers, not the performer. Leave any further show planning to authorized teams. Independent participation and the free adventure remain available without an artist commitment or a concert ticket.</p></article>
      </div>
      <div className="hero-actions"><Link className="button primary" href="/field-notes/who-speaks-for-the-audience/">READ FIELD NOTES 023 ↗</Link><Link className="button secondary" href="/field-notes/who-pays-when-the-software-fails/">TICKETING ACCOUNTABILITY ↗</Link><Link className="button secondary" href="/adventure/the-exit-is-still-free/">PLAY THE FREE ADVENTURE ↗</Link></div>
      <p className="route-note">Independent advisory, not an official ticket announcement or live inventory feed. Check official channels for changes. No further artist involvement is assumed.</p>
    </section>

    <section className="route-stops" id="device-participation" aria-labelledby="device-participation-title">
      <p className="eyebrow">DEVICE STEWARDSHIP · DEMAND-LED VENUES · PROPOSED FOR REVIEW</p>
      <h2 id="device-participation-title">RIGHT TO REPAIR. RIGHT TO PARTICIPATE.</h2>
      <p>Safe reuse and maintained browsers could reduce barriers for fans. <a href="https://axssupportuk.axs.com/hc/en-gb/articles/14183854434460-The-website-has-identified-me-as-a-bot">AXS UK documents browser, device and network troubleshooting</a>; that is not proof of the cause of a particular sale failure. Keep the authorized provider responsible for queues, inventory, payment and admission.</p>
      <div className="route-cards route-cards-balanced">
        <article className="route-card"><h3>Discovery without a new device</h3><p>Use the existing accessible adventure and supported browser first. <a href="https://holdings.loptrlab.com/hardware-research.html#device-participation">Holdings hardware research</a> owns compatibility and reuse evidence. No custom OS or hardware purchase is required for the proposed discovery test.</p></article>
        <article className="route-card"><h3>Demand before production costs</h3><p><a href="https://help.artists.bandsintown.com/en/articles/7048839-how-request-a-show-works">Bandsintown Request A Show</a> already captures city interest; a proposed conditional reservation layer could measure price-qualified demand and compare venue size, accessibility and break-even costs before commitment. NOT A TOY remains an illustrative proposed pilot, with no artist participation or sales confirmed.</p></article>
        <article className="route-card"><h3>Group reservations and flexible seating</h3><p>With provider approval, allocate limited artist-approved community codes, protect general sale and accessible inventory, and let customers opt into flexible seating. Essential accommodations are confirmed at purchase. Optimize eligible seats one month before the event; protect fixed bookings and offer human corrections.</p></article>
        <article className="route-card"><h3>Measure outcomes, not promises</h3><p>Compare completion, queue and support errors, accessible seating fulfillment, venue utilization, refunds, attendance and net revenue using synthetic inventory first. Keep personal preferences and credentials private; do not stress-test a live sale. No measured savings or provider integration is claimed.</p></article>
      </div>
      <div className="hero-actions"><a className="button primary" href="https://atmosphere.loptrlab.com/field-notes/from-right-to-repair-to-right-to-participate/">READ THE FIELD NOTE ↗</a><Link className="button secondary" href="/adventure/">EXPLORE THE ADVENTURE ↗</Link></div>
    </section>

    <section className="route-stops" id="artist-health-access" aria-labelledby="artist-health-access-title">
      <p className="eyebrow">PATIENT ADVOCACY · ACCESSIBLE LIVE MUSIC · PROPOSAL</p>
      <h2 id="artist-health-access-title">ACCESS FOR THE AUDIENCE. RECOVERY TIME FOR THE ARTIST.</h2>
      <p className="route-note">In a reader-supplied timestamped summary of Ren&apos;s <a href="https://youtu.be/ja5ogUGVuV4">PolyBio Convergence Summit talk on Lyme disease</a>, received December 13, 2026, he describes prolonged illness, diagnostic delays, returning to music and the need for better research and communication. At <a href="https://www.youtube.com/watch?v=ja5ogUGVuV4&amp;t=460">7:40</a> he reportedly discusses his recovery and investment in a UK chronic-illness community and hyperbaric oxygen venture; at <a href="https://www.youtube.com/watch?v=ja5ogUGVuV4&amp;t=1243">20:43</a> he emphasizes authenticity and acknowledging gaps in knowledge. The underlying transcript has not been independently reviewed; this is his reported experience, not medical advice or evidence of treatment efficacy.</p>
      <div className="route-cards route-cards-balanced">
        <article className="route-card"><h3>Third Wembley date · demand, not pressure</h3><p>Ask the promoter and venue to assess unmet demand, ticketing failures and accessible inventory. A third Wembley performance is unconfirmed and should depend on the artist&apos;s consent, crew capacity and recovery needs.</p></article>
        <article className="route-card"><h3>Separate disability-access-only show</h3><p>Support the previously discussed smaller-access performance as a distinct proposal, with disabled people involved in design. Consider crowd size, seated options, low-sensory space, companion access, rest and accessible communications. No date, venue, price or eligibility is confirmed.</p></article>
        <article className="route-card"><h3>Accessible ticketing is not optional</h3><p>Ask providers for an accessible queue and checkout, a human escalation channel, transparent allocations and clear refund terms. In the UK, the <a href="https://www.legislation.gov.uk/ukpga/2010/15/section/20">Equality Act 2010 reasonable-adjustment duty</a> is the relevant framework, not the US ADA. Existing shows also need accessible provision; a dedicated event does not replace that responsibility.</p></article>
        <article className="route-card"><h3>Health-first delivery</h3><p>Offer protected rest, flexible scheduling, local crew support and optional rights-cleared remote participation. Artist and authorized staff decide workload and cancellation thresholds privately. No public disclosure of medical details or assumption that another performance is feasible.</p></article>
      </div>
      <p>Invite <a href="https://attitudeiseverything.org.uk/audiences/share-your-feedback-with-us/">Attitude is Everything</a>, disabled music fans, venue access staff and ticketing providers to review the proposal. Share access barriers without publishing diagnoses or order details. Use the existing <a href="https://github.com/Loptr-Lab/pay-it-forward/issues">public issue tracker</a> for sanitized design feedback, not personal complaints.</p>
      <div className="hero-actions"><Link className="button primary" href="/tour-resilience/london/#accessible-show">ACCESSIBLE SHOW OUTLOOK ↗</Link><Link className="button secondary" href="/field-notes/reaction-economy/#patient-advocacy">REACTIONS AS ADVOCACY ↗</Link><Link className="button secondary" href="/field-notes/from-ghostwriter-to-shared-stage/#atmosphere-concert">VIRTUAL CONCERT PROPOSAL ↗</Link></div><p><Link href="/field-notes/access-across-borders/">Access Across Borders: international concert travel, using Ninth Key and Croatia as a worked example ↗</Link></p>
    </section>

    <section className="route-stops">
      <p className="eyebrow">ROUTING REVIEW · ADVISORY FLAGS</p><h2>WHERE THE SCHEDULE<br/>NEEDS A HUMAN CHECK.</h2>
      <p className="route-note">Calendar spacing alone cannot establish feasibility. These flags cover scheduled travel transitions only—not a prediction of missed flights or a claim that the tour is overbooked. If no remaining routing flags appear, the current ticketing and accessibility advisory above still applies.</p>
      <RoutingReview items={routePressure} />
    </section>

    <section className="route-stops">
      <p className="eyebrow">DISRUPTION PLAYBOOK</p><h2>IF THE CONNECTION<br/>DOESN&apos;T HAPPEN.</h2>
      <div className="route-cards">{steps.map(([title, body]) => <article className="route-card" key={title}><p className="eyebrow">{title}</p><p>{body}</p></article>)}</div>
      <p className="route-note"><strong>Pre-tour setup:</strong> assign a decision owner and backup; document traveler/equipment dependencies; identify authorized booking contacts; define arrival deadlines and escalation thresholds; keep emergency, medical and accessibility information private and access-limited.</p>
    </section>

    <section className="route-stops">
      <p className="eyebrow">FAN + CREATOR CONTINGENCY</p><h2>THE SHOW MAY CHANGE.<br/>THE CITY IS STILL HERE.</h2>
      <div className="route-cards route-cards-balanced">
        <article className="route-card"><h3>Official update</h3><p>One source of truth with timestamp, verified status, ticket/venue instructions and next update time. No rumor amplification.</p></article>
        <article className="route-card"><h3>Local adventure</h3><p>Optional nearby art, record shops, comics, food, quiet spaces or accessible city discovery. No purchase, check-in or pressure to chase the next date.</p></article>
        <article className="route-card"><h3>Remote participation</h3><p>Listen, follow the story, share a rights-cleared local recommendation, or participate asynchronously. A missed show must not make fans feel they failed.</p></article>
        <article className="route-card"><h3>Ticket-holder clarity</h3><p>Link to official ticket and venue guidance. PIF does not invent refund, transfer, rescheduling or entry policies.</p></article>
      </div>
    </section>

    <section className="route-stops">
      <p className="eyebrow">DISCOVERY STRATEGY · NOT A TOY / FILTHY YUCK!</p><h2>DON&apos;T COPY THE<br/>REN PLAYBOOK.</h2>
      <p className="route-note">Reaction-led discovery is not a universal artist-growth formula. The approach developed around REN benefits from an existing YouTube reactor community and a substantial body of reaction, analysis and discussion that can introduce new viewers through trusted creator channels. NOT A TOY currently presents a different discovery landscape: the supplied research indicates that viewership is concentrated in official releases, visualizers, mashups and fan edits, with comparatively few prominent independent reaction/review videos dedicated to the collective. Verify this baseline before outreach; channel counts and view totals change.</p>
      <div className="route-cards route-cards-balanced">
        <article className="route-card"><h3>REN · Existing reactor ecosystem</h3><p>Reactors are an established audience pathway. Discovery work can identify relevant channels, deepen relationships with creators who already cover the music, and make participation easy without treating every reactor as a cold lead.</p></article>
        <article className="route-card"><h3>NOT A TOY · Build the pathway</h3><p>Do not assume there is a ready-made reactor community waiting. Start from the music and story hooks, identify adjacent creators who cover alternative music, industrial, metal, genre-crossing videos, visual art and music discovery, then test small and measure response.</p></article>
        <article className="route-card"><h3>Official videos are the current anchor</h3><p>Use official releases such as DOOMSDAY HOLIDAY, FILTHY YUCK! tracks and visualizers as the canonical listening/watch destinations. Treat mashups and fan edits as signals of audience crossover—not assets to repost without permission.</p></article>
        <article className="route-card"><h3>Earn the first reactions</h3><p>Offer a concise, honest creator brief: what the collective is, why this release is distinctive, relevant official links, context they may want, and no script or demand for a positive reaction. Prioritize fit and genuine editorial interest over subscriber count.</p></article>
      </div>
      <div className="discovery-prompt discovery-prompt-wide"><span>NOT A TOY · REACTOR OUTREACH EXPERIMENT</span><strong>Seed discovery without pretending the community already exists.</strong><p>1. Map a small set of creators who already cover adjacent sounds or visual culture. 2. Review their recent uploads and audience fit manually. 3. Send personalized, low-pressure outreach with one relevant official track and a clear story angle. 4. Track replies, coverage, qualified views, audience comments and downstream visits. 5. Stop or refine based on evidence; do not mass-blast or pay for manufactured reactions.</p><p><strong>Content angles:</strong> genre and sound design; the FILTHY YUCK! visual world; DOOMSDAY HOLIDAY as a gateway; lyric/theme analysis; cross-genre comparisons; and the collective&apos;s independent identity. Creators retain editorial control. Any paid or sponsored placement must be disclosed.</p></div>
      <p className="route-note">PIF&apos;s role is discovery infrastructure and context—not a reaction farm. The tour/local creator program adds city-based storytelling and rights-cleared media while reactor outreach is tested as one channel among several. Do not rely on reactors as the sole strategy or assume the REN model transfers unchanged.</p>
      <p><a className="text-link" href="https://notatoy.komi.io/" target="_blank" rel="noreferrer">NOT A TOY · OFFICIAL LINK ↗</a></p>

      <p className="eyebrow">COLLABORATION · BUILD IN PUBLIC</p><h2>SHARE THE PROCESS.<br/>INVITE PEOPLE IN.</h2>
      <p className="route-note">Make the work visible in useful, bounded stages: what we are testing, what changed, what we learned, what needs local knowledge and how someone can contribute. Build in public should invite collaboration—not expose private travel details, personal information, unfinished rights-sensitive material or operational vulnerabilities.</p>
      <div className="route-cards route-cards-balanced">
        <article className="route-card"><h3>Public progress notes</h3><p>Publish concise checkpoints: the problem, hypothesis, experiment, outcome, next step and credit. Share sanitized route lessons after decisions—not live itineraries, booking references, lodging or crew movements.</p></article>
        <article className="route-card"><h3>Open calls with clear scope</h3><p>Invite city recommendations, accessibility corrections, creator leads, story angles and feedback. State what is needed, deadline, compensation (if commissioned), attribution and how submissions will be used.</p></article>
        <article className="route-card"><h3>Co-create, don&apos;t extract</h3><p>Offer contributors a choice: suggest, review, co-author, create or simply follow along. Credit contributions, close the loop with what changed, and do not treat public feedback as free labor for commercial deliverables.</p></article>
        <article className="route-card"><h3>Small experiments, public learnings</h3><p>Report aggregate results and what did not work. Keep creator outreach private unless they opt in to public recognition. Do not publish sensitive personal, medical, financial or travel information.</p></article>
      </div>
      <div className="discovery-prompt discovery-prompt-wide"><span>BUILD-IN-PUBLIC CHECKPOINT</span><strong>What are we trying? What did we learn? What is open for collaboration?</strong><p>Each update should include a dated status, evidence or source, decision, next action, and a specific invitation. Link to the relevant project page or issue so the public record is useful—not a stream of vague announcements.</p></div>

      <p className="eyebrow">PROPOSED FAN INTERFACE · BUILD YOUR ADVENTURE</p><h2>IF THE TOUR PLAN<br/>GETS STUCK, FIND<br/>YOUR OWN STORY.</h2>
      <p className="route-note">If a show, connection or travel plan changes, use the existing Build Your Adventure tool to turn your city, time, budget, interests and practical needs into an alternative plan. It is a lightweight, self-paced prompt builder—not a travel booking engine or emergency dispatch tool—and works even if you are not attending the show.</p><div className="hero-actions"><Link className="button primary" href="/adventure/#make-an-adventure">BUILD AN ALTERNATIVE PLAN ↗</Link><Link className="button secondary" href="/route/">CHOOSE A TOUR CITY ↗</Link></div>
      <div className="route-cards route-cards-balanced">
        <article className="route-card"><h3>Start with your situation</h3><p>City or neighborhood, available time, budget (including free), interests, accessibility needs, energy level and whether the show is happening, delayed or uncertain. Avoid collecting precise location or sensitive details unless truly necessary.</p></article>
        <article className="route-card"><h3>Choose an adventure</h3><p>Offer self-guided paths such as music history, street art, games/comics, local food, quiet/low-sensory spaces, free community events or a short walk. Make options conditional on verified hours and availability.</p></article>
        <article className="route-card"><h3>Get a flexible plan</h3><p>Return a few options with estimated cost, duration, accessibility notes, source links, a fallback and an easy way to shorten or skip. Never promise open hours, safety, transit or availability without current verification.</p></article>
        <article className="route-card"><h3>Share or keep it private</h3><p>Let people save, adapt or optionally share their route/story. Sharing is opt-in; no forced check-ins, public live location, purchase requirement or gamified pressure to chase venues.</p></article>
      </div>
      <div className="discovery-prompt discovery-prompt-wide"><span>MVP · NOT A LIVE TRAVEL ASSISTANT</span><strong>Prototype a simple form + curated city guide first.</strong><p>Phase 1: test one or two tour cities with a static, source-linked guide and a short preference form. Phase 2: evaluate whether a rules-based adventure generator improves usefulness. Phase 3: only consider AI or live data after user testing, accessibility review, privacy safeguards and a clear maintenance owner. For urgent disruption, direct users to official venue, ticket, carrier and local services.</p></div>

      <p className="eyebrow">LOCAL CREATOR NETWORK</p><h2>LOCAL KNOWLEDGE.<br/>NOT ONE CREATOR<br/>CHASING EVERY DATE.</h2>
      <p className="route-note">Recruit and compensate creators in each tour city for independent, reusable city storytelling. This reduces repeated long-distance travel and gives the project a local voice—even when the tour schedule changes.</p>
      <div className="route-cards route-cards-balanced">
        <article className="route-card"><h3>City story</h3><p>Local music history, art, comics, games, neighborhood context, food, independent venues and creative communities—reported by people who live there.</p></article>
        <article className="route-card"><h3>Before / after the show</h3><p>Short optional guides with transit, accessibility notes, quiet breaks and low-cost or free discoveries. Update when conditions change.</p></article>
        <article className="route-card"><h3>Creator assignments</h3><p>Define deliverable, scope, deadline, compensation, usage, attribution and revisions before work starts. No speculative unpaid labor.</p></article>
        <article className="route-card"><h3>Creator wellbeing</h3><p>Flexible deadlines, async hand-offs, workload limits, clear cancellation fees and no obligation to attend a concert or film a performance.</p></article>
      </div>
      <div className="discovery-prompt discovery-prompt-wide"><span>LOCAL CREATOR BRIEF</span><strong>Make one useful, distinct city story. It should remain valuable even if the show is delayed, moved, cancelled or the audience never attends.</strong><p>Suggested deliverables: a short original video or photo essay, a concise city guide, source links, accessibility/cost notes, creator credit, and optional follow-up. Scope and compensation are agreed in advance.</p></div>
    </section>

    <section className="route-stops route-stops-compact">
      <p className="eyebrow">RIGHTS + TRUST</p><h2>LICENSED.<br/>ATTRIBUTED.<br/>CLEAR.</h2>
      <div className="route-cards">
        <article className="route-card"><h3>Original local work</h3><p>Creator retains ownership. PIF receives only a written, defined license for agreed platforms, term, editing, attribution and compensation.</p></article>
        <article className="route-card"><h3>Official tour footage</h3><p>Use only after permissions are confirmed for artist, venue, production, music, performers and any other applicable rights.</p></article>
        <article className="route-card"><h3>Fan submissions</h3><p>Opt-in consent, clear license scope, removal process and appropriate permission for identifiable people. No automatic rights from tagging or uploading.</p></article>
        <article className="route-card"><h3>Concert audio / video</h3><p>Filming a performance does not automatically authorize publishing copyrighted songs, performance footage or venue material. Rights review before posting.</p></article>
      </div>
      <p className="route-note">Rights status should be tracked as pending, approved, licensed, expired or withdrawn. Never publish an asset whose required permissions are unresolved.</p>
    </section>

    <p><Link className="text-link" href="/route/#past-shows">EXPLORE ARCHIVED CITY GUIDES ↗</Link></p>

    <section className="route-bottom">
      <p className="eyebrow">PIF PRINCIPLE</p><h2>DON&apos;T MAKE PEOPLE<br/><em>CHASE THE TOUR.</em></h2>
      <p>Build an experience that travels through local knowledge, licensed stories and self-paced discovery. Fans can participate without spending, creators can work without burnout, and the tour can change without making the whole project collapse.</p>
      <div className="hero-actions"><Link className="button primary" href="/route/">RETURN TO TOUR MAP ↗</Link><Link className="button secondary" href="/every-day/#makers">CREATOR SUSTAINABILITY ↗</Link></div>
    </section>
    <SiteDirectoryFooter tagline="FAN-LED · ACCESSIBLE · SELF-PACED" />
  </main>;
}
