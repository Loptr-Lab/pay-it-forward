import Link from "next/link";
import type { Metadata } from "next";
import Breadcrumbs from "../../components/Breadcrumbs";
import SiteDirectoryFooter from "../../components/SiteDirectoryFooter";

export const metadata: Metadata = {
  title: "Find Leah — The Wild Web",
  description: "A self-paced nature, folklore, bushcraft and alternative-living adventure with independent creator discovery and community stops around Wembley.",
  alternates: { canonical: "https://loptr-lab.github.io/pay-it-forward/adventure/find-leah/" },
};

const stops = [
  { title: "Union Park — pause near the arena", place: "Wembley Park, HA9", body: "An urban green space for a short observation or journaling break. Event-day noise and crowding may vary.", url: "https://wembleypark.com/live/wembley-park-neighbourhood-guide/", label: "Neighbourhood guide" },
  { title: "Fryent Country Park", place: "Fryent Way, Kingsbury", body: "A designated nature reserve with meadows, woodland and conservation groups. Observe wildlife without collecting; hills and uneven paths may be challenging.", url: "https://www.brent.gov.uk/parks-leisure-and-healthy-living/parks-and-open-spaces/park-finder/fryent-country-park", label: "Brent Council park guide" },
  { title: "Welsh Harp Open Space", place: "Brent Reservoir, northwest London", body: "Waterside wildlife and a nature reserve. Choose a public path, keep away from restricted habitats and check surface conditions.", url: "https://www.brent.gov.uk/parks-leisure-and-healthy-living/parks-and-open-spaces/park-finder/welsh-harp-open-space", label: "Brent Council park guide" },
  { title: "Northwick Park Community Garden", place: "The Fairway, Wembley", body: "An organic food forest and volunteer-led community garden. Learn about biodiversity; ask before joining activities or harvesting.", url: "https://www.northwickparkcommunitygarden.com/", label: "Community garden" },
  { title: "St Raphael’s Edible Garden", place: "Pitfield Way, Stonebridge, NW10", body: "Sufra's community growing project connects food cultivation, education and local food support. Check public sessions before visiting; respect service users' privacy.", url: "https://www.brent.gov.uk/parks-leisure-and-healthy-living/allotments/conservation-and-friends-of-groups/st-raphael-s-edible-garden", label: "Garden information" },
  { title: "St Luke’s Hospice charity shop", place: "375 High Road, Wembley", body: "Second-hand finds that support local hospice care. Browse for a journal, clothing or craft inspiration; buying is optional.", url: "https://charityretail.org.uk/shops/cs-18730", label: "Charity shop listing" },
  { title: "Oxfam Wembley", place: "405 High Road, Wembley", body: "Browse donated books, clothing and other reused goods. Stock and opening times can change.", url: "https://www.oxfam.org.uk/shops/oxfam-shop-wembley/", label: "Oxfam shop" },
  { title: "The Pantry / Grand Union Community Hub", place: "1 Quay Walk, Alperton, Wembley HA0 1DY", body: "A community café and cookery school connected to London’s Community Kitchen, tackling food insecurity through food and skills. Community-run, not verified as a workers' co-op. Confirm café hours separately.", url: "https://londonscommunitykitchen.com/about", label: "London’s Community Kitchen" },
  { title: "Horsenden Farm & Perivale Brewery", place: "Horsenden Lane North, Perivale UB6 7PQ", body: "A working community farm, nature reserve, bakery and small brewery using local hops, herbs, fruit and honey. Explore public areas only; farm shop and tap days vary seasonally. Alcohol is entirely optional; choose the bakery, tea or a nature walk instead.", url: "https://horsenden.org/whos-here/", label: "Farm enterprises" },
  { title: "The Gleaners Café Co-operative", place: "458 Hoe Street, Walthamstow E17 9AH — cross-city detour", body: "A not-for-profit workers’ co-operative serving plant-based food made with rescued ingredients, with a pay-what-you-can model. Check opening days; this is not a Wembley-area stop.", url: "https://www.thegleaners.co.uk/", label: "Workers’ co-operative café" },
];

export default function FindLeahPage() {
  return <main className="experience-page">
    <header className="experience-nav"><Link href="/" className="wordmark">PIF<span>✳</span></Link><nav aria-label="Visitor pathways"><Link href="/adventure/">Build an adventure</Link><Link href="/tour-resilience/london/#wembley-side-quest">Wembley route</Link><Link href="/adventure/atlas/">Adventure atlas</Link><Link href="/">Home</Link></nav></header>
    <Breadcrumbs items={[{label:"Home",href:"/"},{label:"Build Your Adventure",href:"/adventure/"},{label:"Find Leah",href:"/adventure/find-leah/"}]} />
    <section className="experience-hero adventure-hero">
      <p className="eyebrow">PLAY IT FORWARD · THE WILD WEB</p>
      <h1>FIND LEAH.<br/><em>FIND YOUR ROOTS.</em></h1>
      <p className="experience-lede">Not every adventure begins with a concert. Some begin with noticing what grows beneath our feet.</p>
      <p>Explore alternative living through nature observation, plant folklore, herbal traditions, bushcraft, permaculture, reuse and community food. Discover the creative work of Leah Gilly, known as Gilly’s Wild Web, and take the ideas into your own neighbourhood.</p>
      <div className="hero-actions"><a className="button primary" href="#creator">DISCOVER THE WILD WEB ↓</a><a className="button secondary" href="#wembley-nature">WEMBLEY &amp; LONDON STOPS ↓</a><Link className="button secondary" href="/adventure/#make-an-adventure">BUILD YOUR OWN ↗</Link></div>
      <p className="disclaimer">Independent editorial discovery, not an official collaboration, endorsement, meetup or search for Leah’s whereabouts. All purchases and activities are optional.</p>
    </section>
    <section className="quest-intro compact-section" id="creator">
      <p className="eyebrow">01 · CREATOR DISCOVERY</p><h2>Gilly’s Wild Web</h2>
      <p>Follow public creative channels for seasonal foraging, plant lore, traditional natural remedies, herbal teas, fermentation, bushcraft and low-impact living. These are discovery links, not a medical recommendation or a promise of particular posts.</p>
      <p>Leah’s <em>An Active Journal For Land &amp; Body</em> is a printable A4 journal designed for reflection, movement, nature learning and seasonal observation, with original artwork and prompts. Its listing also suggests sharing observations with someone unable to go outdoors.</p>
      <div className="hero-actions"><a className="button primary" href="https://ko-fi.com/s/9d5d7ff1bb">VIEW LEAH’S JOURNAL ON KO-FI ↗</a><a className="button secondary" href="https://www.instagram.com/gillys_wild_web/">GILLY’S WILD WEB · INSTAGRAM ↗</a><a className="button secondary" href="https://www.threads.com/@gillys_wild_web">THREADS ↗</a></div>
      <h3>Herbal Tea Foraging Guide &amp; Moon Phase / Lunar Calendar</h3>
      <p>Leah’s seasonal guide connects plant lore and the lunar calendar. Look for her current eBay listing through <a href="https://www.instagram.com/gillys_wild_web/">Gilly’s Wild Web on Instagram</a>; the exact item URL has not been verified. Guided walks and workshops have not been confirmed.</p>
      <p>Check availability and terms on the creator’s own listing; the journal is not required. Use any paper or notes app instead. Pay only through her official checkout. We do not reproduce or distribute her journal or artwork.</p>
    </section>
    <section className="route-stops" aria-labelledby="mission-title"><h2 id="mission-title">02 · Your personal mission</h2>
      <div className="route-cards route-cards-balanced">
        <article className="route-card"><h3>Observe, don’t collect</h3><p>Photograph or sketch a plant, tree or seasonal change. Record what you notice, not what you presume. A window view, audio description or a trusted nature resource works from home.</p></article>
        <article className="route-card"><h3>Learn a traditional skill</h3><p>Explore folklore, herbal traditions or bushcraft with a qualified educator. <a href="https://www.londonbushcraft.com/adultbushcraftcourses">London Bushcraft adult courses</a> are an optional resource; verify dates and costs independently.</p></article>
        <article className="route-card"><h3>Reuse and share</h3><p>Find a second-hand book, mend something you own, learn about a community garden or support an independent maker through their public links.</p></article>
        <article className="route-card"><h3>Pass it forward</h3><p>Share an observation with someone who cannot travel, make a nature-inspired playlist, or ask a local community group what help they actually need. No posting, spending or meeting strangers required.</p></article>
      </div>
      <p>Safety: natural remedies are not necessarily safe or effective. Do not eat, brew or apply unidentified plants or fungi, or replace prescribed care with herbal products. Ask a qualified healthcare professional about interactions. Do not harvest in protected places or without permission; no fires, tools or overnight bushcraft in public parks unless expressly authorized. <a href="https://www.woodlandtrust.org.uk/visiting-woods/things-to-do/foraging/foraging-guidelines">Read responsible foraging guidance</a>.</p>
    </section>
    <section className="route-stops" id="wembley-nature" aria-labelledby="stops-title">
      <p className="eyebrow">03 · REAL PLACES · OPTIONAL DETOURS</p><h2 id="stops-title">Sanctuaries and alternative living around Wembley</h2>
      <p>Choose one stop, not a checklist. Start near the arena, or explore the wider borough and West London on a separate day. Walthamstow is an optional cross-city example of cooperative ownership. These are public destinations, not designated clinical or guaranteed quiet spaces.</p>
      <div className="route-cards route-cards-balanced">{stops.map(stop=><article className="route-card" key={stop.title}><h3>{stop.title}</h3><p><strong>{stop.place}</strong></p><p>{stop.body}</p><a className="quest-link" href={stop.url}>{stop.label} ↗</a></article>)}</div>
      <p>Sources checked 13 December 2026. March 2027 schedules, accessibility, event-day transport, paths, seating, toilets and menus are not confirmed. Check official sources before departure. Avoid isolated paths after dark, preserve energy for the concert and make a free exit plan. <a href="https://tfl.gov.uk/plan-a-journey/">TfL journey planner</a> · <Link href="/tour-resilience/london/#wembley-transport-budget">Wembley transport</Link>.</p>
    </section>
    <section className="quest-intro compact-section" id="reflection"><h2>04 · What did you notice?</h2><p>What would change if we treated the city as a living ecosystem rather than somewhere to consume? Take one small practice home with you.</p><p>No ticket, account, purchase, photo, disclosure or spoken interaction required. Keep your notes private if you prefer.</p><div className="hero-actions"><Link className="button primary" href="/adventure/#make-an-adventure">RETURN TO THE BUILDER</Link><Link className="button secondary" href="/tour-resilience/london/">ROAD TO WEMBLEY</Link></div></section>
    <SiteDirectoryFooter tagline="FAN-LED · ACCESSIBLE · SELF-PACED" />
  </main>;
}
