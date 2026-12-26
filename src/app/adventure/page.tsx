import { SITE_ORIGIN, definePageMetadata } from "@/lib/site-metadata";
import Link from "next/link";
import Image from "next/image";
import wildWebArtwork from "../../../public/images/IMG_3585.png";
import AdventureBuilder from "../components/AdventureBuilder";
import Breadcrumbs from "../components/Breadcrumbs";
import SiteDirectoryFooter from "../components/SiteDirectoryFooter";
import type { Metadata } from "next";

const canonical = SITE_ORIGIN + "/adventure/";
const description = "Build a self-paced adventure around independent music, art, nature, local culture, creative skills and community. Explore 2027 dates or start anywhere, including at home.";
export const metadata: Metadata = definePageMetadata({ title: "Build Your Adventure", description, alternates: { canonical }, openGraph: { title: "Build Your Adventure · PLAY IT FORWARD", description, url: canonical, type: "website" } });

export default function AdventurePage() {
  return <main className="experience-page">
    <header className="experience-nav page-pathways"><nav aria-label="Page pathways"><a href="#make-an-adventure">Build</a><a href="#existing-adventures">Play</a><a href="#discover">Artists</a><a href="#find-leah">Creators</a><a href="#bandcamp-friday">2027 dates</a><Link href="/">Home</Link></nav></header>
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Build Your Adventure", href: "/adventure/" }]} />
    <section className="experience-hero adventure-hero"><p className="eyebrow">PLAY IT FORWARD · EVERY DAY IS AN ADVENTURE</p><h1>BUILD YOUR<br/><em>ADVENTURE.</em></h1><p className="experience-lede">Start with a song, a place, a story, a skill or something you have always wanted to try. Follow your curiosity, make something your own and leave something good behind.</p><p>Music is one doorway. Explore art, nature, independent creators, local culture and community at your own pace, wherever you are.</p><div className="hero-actions"><a className="button primary" href="#make-an-adventure">BUILD AN ADVENTURE ↓</a><a className="button secondary" href="#existing-adventures">CHOOSE AN ADVENTURE ↓</a><a className="button secondary" href="#bandcamp-friday">2027 INSPIRATION ↓</a></div><p className="disclaimer">Independent, accessible and self-paced. No ticket, purchase, account, public posting or participation required. No official artist or creator involvement is implied.</p></section>

    <AdventureBuilder />
    <section className="route-stops" id="existing-adventures">
      <p className="eyebrow">CHOOSE HOW TO EXPLORE</p><h2>Play, create or meet up.</h2><p>Choose a ready-made experience or use the builder to plan your own gathering. Start with the people, story or music that interests you.</p>
      <div className="route-cards route-cards-balanced">
        <article className="route-card"><h3>Host a DUET playtest</h3><p>Learn to collaborate and play together. Explore the inaugural GameXcel playtest and host your own independent gathering.</p><Link className="button primary" href="/playtest/">PLAYTEST &amp; HOST RESOURCES ↗</Link><Link className="text-link" href="/artists/token/">Mortis by Candlelight — For Token ↗</Link></article>
        <article className="route-card"><h3>Romantasy Illustrated</h3><p>Explore the magazine and NOT A TOY’s creative world through a book-club-style art space, illustration and music.</p><Link className="button secondary" href="/adventure/?template=romanstacy-illustrated&amp;artist=NOT%20A%20TOY#make-an-adventure">PLAN AN ART GATHERING ↗</Link><Link className="text-link" href="/artists/not-a-toy/#romantasy">Magazine &amp; artist discovery ↗</Link></article>
        <article className="route-card"><h3>Let’s go to the concert</h3><p>Invite friends or plan a public meetup, with an at-home listening option for those who cannot travel.</p><Link className="button secondary" href="/adventure/?template=concert-meetup#make-an-adventure">PLAN A CONCERT MEETUP ↗</Link><Link className="text-link" href="/route/">Tour map &amp; official show sources ↗</Link><Link className="text-link" href="/adventure/?template=international-concert#make-an-adventure">Plan accessible international concert travel ↗</Link></article>
        <article className="route-card"><h3>50 Ways to Leave Another</h3><p>Explore a branching story, the Wolf’s Gambit and the freedom to choose another path.</p><Link className="button secondary" href="/adventure/the-exit-is-still-free/">PLAY THE STORY ↗</Link><Link className="text-link" href="/tour-resilience/london/">Road to Wembley ↗</Link></article>
        <article className="route-card"><h3>Violet’s Dance Lab</h3><p>Discover Lindy Hop and make the rhythm yours.</p><Link className="button secondary" href="/adventure/the-clock-cant-dance/">THE CLOCK CAN’T DANCE ↗</Link><p>Follow the separate Purple Path from Minneapolis to Broadway, or explore music and movement at home.</p><Link className="button secondary" href="/adventure/purple-path/">FOLLOW THE PURPLE PATH ↗</Link></article>
        <article className="route-card" id="filthy-yuck"><h3>FILTHY YUCK!</h3><p>Discover the interactive music-led story and its wider creative connections.</p><Link className="button secondary" href="/filthy-yuck/">PLAY THE STORY ↗</Link><Link className="text-link" href="/adventure/atlas/">Adventure Atlas ↗</Link></article>
      </div>
      <p><Link href="/adventure/find-leah/">Find Leah — The Wild Web</Link> · <Link href="/every-day/#fans">Ink adventures</Link> · <Link href="/culture/">Cultural Rabbit Hole</Link> · <Link href="/radio/">Build a soundtrack</Link> · <Link href="/field-notes/the-price-of-color/#decision-test">Viva Las Vegas: 15-minute creative tourism test</Link></p>
    </section>
    <div className="adventure-info-row" id="find-leah">
      <section className="quest-intro" aria-labelledby="wild-web-title">
        <p className="eyebrow">CREATOR SPOTLIGHT · NATURE &amp; ALTERNATIVE LIVING</p>
        <h2 id="wild-web-title">Find Leah —<br/>The Wild Web</h2>
        <p>Meet Leah Gilly, the independent creator behind Gilly’s Wild Web. Her work explores the relationship between people and the land through ethnobotany, foraging, plant folklore, traditional herbal preparations, bushcraft and permaculture.</p>
        <p>From herbal teas, mead and handmade botanical crafts to seasonal observation and journaling, her creative practice invites us to pay attention to the natural world and reconsider how we live, learn and share resources.</p>
        <p>Discover community gardens, nature reserves, charity shops, cooperative food projects and independent makers around Wembley or close to home.</p>
        <h3>An Active Journal For Land &amp; Body</h3>
        <p>Leah’s original printable journal offers prompts for nature observation, movement, seasonal reflection and outdoor education. Share observations with someone who cannot travel outdoors, or take a personal mission at your own pace.</p>
        <div className="hero-actions"><a className="button primary" href="https://ko-fi.com/s/9d5d7ff1bb">BUY LEAH’S JOURNAL — KO-FI ↗</a><Link className="button secondary" href="/adventure/find-leah/">EXPLORE THE WILD WEB ↗</Link></div>
        <h3>Herbal Tea Foraging Guide &amp; Lunar Calendar</h3>
        <p>Explore her seasonal guide and plant lore. Check her public profile for the current eBay listing; the direct listing has not yet been verified.</p>
        <div className="hero-actions"><a className="button secondary" href="https://www.instagram.com/gillys_wild_web/">INSTAGRAM · SHOP UPDATES ↗</a><a className="button secondary" href="https://www.threads.com/@gillys_wild_web">FOLLOW ON THREADS ↗</a></div>
        <p>Independent creator spotlight, not a confirmed collaboration or personal meetup. Herbal traditions are educational, not medical advice. All purchases are optional; guided walks and workshops have not been confirmed.</p>
      </section>
      <figure className="wild-web-artwork">
        <Image src={wildWebArtwork} alt="Gilly’s Wild Web editorial illustration: botanical plants, moon phases, a journal and an imagined woman in a woodland landscape." sizes="(max-width: 600px) 88vw, 40vw" />
        <figcaption>AI-generated editorial illustration inspired by Gilly’s Wild Web; not a photograph or verified likeness of Leah.</figcaption>
      </figure>
    </div>

    <section className="route-stops" id="quests"><p className="eyebrow">MAKE YOUR PLAN WORK</p><h2>Before you go</h2><div className="route-cards route-cards-balanced">
      <article className="route-card" id="bandcamp-friday"><h3>Choose a date</h3><p>Check official show dates and availability, or choose any day for an independent gathering.</p><Link className="text-link" href="/artists/not-a-toy/#remaining-dates">NOT A TOY show sources ↗</Link><Link className="text-link" href="/tour-resilience/london/#wembley-ticket-access">Wembley updates ↗</Link><Link className="text-link" href="/#event">Bandcamp Friday calendar ↗</Link></article>
      <article className="route-card"><h3>Access and a free exit</h3><p>Check transport, step-free access, written communication, rest, safe public meeting points and a way home. No diagnosis or explanation required.</p><Link className="text-link" href="/tour-resilience/">Access &amp; travel guidance ↗</Link><Link className="text-link" href="/tour-resilience/london/#wembley-transport-budget">Wembley transport ↗</Link><Link className="text-link" href="/field-notes/access-across-borders/">Croatia to Ninth Key · international access guide ↗</Link></article>
      <article className="route-card"><h3>Support local creators</h3><p>Choose optional cafés, bookshops, galleries, community gardens and independent makers that fit your budget.</p><Link className="text-link" href="/route/">City guides ↗</Link><Link className="text-link" href="/adventure/find-leah/#wembley-nature">Community &amp; nature stops ↗</Link></article>
    </div></section>
    <section className="route-stops survival-guide" id="surviving-earth" aria-labelledby="survival-guide-title">
      <p className="eyebrow">MAYHEM ON AIR · ADVENTURE SCHOOL</p>
      <h2 id="survival-guide-title">Phuck Godfellow’s Guide to Surviving Earth</h2>
      <p className="editorial-callout">“You booked the adventure. Did you budget for the part where Earth changes the itinerary?”</p>
      <p>Every good adventure needs a Plan B. Learn how to turn an unexpected problem into a meaningful decision, without making danger, expense or disability a condition of play.</p>
      <div className="route-cards route-cards-balanced">
        <article className="route-card">
          <h3>From handbook to world</h3>
          <p>Joshua Piven and David Borgenicht’s <em>The Worst-Case Scenario Survival Handbook</em> began in 1999. The creators describe how they researched unlikely action-movie predicaments with specialists, then expanded the format into travel books, licensed games, television and a touring interactive exhibition. A useful precedent for building a library of short, adaptable scenarios rather than a single release.</p>
          <p><a href="https://www.worstcasescenario.com/the-worst-case-scenario-survival-handbook-original">Original book and official purchase options</a> · <a href="https://www.worstcasescenario.com/about-index">Franchise history</a> · <a href="https://www.chroniclebooks.com/products/the-worst-case-scenario-survival-handbook-1">Revised 2019 edition</a>.</p>
        </article>
        <article className="route-card">
          <h3>Try a five-minute side quest</h3>
          <p>Fictional scenario: a concert is cancelled. Your phone is nearly empty, the next ride is expensive and the replacement venue has not confirmed access. What matters more than finishing the itinerary?</p>
          <p><strong>Choose:</strong> find a verified accessible alternative within budget, pause to reconnect with your travel party, or end the outing and return safely. Sketch how each choice changes the remaining route, costs and available options. Give every route a free exit.</p>
          <p>No travel or purchase required. Do this at home, on paper or with a friend. Never stage a real emergency to test a story.</p>
        </article>
        <article className="route-card">
          <h3>Test the story, not the traveler</h3>
          <p>Adventure School: write one disrupted plan, two feasible alternatives and an ending that lets the player leave. Story Atlas: mark the affected stop, dependencies, access needs and recovery route. Compare the consequences without resetting decisions the player already made.</p>
          <p><Link href="/adventure/atlas/#atlas-production-review">Story Atlas production review</Link> · <a href="https://loptrlab.com/training/">Loptr Lab training</a>.</p>
        </article>
        <article className="route-card">
          <h3>Bring the lesson to GerryLand</h3>
          <p>Use the Las Vegas adventure prototype to plan for cancellations, misplaced belongings, inaccessible routes and unexpected fees. Record estimated versus actual expenses and confirm venue and transport alternatives before real travel.</p>
          <p><a href="https://mreazy.loptrlab.com/GERRYLAND-PLAY.html?v=4#route">Explore the independent GerryLand browser prototype</a> · <Link href="/tour-resilience/">Travel and access planning</Link>.</p>
          <p>For real emergencies, follow local emergency services and current authoritative advice, including the <a href="https://www.redcross.org/get-help/how-to-prepare-for-emergencies/inclusive-preparedness-resources.html">American Red Cross inclusive preparedness resources</a>.</p>
        </article>
      </div>
      <p>Original fictional commentary and practice exercise, not emergency instruction or an adaptation of the handbook. All book rights remain with their owners; no affiliation, endorsement or licensed reuse is implied.</p>
    </section>
    <section className="quest-intro compact-section" id="discover"><h2>Follow the artists</h2><p>Find the artist’s own music, current show sources and creative journey in the central artist directory rather than repeating the entire roster here.</p><div className="hero-actions"><Link className="button primary" href="/#tour">ALL ARTIST ADVENTURES ↗</Link><Link className="button secondary" href="/#artist-outlook-2027">2027 ARTIST OUTLOOK ↗</Link></div></section>
    <section className="route-stops" id="post-show"><p className="eyebrow">AFTER THE ADVENTURE · PASS IT FORWARD</p><h2 id="whats-your-story">What will you create together?</h2><p>Share a permitted discovery, teach someone a move, create an original zine or document useful playtest feedback. Keep personal stories private unless you choose otherwise.</p><div className="route-cards route-cards-balanced"><article className="route-card"><h3>Learn from the creators</h3><p>Explore <a href="https://soundcloud.com/bardotheunicorn/doomsday-holiday-bardo-remix">Bardo Novotny’s DOOMSDAY HOLIDAY remix</a> and <a href="https://bransonhoog.com/">Branson Hoog’s tattoo work</a>.</p><Link className="text-link" href="/every-day/#makers">Maker path ↗</Link></article><article className="route-card"><h3>Build with others</h3><p>Learn from collaborative handoffs, testing and creative production.</p><a className="text-link" href="https://loptrlab.com/mayhem/#participate">Gods of Mayhem ↗</a><details><summary>Production resources</summary><p><a href="https://50ways.loptrlab.com/docs/series-bible.html">50 Ways production notes</a> · <a href="https://ibloud.github.io/ecosystem/projects/50-ways/treatment.html">Creative treatment</a></p></details></article><article className="route-card"><h3>Keep connecting</h3><Link className="text-link" href="/every-day/#fan-opportunities">Fan opportunities ↗</Link><Link className="text-link" href="/tour-resilience/london/#find-your-party">Wembley · Find Your Party ↗</Link><Link className="text-link" href="/route/#post-show">Show activities &amp; city archive ↗</Link></article></div><p id="press"><span id="press-contact">Research and creator stories:</span> <Link href="/press/">Press &amp; media</Link> · <Link href="/field-notes/">Field Notes</Link> · <Link href="/field-notes/media-resources/">Editorial contacts</Link></p></section>
    <SiteDirectoryFooter tagline="INDEPENDENT · ACCESSIBLE · SELF-PACED" />
  </main>;
}
