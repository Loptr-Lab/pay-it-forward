import Link from "next/link";
import AdventureBuilder from "../components/AdventureBuilder";
import Breadcrumbs from "../components/Breadcrumbs";
import SiteDirectoryFooter from "../components/SiteDirectoryFooter";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Tour Adventure", description: "Choose Road to Wembley or NOT A TOY and build a self-paced music and city experience.", alternates: { canonical: "https://loptr-lab.github.io/pay-it-forward/adventure/" } };

const quests = [
  { tag: "01 · LISTEN", title: "SET THE SCENE", body: "Pick three tracks from FILTHY YUCK! or the NOT A TOY catalog. Build a pre-show playlist that starts where you are and ends at full concert energy.", action: "Make your setlist", prompt: "What track would you play as the opening credits to tonight?", link: "https://music.apple.com/us/album/filthy-yuck/6803206084", linkLabel: "OPEN THE ALBUM ↗" },
  { tag: "02 · DISCOVER", title: "THE SOUND YOU DON'T KNOW", body: "Find a local artist, record shop, radio show or playlist in the city you're visiting. Listen to one track outside your usual lane.", action: "Take a sonic detour", prompt: "Save one discovery to share after the show. No purchase required.", link: "https://loptr-lab.github.io/pay-it-forward/route/", linkLabel: "FIND LOCAL MUSIC STOPS ↗" },
  { tag: "03 · CITY QUEST", title: "LOOK UP / LOOK AROUND", body: "Explore street art, galleries, murals, creative neighborhoods—or tattoo studios and flash art. Look for a visual that feels like a lyric, album, or mood. Admire the art; getting tattooed is never the assignment.", action: "Find the art in the city", prompt: "Choose a mural, gallery, tattoo artist, flash sheet, or storefront. No purchase or tattoo required.", link: "/route/", linkLabel: "EXPLORE ART & TATTOO STOPS ↗" },
  { tag: "04 · MAKE", title: "BRANSON'S FLASH CHALLENGE", body: "Inspired by Branson Hoog's graphic-art and tattoo background: design a tiny flash piece based on a song. Three shapes, one color, one lyric fragment—or make it abstract. No tattoo or art skills required.", action: "Make your own flash", prompt: "Doodle it, collage it, or use your phone notes. Keep it or share it.", link: "https://www.xsnoize.com/interview-not-a-toy-on-new-music-their-highlights-of-2022/", linkLabel: "READ ABOUT BRANSON'S TOUR TATTOOS ↗" },
  { tag: "05 · CONNECT", title: "PASS THE AUX", body: "Ask a friend or another fan for one song that should be on your pre-show playlist. Trade recommendations—no pressure to post or meet strangers.", action: "Trade one track", prompt: "What did someone else hear in the music that you missed?", link: "https://music.apple.com/us/artist/not-a-toy/1510814882", linkLabel: "EXPLORE NOT A TOY'S MUSIC ↗" },
  { tag: "07 · COMIC SHOP DETOUR", title: "FILTHY YUCK! — COMICS, TOYS & PLAY", body: "Make a pre-show side quest of the city's comic book shops, toy stores, cosplay spots, and photo-worthy parks or street scenes near the venue. Browse, window-shop, collect inspiration, or just take a picture—no purchase or costume required.", action: "Explore the city around your show", prompt: "Choose a city on the tour map to find comic shops, toy stores, cosplay shops, parks, and photography spots near the venue. Then explore Branson's FILTHY YUCK! comic and merch.", link: "/route/", linkLabel: "CHOOSE A CITY & FIND LOCAL STOPS ↗" },
  { tag: "06 · SHOW DAY", title: "YOUR NIGHT, YOUR PACE", body: "Choose a meetup point, check the venue's own access information, plan your transport and leave room for rest. Arrive early, arrive at doors, or skip a prompt. The adventure works either way.", action: "Make a low-stress plan", prompt: "Tickets, spending, venue participation and every activity are optional.", link: "/route/", linkLabel: "CHOOSE YOUR TOUR CITY ↗" },
];

export default function AdventurePage() {
  return <main className="experience-page">
    <header className="experience-nav"><Link href="/" className="wordmark">PIF<span>✳</span></Link><nav aria-label="Visitor pathways"><Link href="/adventure/">Fan adventure</Link><Link href="/tour-resilience/london/#wembley-side-quest">Wembley route</Link><Link href="/artists/not-a-toy/">NOT A TOY</Link><Link href="/culture/">Cultural rabbit hole</Link><Link href="/every-day/#makers">Production</Link><Link href="/every-day/#pilots">Creator pilots</Link><Link href="/">Home</Link></nav></header>
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Build Your Adventure", href: "/adventure/" }]} />
    <section className="experience-hero adventure-hero"><p className="eyebrow">PLAY IT FORWARD · 2027 ADVENTURES</p><h1>BUILD YOUR<br/><em>ADVENTURE.</em></h1><p className="experience-lede">The concert starts before the doors. Build a soundtrack, find a clue in the city, discover something new and make the night yours.</p><div className="hero-actions"><a className="button primary" href="#make-an-adventure">BUILD AN ADVENTURE ↓</a><Link className="button secondary" href="/tour-resilience/london/#road-to-wembley">ROAD TO WEMBLEY ↗</Link><Link className="button secondary" href="/artists/not-a-toy/">NOT A TOY ADVENTURE ↗</Link></div><p className="disclaimer">An independent fan concept. Not an official artist activity. No ticket, purchase, account, posting or participation required.</p></section>

    <section className="quest-intro compact-section" id="existing-adventures"><h2>Choose an existing adventure</h2><div className="hero-actions"><Link className="button secondary" href="/adventure/atlas/">ADVENTURE ATLAS · CREATOR &amp; INVESTOR OVERVIEW ↗</Link><Link className="button secondary" href="/every-day/#fans">PLAY AN INK ADVENTURE ↗</Link><Link className="button secondary" href="/route/">NOT A TOY TOUR MAP ↗</Link><Link className="button secondary" href="/tour-resilience/london/">THE WOLF’S GAMBIT · ROAD TO WEMBLEY ↗</Link></div></section>

    <div className="adventure-info-row" id="find-leah">
      <section className="quest-intro" aria-labelledby="wild-web-title">
        <p className="eyebrow">CREATOR SPOTLIGHT · NATURE &amp; ALTERNATIVE LIVING</p>
        <h2 id="wild-web-title">Find Leah —<br/>The Wild Web</h2>
        <p>Meet Leah Gilly, the independent creator behind Gilly’s Wild Web. Her work explores the relationship between people and the land through ethnobotany, foraging, plant folklore, traditional herbal preparations, bushcraft and permaculture.</p>
        <p>From herbal teas, mead and handmade botanical crafts to seasonal observation and journaling, her creative practice invites us to pay attention to the natural world and reconsider how we live, learn and share resources.</p>
        <p>Take those ideas into your own adventure: discover community gardens, nature reserves, charity shops, cooperative food projects and independent makers around Wembley or close to home. No concert ticket or purchase required.</p>
        <Link className="button primary" href="/adventure/find-leah/">EXPLORE THE WILD WEB ↗</Link>
        <p>Independent creator spotlight, not a confirmed collaboration or personal meetup. Herbal traditions are educational, not medical advice.</p>
      </section>
      <section className="quest-intro" aria-labelledby="wild-web-support">
        <p className="eyebrow">PLAY IT FORWARD · SUPPORT THE CREATOR</p>
        <h2 id="wild-web-support">Learn.<br/>Make. Grow.</h2>
        <h3>An Active Journal For Land &amp; Body</h3>
        <p>Leah’s original printable journal offers prompts for nature observation, movement, seasonal reflection and outdoor education. Share your observations with someone who cannot travel outdoors, or take a personal mission at your own pace.</p>
        <div className="hero-actions"><a className="button primary" href="https://ko-fi.com/s/9d5d7ff1bb">LEAH’S JOURNAL · KO-FI ↗</a></div>
        <h3>Herbal Tea Foraging Guide &amp; Lunar Calendar</h3>
        <p>Explore her seasonal guide and plant lore. Check her public profile for the current eBay listing; the direct listing has not yet been verified.</p>
        <div className="hero-actions"><a className="button secondary" href="https://www.instagram.com/gillys_wild_web/">INSTAGRAM · CURRENT SHOP LINKS ↗</a><a className="button secondary" href="https://www.threads.com/@gillys_wild_web">FOLLOW ON THREADS ↗</a></div>
        <p>Purchase only through the creator’s official checkout. Guided walks and workshops have not been confirmed.</p>
      </section>
    </div>
    <AdventureBuilder />




    <section className="quest-intro compact-section" id="quests"><p className="eyebrow">PICK ONE · OR MAKE YOUR OWN</p><h2>Pre-show side quests</h2><p>There is no sequence and no score. Start anywhere. Do one activity on the way to the show, do all six at home, or simply listen.</p></section>
    <section className="quest-grid">{quests.map((q,i)=><article className="quest-card" id={q.tag.includes("COMIC SHOP") ? "filthy-yuck" : undefined} key={q.tag}><div className="quest-card-head"><span>{q.tag}</span><span className="quest-number">0{i+1}</span></div><h3>{q.title}</h3><p>{q.body}</p><div className="quest-prompt"><strong>{q.action}</strong><span>{q.prompt}</span>{q.link.startsWith("/") ? <Link className="quest-link" href={q.link}>{q.linkLabel}</Link> : <a className="quest-link" href={q.link} target="_blank" rel="noreferrer">{q.linkLabel}</a>}{q.tag.includes("COMIC SHOP") && <Link className="quest-link" href="/filthy-yuck/">PLAY THE FILTHY YUCK! STORY ↗</Link>}</div></article>)}</section>
    <div className="adventure-info-row"><section className="quest-intro"><p className="eyebrow">07 · EAT</p><h2>LOCAL FLAVOR.<br/>YOUR BUDGET.</h2><p>Find a neighborhood café, food stall, bakery, diner, or local favorite near your route. Check menus and hours; keep it flexible. Bring your own snack or eat wherever feels right.</p><div className="hero-actions"><Link className="button secondary" href="/tour-resilience/london/#wembley-side-quest">WEMBLEY SIDE QUEST ↗</Link><Link className="button secondary" href="/route/">NOT A TOY CITY GUIDES ↗</Link></div></section><section className="quest-intro"><p className="eyebrow">08 · GET THERE</p><h2>HOW DO YOU<br/>GET TO THE VENUE?</h2><p>Check public transit first—bus, train, metro, or tram—then compare walking, rideshare, taxi, bike, or driving. Check accessibility, service changes, and the last ride home before showtime.</p><div className="hero-actions"><Link className="button secondary" href="/tour-resilience/london/#wembley-transport-budget">WEMBLEY TRANSPORT ↗</Link><Link className="button secondary" href="/route/">NOT A TOY VENUE ROUTES ↗</Link></div></section></div><section className="music-thread" id="discover"><div><p className="eyebrow">MUSIC THREAD</p><h2>FILTHY YUCK!<br/><em>ON REPEAT.</em></h2><p>Start with the new album. Choose a track, follow a feeling, then branch out into a local artist or a song someone recommends.</p><a className="button primary" href="https://music.apple.com/us/album/filthy-yuck/6803206084" target="_blank" rel="noreferrer">LISTEN TO THE ALBUM ↗</a></div><div className="music-thread-art"><img src="https://api.arktide.com/api/v1/public/credits/art/AcWs0NtS5WAce5fezvcfqGbI89H7sxcprqYHidDH-iLYohSSR4GPitcpHEf9rEfGX-5jvV4p3zF_Fovtk2jO-oMo6m-N3SCTgs5birR6JlpT" alt="FILTHY YUCK! album artwork"/></div></section>

    <section className="adventure-map-cta compact-section" id="post-show"><p className="eyebrow">POST-SHOW · FAN PARTICIPATION</p><h2>After the show</h2><p>Keep the party going: revisit the music, review the show, share permitted footage or request another tour stop. Choose the relevant artist pathway.</p><div className="hero-actions"><Link className="button primary" href="/tour-resilience/london/#find-your-party">WEMBLEY · FIND YOUR PARTY ↗</Link><Link className="button secondary" href="/route/#post-show">NOT A TOY · ACTIVITIES &amp; CITY ARCHIVE ↗</Link></div></section>

    <div className="adventure-info-row">
      <section className="quest-intro compact-section" id="bandcamp-friday"><p className="eyebrow">BANDCAMP FRIDAY · PLAY IT FORWARD</p><h2>ARE YOU READY FOR 2027?<br/><em>HELLO, EVERY DAY.</em></h2><p>Direct support matters. So does building a creative life that does not depend on one promotional day. Make something, discover an independent artist, share an official link, or support them directly if you can.</p><div className="hero-actions"><Link className="button primary" href="/every-day/">TAKE THE CREATIVE CHALLENGE ↗</Link><Link className="button secondary" href="/#event">2027 BANDCAMP SCHEDULE ↗</Link><a className="button secondary bandcamp-artist-link" href="https://notatoy.bandcamp.com/album/not-a-toy" target="_blank" rel="noreferrer"><span className="bandcamp-mark bandcamp-mark-small" aria-hidden="true">bc</span> VISIT NOT A TOY ON BANDCAMP ↗</a></div></section>
      <section className="quest-intro compact-section" id="whats-your-story">
        <h2>What’s your story?</h2>
        <p>NOT A TOY made “DOOMSDAY HOLIDAY.” Bardo Novotny heard it and made <a href="https://soundcloud.com/bardotheunicorn/doomsday-holiday-bardo-remix">his own remix</a>. Follow his credits and you can hear <a href="https://soundcloud.com/bardotheunicorn/bardo-live-at-skydeck">his Nashville set opening for Whethan</a>. Another path leads from the collective’s music to <a href="https://bransonhoog.com/">Branson Hoog’s tattoo work</a>.</p>
        <p>What did the music move you to do? Keep the story for yourself, or build an archive entry for something you made. In the proposed Mayhem virtual hackathon, one person tries the instructions, another documents the rough spots, and the next creator learns from their handoff.</p>
        <a className="button secondary" href="https://loptrlab.com/mayhem/#participate">Explore Gods of Mayhem</a>
        <details>
          <summary>Could we use this cut in a trailer?</summary>
          <p>Imagine two editors place the same studio-owned cue on opposite sides of a decision. One cut sounds like a warning. The other sounds like regret. Which story would you tell a listener first?</p>
          <p><a href="https://50ways.loptrlab.com/docs/series-bible.html">Follow the edit into the 50 Ways production notes</a> to see how the choice changes the credits, permissions and budget.</p>
        </details>
        <p>For collaborators: <a href="https://ibloud.github.io/ecosystem/projects/50-ways/treatment.html">read the creative and commercial treatment</a>.</p>
      </section>
    </div>
    <section className="quest-intro compact-section" id="press"><h2>Artist press and interviews</h2><p>The NOT A TOY press archive now lives on the artist adventure page. <Link href="/artists/not-a-toy/#press">Read interviews and reviews ↗</Link> · <Link href="/press/">All artist press ↗</Link></p><p id="press-contact"><Link href="/artists/not-a-toy/#press-contact">NOT A TOY media inquiries ↗</Link></p></section>
    
    <SiteDirectoryFooter tagline="FAN-LED · ACCESSIBLE · SELF-PACED" />
  </main>;
}