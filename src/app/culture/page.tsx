import { SITE_ORIGIN, definePageMetadata } from "@/lib/site-metadata";
import Link from "next/link";
import Image from "next/image";
import renspaceArtwork from "../../../public/images/renspace-birthday.jpeg";
import Breadcrumbs from "../components/Breadcrumbs";
import SiteDirectoryFooter from "../components/SiteDirectoryFooter";
import type { Metadata } from "next";

export const metadata: Metadata = definePageMetadata({
  title: "The Cultural Rabbit Hole | PLAY IT FORWARD",
  description: "Discover music, games, independent culture and accessible city adventures for 2027, including communication access, relaxed events and nonspeaking participation.",
  alternates: { canonical: SITE_ORIGIN + "/culture/" },
});

const [featured, ...sources] = [
  { title: "The Unwritten Sister", description: "Trace dated music releases and visual storytelling, distinguish public evidence from interpretation, and return to an original story.", href: "/culture/unwritten-sister/" },
  { title: "The Flip Side of MTV", description: "One fan rebuilt the music television experience. Explore MTV Rewind and RAD for a five-minute cultural preservation adventure.", href: "/field-notes/the-flip-side-of-mtv/" },
  { title: "Grand Theft Auto VI", description: "A cultural event whose conversation reaches beyond gaming: satire, spectacle, social media, music, crime, consumerism, and the world around us.", href: "https://www.rockstargames.com/VI" },
  { title: "Altered Carbon: brutal moments & moral questions", description: "GameSpot Universe's scene-by-scene discussion offers a model for accessible retrospective journalism: memorable moments, brutality, and the ethical questions beneath the spectacle.", href: "https://www.youtube.com/watch?v=-DbH9aMJ954" },
  { title: "NOT A TOY: interviews, reviews & profiles", description: "Explore existing coverage of the collective's music, creative process, art, touring, and independent approach.", href: "/artists/not-a-toy/#press" },
];

const platforms = [
  ["GameSpot", "Gaming news, video, culture and commentary", "https://www.gamespot.com/"],
  ["IGN", "Games and entertainment coverage", "https://www.ign.com/"],
  ["Polygon", "Gaming, culture, entertainment and criticism", "https://www.polygon.com/"],
  ["Eurogamer", "Games journalism and cultural coverage", "https://www.eurogamer.net/"],
  ["The Verge", "Technology, culture and entertainment", "https://www.theverge.com/"],
  ["WIRED", "Technology, culture, science and ideas", "https://www.wired.com/"],
  ["Kotaku", "Gaming culture and commentary", "https://kotaku.com/"],
  ["GamesRadar+", "Games, entertainment and pop culture", "https://www.gamesradar.com/"],
  ["Rock Paper Shotgun", "PC games, criticism and culture", "https://www.rockpapershotgun.com/"],
  ["Vulture", "Film, television, culture and criticism", "https://www.vulture.com/"],
];

export default function CulturePage() {
  return <main className="experience-page">
    <header className="experience-nav"><Link href="/" className="wordmark">PIF<span>✳</span></Link><nav aria-label="Visitor pathways"><Link href="/every-day/#fans">Ink adventures</Link><a href="#artist-inspiration">Artist inspiration</a><a href="#city-discovery">City discovery</a><a href="#communication-access">Communication access</a><Link href="/adventure/#make-an-adventure">Build an adventure</Link><Link href="/">Home</Link></nav></header>
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Cultural Rabbit Hole", href: "/culture/" }]} />
    <section className="experience-hero culture-spotlight-hero">
      <div className="culture-spotlight-copy">
      <p className="eyebrow">PLAY IT FORWARD · ARE YOU READY FOR 2027?</p>
      <h1>THE CULTURAL<br/><em>RABBIT HOLE.</em></h1>
      <p className="experience-lede">Games, science fiction, music, satire, journalism, and the strange real world that connects them. Follow a story because it interests you—not because it is an ad. Explore all nine artist pathways, or discover your own city without needing a concert ticket, a spoken conversation or a purchase.</p><div className="hero-actions"><a className="button primary" href="#city-discovery">FIND YOUR KIND OF ADVENTURE ↓</a><Link className="button secondary" href="/adventure/#make-an-adventure">BUILD YOUR OWN ADVENTURE ↗</Link><Link className="button secondary" href="/#artist-outlook-2027">2027 ARTIST OUTLOOK ↗</Link></div>
      <p className="disclaimer">Independent editorial discovery by PLAY IT FORWARD. No affiliation or endorsement by the referenced properties or publications is implied.</p>
      </div>
      <aside className="renspace-spotlight" id="renspace-birthday" aria-labelledby="renspace-title">
        <p className="eyebrow">COMMUNITY SPOTLIGHT · RENSPACE</p>
        <Image src={renspaceArtwork} alt="RENspace Special Birthday Edition example showing two personalized Pop-style characters in a festival-themed display box." sizes="(max-width: 760px) 85vw, 300px" />
        <h2 id="renspace-title">Make your birthday your own.</h2>
        <p>RENspace invites fans to request a personalized birthday design featuring their favorite musicians, music and details.</p>
        <a className="button secondary" href="mailto:Renspace2184@gmail.com?subject=RENspace%20Birthday%20Edition%20Inquiry">ASK RENSPACE ↗</a>
        <details><summary>Customization &amp; request details</summary><p>The community announcement asks for your name, birth month and day, preferred musicians, reference photos, a song for your post, and box or background preferences such as colors, numbers, logos or symbols. Proofs may be sent for edits before your birthday.</p><p>Contact Lynz Mcclane at <a href="mailto:Renspace2184@gmail.com">Renspace2184@gmail.com</a> to confirm availability, format, price, privacy and posting permissions before sharing personal information. Do not send family or children’s photos without appropriate consent.</p></details>
        <p className="renspace-note">Independent fan-community feature. Physical product availability, pricing and licensing are not verified. No purchase required to explore this site.</p>
      </aside>
    </section>
    <section className="route-stops" id="artist-inspiration"><p className="eyebrow">ARTIST INSPIRATION · 2026 → 2027</p><h2>FOLLOW A<br/><em>DIFFERENT THREAD.</em></h2><div className="route-cards campaign-artist-grid">
      <article className="route-card"><h3>Ren · Music in the streets</h3><p>The Big Push grew from Brighton street performances; Ren&apos;s December Wembley announcement also reflects his return to live performance after a period of uncertainty. Discover local buskers, a record-shop listening stop or a film-inspired walking route, on your own terms.</p><p><a href="https://thebigpushband.bandcamp.com/album/busking-sessions">The Big Push: Busking Sessions ↗</a> · <a href="https://www.patreon.com/renmakesmusic/posts/huge-live-177257353">Ren&apos;s announcement ↗</a></p><Link className="text-link" href="/tour-resilience/london/#accessible-show">Separate accessible-show outlook ↗</Link></article>
      <article className="route-card"><h3>The Skinner Brothers · Autism solidarity</h3><p>Bad Brains reported fundraising for the National Autistic Society during the 2025 tour. A 2026 musomuso feature also describes the band&apos;s fundraising and Zac inviting fans with access requirements to contact the band. Turn that example into practical inclusion: ask what people need, make space for communication differences, and support autistic-led voices.</p><p><a href="https://www.badbrains.net/tag/news/">Bad Brains community reporting ↗</a> · <a href="https://steve-muscutt-d1xt.squarespace.com/news/feature-behind-the-masks-beyond-the-mould-the-rise-of-soul-boy-and-the-diy-revolution">musomuso feature ↗</a> · <a href="https://www.autism.org.uk/">National Autistic Society ↗</a></p><Link className="text-link" href="/every-day/#pilots">Sick Sick Soul discovery pilot ↗</Link></article>
      <article className="route-card"><h3>NOT A TOY · Make something</h3><p>Comics, toys, flash art, photography and music offer ways to participate through images, movement, making or observation. No tattoo, costume or spoken performance required.</p><Link className="text-link" href="/artists/not-a-toy/#adventures">Artist adventure ↗</Link></article>
      <article className="route-card"><h3>VOILÀ · Music meets magic</h3><p>Explore illusions, visual storytelling, theatrical design, silent films or captioned performances. Check for flashing lights, sudden sound and other effects before attending.</p><Link className="text-link" href="/artists/not-a-toy/#voila">Moonbloom and DEVOUR ↗</Link></article>
      <article className="route-card"><h3>Chris Webby / Inpatient · Listening and reflection</h3><p>Explore Asylum as music, then choose an independent listening route, a quiet creative session or a text-based discussion. Participation does not require personal disclosure.</p><Link className="text-link" href="/adventure/atlas/#ren-path">Music and story network ↗</Link></article>
      <article className="route-card"><h3>Token · Soundtrack to city culture</h3><p>Aari Aari and the Avengers: Doomsday India promotional track open a path into film music, cross-cultural collaborations, remix history, libraries and accessible cinema. These are discovery prompts, not official artist events.</p><Link className="text-link" href="/press/#token">Soundtrack and media research ↗</Link></article>
    </div><p className="route-note">These examples are our editorial interpretations and proposed adventures, not claims that artists endorse the activities or have disclosed particular diagnoses.</p></section>
    <section className="route-stops" id="communication-access"><p className="eyebrow">COMMUNICATION ACCESS · EVERYONE BELONGS</p><h2>YOU DO NOT HAVE<br/><em>TO SPEAK TO PARTICIPATE.</em></h2><p>Some people are nonspeaking, use speech intermittently or communicate through typing, AAC (augmentative and alternative communication), gestures or other methods. Autism and speech disability are not interchangeable. A quiet venue is not necessarily communication-accessible; a nonspeaking visitor may enjoy loud music. Let the person choose.</p><div className="route-cards route-cards-balanced"><article className="route-card"><h3>Communicate your way</h3><p>Use your own AAC device, text, pictures or signs. Ask whether a venue accepts written questions, text-based booking and communication without speech. Give people time to respond, address them directly, respect refusal and never take away their communication device.</p><p><a href="https://communicationfirst.org/">CommunicationFIRST ↗</a> · <a href="https://autisticadvocacy.org/about-asan/what-we-believe/">Autistic Self Advocacy Network ↗</a></p></article><article className="route-card"><h3>Choose your surroundings</h3><p>Check sound, lighting, crowd size, quiet spaces, step-free routes, accessible toilets, re-entry, seating, assistance policies and transport. A relaxed event is one option, not a requirement. Ask by email or web form when available; you do not need to publish a diagnosis.</p><a href="https://www.autism.org.uk/learn/knowledge-hub/guides-and-resources/accessible-environments">National Autistic Society: accessible environments ↗</a></article></div><p><strong>Optional message to an organizer:</strong> I communicate without relying on speech. Can I book and ask questions in writing, use my AAC device throughout the event, and enter or leave as needed? Please send any access information and let me know what arrangements are available.</p></section>
    <section className="route-stops" id="city-discovery"><p className="eyebrow">CITY ADVENTURES · WITH OR WITHOUT A TICKET</p><h2>FIND YOUR<br/><em>OWN PACE.</em></h2><div className="route-cards campaign-artist-grid"><article className="route-card"><h3>Art and museums</h3><p>Look for self-guided exhibitions, sensory-friendly hours, tactile tours, sculpture gardens or visual guides. Make a sketch, take permitted photos or simply look.</p></article><article className="route-card"><h3>Music and cinema</h3><p>Search for relaxed performances, listening sessions, captioned screenings, daytime concerts or independent record shops. Check whether conversation or audience participation is optional.</p></article><article className="route-card"><h3>Books, games and making</h3><p>Try library exhibitions, quiet craft sessions, chess, zine fairs, comics, solo puzzles or accessible gaming meetups. Ask about written instructions and alternatives to spoken introductions.</p></article><article className="route-card"><h3>Outdoor discovery</h3><p>Choose a park, mural trail, public sculpture, photography walk or botanical garden. Check weather, surfaces, seating, toilets and return transport.</p></article><article className="route-card"><h3>Food and neighborhood culture</h3><p>Browse a market, choose a cafe with online ordering or menus, or bring your own snack. A purchase or verbal order should not be a condition of your adventure.</p></article><article className="route-card"><h3>At home or online</h3><p>Play an Ink story, explore virtual exhibitions, exchange a playlist by text or follow an independent game. Choose whether to share anything.</p><Link className="text-link" href="/every-day/#fans">Play an existing adventure ↗</Link></article></div>
    <h3 id="find-accessible-events">How to find accessible events</h3><p>Start with your city and preferred date. Try searches such as “relaxed performances,” “sensory-friendly museum,” “quiet opening hours,” “AAC welcome,” “text-based booking,” “captioned cinema,” or “self-guided art trail.” Use access calendars and venue websites, then confirm the specific session, communication arrangements and costs with the organizer.</p><div className="route-cards route-cards-balanced"><article className="route-card"><h3>London and the UK</h3><p><a href="https://officiallondontheatre.com/access/access-performances/">Official London Theatre access performances ↗</a> · <a href="https://autismfriendlyuk.co.uk/relaxed-sessions-and-events">Autism Friendly UK events ↗</a> · <a href="https://tfl.gov.uk/plan-a-journey/">TfL journey planning ↗</a></p><Link className="text-link" href="/tour-resilience/london/#wembley-side-quest">Wembley city adventure ↗</Link></article><article className="route-card"><h3>Minneapolis and Minnesota</h3><p><a href="https://calendar.mnaccess.org/">Minnesota Accessible Activities Calendar ↗</a> · <a href="https://www.minneapolis.org/accessibility-guide/sensory-friendly/">Meet Minneapolis sensory-friendly guide ↗</a> · <a href="https://www.walkerart.org/visit/accessibility/accessibility-programs/">Walker Art Center access programs ↗</a> · <a href="https://www.bellmuseum.umn.edu/access/">Bell Museum access resources ↗</a></p><Link className="text-link" href="/tour-resilience/#minneapolis-pilot">Minneapolis Plan B ↗</Link></article></div><p className="route-note">Resources reviewed December 13, 2026. These are discovery directories and program examples, not verified 2027 reservations or a promise of suitability. Check individual event dates, accommodations and booking instructions.</p><div className="hero-actions"><Link className="button primary" href="/adventure/#make-an-adventure">BUILD YOUR OWN ADVENTURE ↗</Link><Link className="button secondary" href="/adventure/#existing-adventures">CHOOSE AN EXISTING ADVENTURE ↗</Link><a className="button secondary" href="https://made-sick.org/directory.html#resources">COMMUNITY RESOURCES ↗</a></div><p>Choose the Communication-first city adventure template, enter your city, interests and any practical preferences, then copy the generated prompt. It is not a live event-search or booking service; no information is sent automatically.</p></section>
    <div className="adventure-info-row">
      <section className="quest-intro compact-section">
        <h2>Music, games, and fiction</h2>
        <p>Follow how underground music, satire and science fiction explore power, technology and who gets left out.</p>
        <ul>
          {sources.map(source => <li key={source.href}>
            <Link className="text-link" href={source.href}>{source.title} ↗</Link>
            <p>{source.description}</p>
          </li>)}
        </ul>
        <details>
          <summary>Publication directory</summary>
          <p>Explore publications that cover these themes. Check individual coverage and public contact details before outreach.</p>
          <ul>{platforms.map(([name, description, url]) => <li key={url}><a className="text-link" href={url}>{name} ↗</a> · {description}</li>)}</ul>
        </details>
      </section>
      <section className="quest-intro compact-section">
        <h2>Keep exploring</h2>
        <ul>
          <li><Link className="text-link" href="/filthy-yuck/">Play the FILTHY YUCK! story ↗</Link></li>
          <li><Link className="text-link" href="/every-day/#fans">Choose an Ink adventure ↗</Link></li>
          <li><Link className="text-link" href="/artists/not-a-toy/">Explore NOT A TOY tour side quests ↗</Link></li>
        </ul>
        <div id="stories">
          <h3>{featured.title}</h3>
          <p>{featured.description}</p>
          <Link className="button primary" href={featured.href}>BEGIN THE OBSERVER QUEST ↗</Link>
        </div>
      </section>
    </div>
    <SiteDirectoryFooter tagline="INDEPENDENT · ACCESSIBLE · SELF-PACED" />
  </main>;
}
