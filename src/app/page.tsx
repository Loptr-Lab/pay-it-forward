import Link from "next/link";
import Image from "next/image";
import { BandcampFridayEvent, ArtistOutlook } from "./components/BandcampFridayHero";
import SiteDirectoryFooter from "./components/SiteDirectoryFooter";

const campaignPath = `${process.env.GITHUB_PAGES ? "/pay-it-forward" : ""}/campaign/2027`;
const trailerPath = `${process.env.GITHUB_PAGES ? "/pay-it-forward" : ""}/play-it-forward-trailer`;

export default function Home() {
  return (
    <main>
      <header className="topbar campaign-topbar">
        <Link className="wordmark" href="/" aria-label="Play It Forward home">PIF<span aria-hidden="true">✳</span></Link>
        <nav className="campaign-main-nav" aria-label="Main navigation">
          <details><summary>Play</summary><div><Link href="/adventure/">Build an adventure</Link><Link href="/tour-resilience/london/#road-to-wembley">Road to Wembley</Link><Link href="/every-day/#fans">Interactive stories</Link><Link href="/every-day/#fan-opportunities">Fan opportunities</Link><a href="https://duet.loptrlab.com/">DUET</a><Link href="/playtest/">Community playtest</Link></div></details>
          <details><summary>Music</summary><div><a href="#tour">All nine artist adventures</a><Link href="/music/devour/">DEVOUR</Link><Link href="/radio/">Your Week on Air</Link><Link href="/music/learn-a-cover/">Learn a cover</Link></div></details>
          <details><summary>2027</summary><div><a href="#15-for-5">15 for 5</a><a href="#event">Bandcamp Friday</a><a href="#artist-outlook-2027">Artist outlook</a><a href="#pilot">Wembley</a></div></details>
          <details><summary>About</summary><div><Link href="/every-day/#makers">Production</Link><Link href="/field-notes/">Field Notes</Link><Link href="/press/">Press &amp; Media</Link><Link href="/culture/">Cultural Rabbit Hole</Link><Link href="/field-notes/reaction-economy/#from-reaction-to-reflection">Community action</Link></div></details>
        </nav>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-noise" aria-hidden="true" />
        <div className="hero-content">
          <p className="eyebrow">A MUSIC-LED FAN ADVENTURE</p>
          <h1 id="hero-title">PLAY IT<br /><em>FORWARD.</em></h1>
          <p className="hero-copy">Music is a map. The city is a playground. Help independent artists make a living doing what they love without sacrificing their creative freedom.</p>
          <div className="hero-actions">
            <Link className="button primary" href="/every-day/#fans">PLAY A STORY <span aria-hidden="true">↗</span></Link>
            <Link className="button secondary" href="/tour-resilience/london/#wembley-ticket-access">EXPLORE WEMBLEY <span aria-hidden="true">↗</span></Link>
            <Link className="button secondary" href="/music/devour/">LISTEN &amp; DISCOVER</Link>
            <Link className="button secondary" href="/music/learn-a-cover/">LEARN A COVER</Link>
            <Link className="button secondary" href="/playtest/">WANNA PLAY DUET? ↗</Link>
            <Link className="button secondary" href="/artists/token/">MORTIS BY CANDLELIGHT <span aria-hidden="true">↗</span></Link>
          </div>
          <p className="hero-note">For fans, DIY artists, managers and promoters · <Link href="/field-notes/one-billion-mission/">Why we do this ↗</Link></p>
        </div>
        <aside className="hero-sidecar" aria-label="Play It Forward trailer">
          <figure className="hero-trailer" id="trailer">
            <video controls playsInline preload="none" width={1280} height={720} poster={`${trailerPath}.jpg?v=triptych`} aria-labelledby="hero-trailer-caption">
              <source src={`${trailerPath}.mp4`} type="video/mp4" />
              <a href={`${trailerPath}.mp4`}>Open the Play It Forward trailer</a>
            </video>
            <figcaption id="hero-trailer-caption">Trailer · Music by daddyslittlemortis</figcaption>
          </figure>

        </aside>
      </section>


      <section className="pilot-feature" id="15-for-5" aria-labelledby="revolution-title">
        <div className="pilot-copy">
          <p className="eyebrow">PLAY IT FORWARD · A NEW YEAR&apos;S INVITATION</p>
          <h2 id="revolution-title">ARE YOU READY<br /><em>FOR 2027?</em></h2>
          <p className="pilot-lede">Welcome to the Revolution. One person can change a life. Theirs.</p>
          <p>Take 15 seconds to choose how you want to spend the next five minutes. Listen, move, make, learn, rest or share something you know. Space is the freedom to exist without having to perform, explain yourself, or become what someone else needs. Start where you are. It gets better.</p>
          <div className="pilot-actions">
            <a className="button primary" href={`${campaignPath}/welcome-to-the-revolution.pdf`} download>FREE CAMPAIGN PACKET (PDF) <span aria-hidden="true">↓</span></a>
            <a className="button secondary" href={`${campaignPath}/15-for-5.png`} download>SHARE THE ACTION CARD (PNG) <span aria-hidden="true">↓</span></a>
          </div>
          <p>With gratitude to Whoopi Goldberg, Billy Crystal, the late Robin Williams, and the performers, crews, organizers and volunteers who made room for others. An independent tribute and invitation; no endorsement or affiliation is implied.</p>
          <a className="text-link" href="#your-first-15">The wisdom in the room · our inspiration <span aria-hidden="true">↓</span></a>
        </div>
        <figure className="wembley-feature-art">
          <Image src={`${campaignPath}/15-for-5.png`} width={1080} height={1350} alt="15 for 5. Fifteen seconds to choose, five minutes for you. One person can change a life. Theirs. Welcome to the Revolution." />
          <figcaption>Choose something that feels like you. No sign-up, purchase or obligation to share.</figcaption>
        </figure>
      </section>

      <section className="pilot-feature" id="your-first-15" aria-labelledby="first-fifteen-title">
        <div className="pilot-copy">
          <p className="eyebrow">PLAY IT FORWARD · A TRIBUTE TO WHOOPI GOLDBERG</p>
          <h2 id="first-fifteen-title">THE WISDOM<br /><em>IN THE ROOM.</em></h2>
          <p className="pilot-lede">You reach a certain age with your wits about you. What do you want to do with what you know?</p>
          <p>Whoopi Goldberg&apos;s Guinan sits at the center of the Enterprise&apos;s diplomacy without needing the captain&apos;s chair. People come to her when rank and protocol can&apos;t tell them what to do. She listens long enough to ask the question they&apos;ve missed.</p>
          <div className="pilot-actions">
            <a className="button primary" href="#what-we-leave-behind">WHAT WE LEAVE BEHIND <span aria-hidden="true">↓</span></a>
            <a className="button secondary" href="#start-with-15">OPTIONAL 15-MINUTE EXERCISE <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <article className="route-card" aria-labelledby="whoopi-psa-title">
          <p className="eyebrow">FROM THE ARCHIVE</p>
          <h3 id="whoopi-psa-title">Whoopi Goldberg on volunteering</h3>
          <div className="music-video-frame">
            <iframe
              src="https://www.youtube-nocookie.com/embed/6k1OmwCNLUQ"
              title="Archived volunteering public service announcement featuring Whoopi Goldberg"
              width={560}
              height={315}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allow="encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          </div>
          <p><a className="text-link" href="https://www.youtube.com/watch?v=6k1OmwCNLUQ">Watch the archived PSA on YouTube <span aria-hidden="true">↗</span></a></p>
          <p>The PSA asks people to give time to others. Our 15-for-5 invitation and optional fifteen-minute exercise are separate, and you can try either without watching. No endorsement or affiliation is implied.</p>
          <h4>Welcome to the flip side.</h4>
          <p>One fan used his skills to preserve music television. Rediscover a decade with <a href="https://wantmymtv.org/">MTV Rewind</a>, then explore the people and craft behind the videos through <a href="https://radarchive.org/">RAD</a>.</p>
          <Link className="text-link" href="/field-notes/the-flip-side-of-mtv/#15-for-5">Try the cultural preservation 15 for 5 ↗</Link>
        </article>
      </section>

      <section className="route-stops" id="what-we-leave-behind" aria-labelledby="leave-behind-title">
        <p className="eyebrow">URBAN ALIEN ADVENTURES · ORIGINAL STORY CONCEPT</p>
        <h2 id="leave-behind-title">WHAT WE<br /><em>LEAVE BEHIND.</em></h2>
        <div className="route-cards route-cards-balanced">
          <article className="route-card">
            <h3>The Last Queen sends her daughter home</h3>
            <p>The off-world company calls it redevelopment. The people who live there call it home. Jocinda, the Last Queen, has spent a lifetime at the negotiating table. She sends her daughter to a home the girl has never known, not to take back the throne, but to listen to the people who are still there.</p>
            <p>In <cite>The Legend of Lady Violet and Sébastien</cite>, a missing page puts a choice in their hands: finish the story as it was handed down, or leave room for the people who have to live with what comes next. The Queen can send her daughter a way through. She can&apos;t choose what home will mean to her.</p>
            <p className="disclaimer">Original story concept. Guinan is a point of reference, not a character in this world; no casting or crossover is implied.</p>
          </article>
          <article className="route-card" id="start-with-15">
            <h3>Start with 15. Schedule 5.</h3>
            <p>Put fifteen minutes toward something you choose. Pass on a trick you learned the hard way, make a first move on a story, or write down what would make an entrance easier to find. Take five minutes later to see what changed, or be done for today.</p>
            <div className="pilot-actions">
              <Link className="button primary" href="/adventure/#make-an-adventure">BUILD YOUR OWN ADVENTURE <span aria-hidden="true">↗</span></Link>
            </div>
            <p className="disclaimer">Try it manually today. PIXIE&apos;s action card and scheduling are still in development. No membership, purchase, or volunteering required.</p>
          </article>
        </div>
        <div className="route-note">
          <details>
            <summary>Behind the story: Uhura, Guinan, Terry, and Comic Relief</summary>
            <p><a href="https://www.startrek.com/news/star-trek-magazine-31-preview">Nichelle Nichols&apos; Uhura</a> was a Starfleet communications officer whose expertise took her from interpreting signals to the helm and, in one crisis, command. <a href="https://www.nasa.gov/history/55-years-ago-star-trek-debuts-begins-an-enduring-relationship-with-nasa/">NASA hired Nichols to encourage women and minorities to apply to its astronaut corps.</a> The part made something visible; the real invitation made it possible to take a step.</p>
            <p>Seeing Nichols as Uhura helped inspire Goldberg to pursue <cite>Star Trek: The Next Generation</cite>. <a href="https://www.startrek.com/news/listening-to-the-universe-the-el-aurians">Gene Roddenberry rewrote Guinan for her.</a> In Penny Marshall&apos;s <a href="https://www.loc.gov/item/prn-14-148/packard-campus-september-films/2014-08-18/"><cite>Jumpin&apos; Jack Flash</cite></a>, Goldberg is Terry, the bank worker who decides what to do with a cryptic computer message. The Library of Congress identifies the film as an early example of online communication driving the plot. The machine isn&apos;t the source of Terry&apos;s judgment.</p>
            <p>Through <a href="https://www.comicrelief.org/press/comic-relief-us-hosts-comic-relief-live-a-star-studded-evening-of-laughter-music-and-entertainment-for-good">Comic Relief US</a>, Goldberg, Billy Crystal and Robin Williams turned the attention their comedy earned into support for people experiencing homelessness.</p>
          </details>
          <details>
            <summary>Who gets to decide: Neytiri and Chani</summary>
            <p>Zoë Saldaña brings her own reading to <a href="https://www.startrek.com/en-un/news/zen-of-zoe-saldana-kelvin-uhura">Uhura in the Kelvin films</a>; as <a href="https://www.avatar.com/movies/avatar/">Neytiri in <cite>Avatar</cite></a>, she knows Pandora when a stranger arrives. Zendaya&apos;s Chani knows Arrakis in <a href="https://www.legendary.com/film/dune-part-two/"><cite>Dune: Part Two</cite></a> and doesn&apos;t hand her judgment over to a prophecy. Each asks whose knowledge counts when an outsider becomes the center of the story.</p>
          </details>
          <details>
            <summary>What it would mean to give Storm her due</summary>
            <p>Halle Berry&apos;s Storm is a reminder that putting a Black woman on screen is not the same as giving her a say in the story. Director Matthew Vaughn <a href="https://www.youtube.com/watch?v=Y03YwrUyI3A">recalled</a> seeing a draft of <cite>X-Men: The Last Stand</cite> that gave Storm an opening scene he was told would be dropped after Berry signed. <a href="https://x.com/halleberry/status/1842631728877429190">Berry publicly thanked him for speaking up.</a> That is Vaughn&apos;s account, not an independently established finding. Our hope for <a href="https://thewaltdisneycompany.com/news/deadpool-and-wolverine-kevin-feige/">Kevin Feige and Marvel Studios</a>: if they invite Berry back, start by asking what she wants for Storm, and give her a meaningful creative role if she wants one. A cameo alone isn&apos;t the repair.</p>
          </details>
        </div>
      </section>

      <BandcampFridayEvent />

      <section className="pilot-feature" id="community-playtest" aria-labelledby="playtest-feature-title">
        <div className="pilot-copy">
          <p className="eyebrow">BREAK THIS BUILD 2027 · INAUGURAL PLAYTEST</p>
          <h2 id="playtest-feature-title">WANNA PLAY <em>DUET?</em></h2>
          <p className="pilot-lede">Learn to collaborate. Play together. Make a new connection.</p>
          <p>Discover why there are 50 Ways to Leave Another. Join the journey from our first externally facilitated playtest to community gatherings where players learn from one another.</p>
          <div className="pilot-actions"><Link className="button primary" href="/playtest/">EXPLORE THE PLAYTEST &amp; HOST A GATHERING ↗</Link><Link className="button secondary" href="/artists/token/">MORTIS BY CANDLELIGHT · FOR TOKEN ↗</Link></div>
        </div>
        <article className="route-card">
          <p className="eyebrow">FOUNDING STUDIO · GAMEXCEL</p>
          <h3>GameXcel.gg</h3>
          <p>GameXcel offered Loptr Lab its first complimentary studio playtest and results report. DUET is our chosen first game. Help us learn how real players collaborate and where we can improve accessibility.</p>
          <div className="hero-actions"><Link className="button primary" href="/playtest/">MEET GAMEXCEL &amp; LEARN MORE ↗</Link><a className="button secondary" href="https://gamexcel.gg/">GAMEXCEL.GG ↗</a></div>
          <p>Formal playtest dates and registration are not yet announced.</p>
        </article>
      </section>

      <section className="pilot-feature wembley-feature" id="pilot" aria-labelledby="pilot-title">
        <figure className="wembley-feature-art">
          <img src={`${process.env.GITHUB_PAGES ? "/pay-it-forward" : ""}/wolfs-gambit/road-to-wembley.webp`} alt="Original illustrated Road to Wembley fan adventure storyboard" loading="lazy" />
          <figcaption>Play It Forward · Original fan-adventure concept artwork</figcaption>
        </figure>
        <div className="pilot-copy">
          <p className="eyebrow">FEATURED PILOT · LIVE MUSIC × FAN ACCESS</p>
          <h2 id="pilot-title">REN DOES<br/><em>OVO WEMBLEY.</em></h2>
          <p className="pilot-lede">The first date sold out. A second has been added. Ren has dared his audience to make them book a third.</p>
          <p><a href="https://www.flavourmag.co.uk/ren-second-ovo-arena-wembley-show-24-april-2027/">“Dare you guys to make us book a third.”</a> Ren has also described a planned disability-access-only show, ideally free or at venue cost. Neither additional performance has a confirmed date. Our response: help show unmet demand and improve ticket access without putting pressure on the artist.</p>
          <div className="pilot-album-detail"><strong>27 MARCH 2027 · SOLD OUT</strong><span>24 April 2027 · second show · reported sold out</span><a className="text-link" href="https://renmakesmerch.com/pages/live-shows">Official status &amp; authorized ticket updates ↗</a></div>
          <div className="pilot-actions"><Link className="button primary" href="/tour-resilience/london/#wembley-ticket-access">WEMBLEY · TICKETS &amp; ACCESS ↗</Link><Link className="button secondary" href="/tour-resilience/london/#accessible-show">ACCESSIBLE SHOW OUTLOOK ↗</Link><Link className="button secondary" href="/tour-resilience/london/#road-to-wembley">PLAY THE ROAD TO WEMBLEY ↗</Link><Link className="button secondary" href="/press/#ren">PRESS &amp; MEDIA ↗</Link></div>
          <p className="disclaimer">Independent audience initiative. No ticket availability, third date or disability-access-only show booking confirmed. Artist wellbeing, venue capacity, production feasibility and artist consent come first.</p>
        </div>
      </section>

      <section className="music-feature-home" id="next-track" aria-labelledby="music-feature-title">
        <div className="music-feature-copy">
          <p className="eyebrow">FEATURED COLLABORATION · MUSIC STORY</p>
          <h2 id="music-feature-title">VOILÀ × NOT A TOY<br/><em>DEVOUR.</em></h2>
          <p>A theatrical lyric film inspired by sirens, mythology, and the pull of the deep. Start with the collaboration, then explore both artists&apos; catalogs and the shared 2026 tour.</p>
          <div className="hero-actions"><Link className="button primary" href="/music/devour/">WATCH · EXPLORE · LISTEN ↗</Link><Link className="button secondary" href="/radio/">MAKE YOUR WEEKLY RADIO SHOW ↗</Link></div>
        </div>
        <div className="music-feature-art">
          <a href="https://youtu.be/QS9RtfARHBc" target="_blank" rel="noreferrer" aria-label="Watch the Devour lyric film on YouTube">
            <img src="https://img.youtube.com/vi/QS9RtfARHBc/hqdefault.jpg" alt="Devour theatrical lyric film thumbnail" loading="lazy"/>
          </a>
        </div>
      </section>

      <ArtistOutlook />

      <section className="section artist-pathways" id="tour" aria-labelledby="artist-pathways-title">
        <p className="eyebrow">ARTIST ADVENTURES · 2026 → 2027</p>
        <h2 id="artist-pathways-title">FOLLOW THE<br/><em>ARTISTS.</em></h2>
        <p className="artist-pathways-intro">Nine artist journeys, one independent discovery experience. Follow the music, revisit the milestones and choose a story, listening route or existing fan adventure. Not every artist has a standalone game or confirmed tour date.</p>
        <div className="route-cards campaign-artist-grid" id="artist-adventure-grid">
          <article className="route-card artist-pathway-card" id="artist-path-ren"><h3>Ren</h3><p>Road to Wembley, the third-show challenge, accessibility and the free Wolf’s Gambit adventure.</p><div className="artist-pathway-actions"><Link className="button secondary" href="/tour-resilience/london/">ROAD TO WEMBLEY ↗</Link><Link className="text-link" href="/press/#ren">Press &amp; media ↗</Link></div></article>
          <article className="route-card artist-pathway-card" id="artist-path-skinner-brothers"><h3>The Skinner Brothers</h3><p>Follow Sick Sick Soul, the grassroots catalog and the original music-led discovery pilot.</p><div className="artist-pathway-actions"><Link className="button secondary" href="/every-day/#pilots">SICK SICK SOUL PILOT ↗</Link><Link className="text-link" href="/field-notes/the-art-of-staying-independent/">Independent artist research ↗</Link><Link className="text-link" href="/field-notes/the-audience-makes-the-difference/">Community &amp; autism fundraising ↗</Link></div></article>
          <article className="route-card artist-pathway-card" id="artist-path-not-a-toy"><h3>NOT A TOY</h3><p>FILTHY YUCK!, interactive adventures, remaining US dates and the Moonbloom archive.</p><div className="artist-pathway-actions"><Link className="button secondary" href="/artists/not-a-toy/">ARTIST ADVENTURE ↗</Link><Link className="text-link" href="/artists/not-a-toy/#press">Interviews &amp; reviews ↗</Link><Link className="text-link" href="/artists/not-a-toy/#toy-factoury">The Toy Factoury ↗</Link></div></article>
          <article className="route-card artist-pathway-card" id="artist-path-voila"><h3>VOILÀ</h3><p>Music meets magic: DEVOUR, the shared tour history and the duo’s next chapter.</p><div className="artist-pathway-actions"><Link className="button secondary" href="/artists/not-a-toy/#voila">VOILÀ OUTLOOK ↗</Link><Link className="text-link" href="/music/devour/">DEVOUR collaboration ↗</Link></div></article>
          <article className="route-card artist-pathway-card" id="artist-path-chris-webby"><h3>Chris Webby / Inpatient</h3><p>Explore Asylum, the independent listening routes and the distinction between the music and our original game.</p><div className="artist-pathway-actions"><Link className="button secondary" href="/adventure/atlas/#ren-path">MUSIC &amp; STORY NETWORK ↗</Link><Link className="text-link" href="/field-notes/the-art-of-staying-independent/">Webby’s World &amp; artist research ↗</Link></div></article>
          <article className="route-card artist-pathway-card" id="artist-path-token"><h3>Token</h3><p>Mortis by Candlelight — a personal dedication about remembrance, mentorship and carrying knowledge forward.</p><div className="artist-pathway-actions"><Link className="button secondary" href="/artists/token/">MORTIS BY CANDLELIGHT ↗</Link><Link className="text-link" href="/field-notes/keeping-a-promise/">Keeping a Promise ↗</Link><Link className="text-link" href="/press/#token">Soundtrack &amp; media research ↗</Link></div></article>
          <article className="route-card artist-pathway-card" id="artist-path-lily-fangz"><h3>Lily Fangz</h3><p>Wordsmith, independent catalog and HALFWAYHOUSE with Ren and Chris Webby. Follow the language from puzzle to verse.</p><div className="artist-pathway-actions"><Link className="button secondary" href="/artists/lily-fangz/">THE WORDSMITH ↗</Link><a className="text-link" href="https://lilyfangz.bandcamp.com/music">Bandcamp ↗</a></div></article>
          <article className="route-card artist-pathway-card" id="artist-path-santa-salut"><h3>Santa Salut</h3><p>Multilingual hip-hop, equality and cross-cultural cypher collaboration.</p><div className="artist-pathway-actions"><Link className="button secondary" href="/artists/santa-salut/">ARTIST ADVENTURE ↗</Link><Link className="text-link" href="/press/#art-with-purpose">Art with Purpose ↗</Link></div></article>
          <article className="route-card artist-pathway-card" id="artist-path-sofia-isella"><h3>SOFIA ISELLA</h3><p>Poetry, dark alternative pop and questions of autonomy and social conditioning.</p><div className="artist-pathway-actions"><Link className="button secondary" href="/artists/sofia-isella/">ARTIST ADVENTURE ↗</Link><Link className="text-link" href="/press/#art-with-purpose">Art with Purpose ↗</Link></div></article>
        </div>
      </section>

      <section className="section discovery" id="discover">
        <p className="eyebrow">THE NEXT TRACK IS OUT THERE</p>
        <h2>PASS IT ON.</h2>
        <p>Listen beyond your usual rotation. Discover independent artists. Share a sound that moved you. Buying music is always optional; discovery is the adventure.</p>
        <div className="discovery-prompt">
          <span>YOUR FIRST QUEST</span>
          <strong>Find a song from an artist you have never heard before.</strong>
          <p>What surprised you? What will you remember?</p>
          <a href="https://bandcamp.com/" target="_blank" rel="noreferrer" className="bandcamp-brand-link"><span className="bandcamp-mark" aria-hidden="true">bc</span><span className="bandcamp-wordmark">Bandcamp</span><span className="bandcamp-link-label">EXPLORE MUSIC ↗</span></a>
        </div>
      </section>

      <SiteDirectoryFooter tagline="ACCESSIBLE · SELF-PACED · FAN-LED" />
    </main>
  );
}
