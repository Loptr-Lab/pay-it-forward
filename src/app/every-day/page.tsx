import Link from "next/link";
import ThreadsEmbed from "./ThreadsEmbed";
import Breadcrumbs from "../components/Breadcrumbs";
import SiteDirectoryFooter from "../components/SiteDirectoryFooter";

export const metadata = {
  title: "Every Day · Connect, Play, Learn, Earn",
  description: "Find music-led adventures, community connections, accessible playtesting with GameXcel and practical fan opportunity pathways.",
  alternates: { canonical: "https://loptr-lab.github.io/pay-it-forward/every-day/" },
};

export default function EveryDayPage() {
  return <main className="experience-page every-day-page" id="main">
    <header className="experience-nav"><Link href="/" className="wordmark">PIF<span>✳</span></Link><nav aria-label="Play It Forward pathways"><Link href="/">Home</Link><Link href="/adventure/">Build an adventure</Link><Link href="/route/">Tour map</Link></nav></header>
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Every Day", href: "/every-day/" }]} />
    <section className="experience-hero">
      <h1>PLAY IT FORWARD <em>EVERY DAY.</em></h1>
      <p className="eyebrow">2027 · COMMUNITY FIRST</p>
      <p className="experience-lede">Find your people through music and play. Enjoy your hobby, learn something useful or explore ways to earn without losing the community you love.</p>
      <div className="hero-actions"><a className="button primary" href="#fan-opportunities">FIND YOUR PATH</a><a className="button secondary" href="#gamexcel-pilot">2027 PLAYTESTING OPPORTUNITY</a></div>
      <p className="disclaimer">Independent concept and testing. No artist, label, platform, or partner endorsement is implied.</p>
    </section>
    <nav className="every-day-jump" aria-label="On this page">
      <a href="#fan-opportunities">Connect, learn, earn</a><a href="#gamexcel-pilot">GameXcel playtesting</a><a href="#fans">Play a story</a><a href="#pilots">Follow the music</a><a href="#challenge">Try a creative challenge</a><a href="#makers">How it is made</a>
    </nav>
    <section className="quest-intro compact-section every-day-pathways" id="fan-opportunities" aria-labelledby="fan-opportunities-title">
      <p className="eyebrow">FROM FANDOM TO OPPORTUNITY</p>
      <h2 id="fan-opportunities-title">Your community. Your choice.</h2>
      <p>Keep your friendships and professional relationships independent of any single employer. You do not need to monetize a hobby, buy access or prove productivity to belong. Choose any of these paths, or switch whenever you like.</p>
      <div className="route-cards">
        <article className="route-card"><p className="eyebrow">01 · CONNECT</p><h3>Find your people</h3><p>Discover artists, join a listening group or explore a story at home. Free and remote participation matter just as much as showing up in person.</p><a className="button secondary" href="#fans">PLAY AND EXPLORE</a></article>
        <article className="route-card"><p className="eyebrow">02 · LEARN</p><h3>Build practical skills</h3><p>Learn to test games, give useful feedback, create accessible content and keep permission-cleared portfolio evidence.</p><a className="button secondary" href="#gamexcel-pilot">EXPLORE PLAYTESTING</a></article>
        <article className="route-card"><p className="eyebrow">03 · EARN (OPTIONAL)</p><h3>Make support sustainable</h3><p>Explore small paid promotional briefs, venue research, merchandise assistance and event coordination. Agree scope, permissions, expenses and payment before work begins.</p><Link className="button secondary" href="/field-notes/the-audience-makes-the-difference/#rates">EXPLORE RATES &amp; AGREEMENTS</Link></article>
      </div>
      <aside className="every-day-feature" id="gamexcel-pilot" aria-labelledby="gamexcel-title">
        <p className="eyebrow">FEATURED PARTNER · GAMEXCEL</p>
        <h3 id="gamexcel-title">2027 Accessible Playtesting &amp; QA</h3>
        <p><strong>Pilot in preparation · registration not yet announced.</strong></p>
        <p>GameXcel has offered Loptr Lab a complimentary Founding Studio playtest and results report. The proposed first game is Veiled Dominion: DUET. Learn how to find accessibility barriers, document reproducible findings and turn lived experience into useful feedback. New testers, experienced players and people exploring a new career direction are welcome to learn.</p>
        <div className="hero-actions"><a className="button primary" href="https://loptrlab.com/training/tracks/accessible-playtesting-qa.html">START FREE TRAINING</a><a className="button secondary" href="https://gamexcel.gg/">EXPLORE GAMEXCEL</a></div>
        <p>Launch date, tester registration and compensation remain unconfirmed. The free studio playtest offer is not a promise of paid work or automatic tester acceptance.</p>
      </aside>
      <aside className="every-day-feature" aria-labelledby="audience-title">
        <p className="eyebrow">THE AUDIENCE MAKES THE DIFFERENCE</p>
        <h3 id="audience-title">The Skinner Brothers · community in action</h3>
        <p>Explore fan-led journalism, reported National Autistic Society fundraising and practical ways to support independent music while respecting artist rights. The guide includes suggested rates, written agreements, local venue hosting and an interactive event budget.</p>
        <Link className="button secondary" href="/field-notes/the-audience-makes-the-difference/">READ THE GUIDE &amp; TRY THE BUDGET</Link>
      </aside>
      <p className="disclaimer">Community participation is never conditional on work or charitable giving. No job, artist booking or additional partnership is promised.</p>
    </section>
    <section className="quest-intro compact-section" id="fans">
      <p className="eyebrow">PLAY · FREE EXPERIENCES</p><h2>Play an Ink adventure</h2><p>Choose a story and explore at your own pace. No ticket or purchase needed.</p>
      <div className="route-cards">
        <article className="route-card">
          <h3>The Yellow Door</h3>
          <p>Start in Inpatient Corridors. Your choices change what happens next, and the ending opens an optional path from the story to music and artist support.</p>
          <a className="button primary" href="https://ibloud.github.io/inpatient-corridors-review/interactive/yellow-door/docs/">PLAY THE YELLOW DOOR ↗</a>
        </article>
        <article className="route-card">
          <h3>The Exit Is Still Free</h3>
          <p>Start in Room #5 at the Wolf’s Tavern and follow a clue into the Obsidian Realm. Play at your own pace. No account or purchase required.</p>
          <Link className="button primary" href="/adventure/the-exit-is-still-free/">PLAY THE EXIT IS STILL FREE ↗</Link>
        </article>
        <article className="route-card">
          <h3>FILTHY YUCK!</h3>
          <p>Make a choice in an Ink-inspired comic and music story about creative agency.</p>
          <Link className="button secondary" href="/filthy-yuck/">PLAY FILTHY YUCK! ↗</Link>
        </article>
      </div>
    </section>
    <section className="quest-intro compact-section" id="pilots" aria-labelledby="music-pilots-title"><p className="eyebrow">DISCOVER · MUSIC &amp; ARTISTS</p><h2 id="music-pilots-title">Follow the music</h2><p>Explore the artists through existing music and story pilots, then choose how you want to support them.</p></section>
    <div className="adventure-info-row">
      <section className="quest-intro compact-section"><p className="eyebrow">PILOT 1 · MUSIC DISCOVERY → OPTIONAL SUPPORT</p><h2>Ren &amp; The Skinner Brothers<br/><em>SICK SICK SOUL (VOL. 1)</em></h2><p>The concept pilot uses the EP as a starting point for a listening journey. A fan can discover the music, choose where to listen, explore official artist links, and optionally continue toward artist merchandise. Listening, sharing, and buying are separate choices; no sales attribution is claimed.</p><div className="hero-actions"><a className="button primary" href="https://open.spotify.com/album/0ISO7wkMwNnepo80je1udA" target="_blank" rel="noreferrer">SPOTIFY ↗</a><a className="button secondary" href="https://music.apple.com/us/album/sick-sick-soul-vol-1-ep/1847428336" target="_blank" rel="noreferrer">APPLE MUSIC ↗</a><a className="button secondary" href="https://www.youtube.com/playlist?list=PLHbj3Gti2ieMLX14MIy5xvV0GPYMciUvz" target="_blank" rel="noreferrer">YOUTUBE ↗</a></div><p className="disclaimer">Independent creative experiment. Not an artist or label partnership announcement. The artists&apos; work and official links remain the source of truth.</p></section>
      <section className="quest-intro compact-section"><p className="eyebrow">ARTIST ADVENTURE · NOT A TOY</p><h2>Get Out <em>of the Maze.</em></h2><p>NOT A TOY&apos;s story is the next test case. Use the original public Threads record to map the premise, narrative beats, and audience context before building an interactive experience. The original post appears under How It’s Made.</p><p>Then test the fan path and production path side by side: a fan-facing experience that invites participation, and a developer-facing case study documenting how the experience was researched, prototyped, produced, and evaluated.</p><div className="hero-actions"><a className="button primary" href="https://notatoy.bandcamp.com/album/not-a-toy" target="_blank" rel="noreferrer">NOT A TOY · OFFICIAL BANDCAMP ↗</a><Link className="button secondary" href="/artists/not-a-toy/">2026–27 ARTIST ADVENTURE ↗</Link></div></section>
    </div>
    <section className="quest-intro compact-section" aria-labelledby="maze-follow-up"><p className="eyebrow">THE STORY · MORE OF THE PUBLIC RECORD</p><h2 id="maze-follow-up">FOLLOW THE THREAD.</h2><p>These original posts and the reporting below are context—not material we claim as our own. Explore the creator’s posts, then decide what resonates.</p><div className="hero-actions"><a className="button secondary" href="https://www.threads.com/@notatoy/post/Df45iBzAsEk?xmt=AQG0jD7TGbG-Gk-3sHiCydVmczEg1tXsMZKePx21W0JrCQ" target="_blank" rel="noreferrer">“SEND THIS TO YOUR MOTHER” · THREADS ↗</a><a className="button secondary" href="https://edm.com/lifestyle/women-over-40-raving-mental-health-benefits/" target="_blank" rel="noreferrer">RECEIPTS · EDM.COM ↗</a><a className="button secondary" href="https://www.threads.com/@notatoy/post/Df46uW2jyS0?xmt=AQG0jD7TGbG-Gk-3sHiCydVmczEg1tXsMZKePx21W0JrCQ" target="_blank" rel="noreferrer">“FAVORITE SONG?” · THREADS ↗</a></div></section>
    <section className="quest-intro compact-section">
      <h2>Are You Ready for 2027? Hello, Every Day.</h2>
      <p>Bandcamp Friday is a moment for direct support. December 4, 2026 has passed; <a href="https://daily.bandcamp.com/features/bandcamp-fridays">Bandcamp has announced eight 2027 dates</a>, beginning February 5. <Link href="/#artist-outlook-2027">Read our 2026 artist retrospective and 2027 outlook.</Link> Play It Forward explores how discovery, participation, and support can continue between promotional days. <Link href="/field-notes/the-art-of-staying-independent/">Explore the independent artist comparison.</Link></p>
    </section>
    <section className="quest-intro compact-section" id="challenge"><p className="eyebrow">THREE SMALL EXPERIMENTS · NO PURCHASE REQUIRED</p><h2>MAKE. OWN.<br/>PLAY IT FORWARD.</h2><p>Choose one experiment. Use what you already have. Document what changed. Share only if you want.</p></section>
    <section className="quest-grid">
      <article className="quest-card"><div className="quest-card-head"><span>01 · MAKE</span><span className="quest-number">01</span></div><h3>TURN WHAT YOU HAVE INTO SOMETHING NEW.</h3><p>Use footage, sketches, photos, demos, notes, or unfinished work you already own or have permission to use. Re-cut it, remix the idea, tell a different story, or make a tiny new thing.</p><div className="quest-prompt"><strong>Creative prompt</strong><span>What could you make in one hour without buying anything?</span></div></article>
      <article className="quest-card"><div className="quest-card-head"><span>02 · OWN</span><span className="quest-number">02</span></div><h3>KNOW WHAT YOU MADE—and WHAT YOU USED.</h3><p>Keep a simple record of original assets, collaborators, permissions, tools, prompts, and decisions. Make the ownership and provenance story clear before you publish, sell, or share.</p><div className="quest-prompt"><strong>Creative prompt</strong><span>Make a one-page “made by me / used by me / permission checked” note.</span></div></article>
      <article className="quest-card"><div className="quest-card-head"><span>03 · PLAY IT FORWARD</span><span className="quest-number">03</span></div><h3>PASS VALUE DIRECTLY.</h3><p>Recommend an independent artist, buy directly if you can, share an official link, trade skills, credit a collaborator, or help someone find an audience. No spending is required.</p><div className="quest-prompt"><strong>Creative prompt</strong><span>Who helped you make, learn, or discover something? Pass one useful thing forward.</span></div></article>
    </section>
    <section className="quest-intro compact-section"><p className="eyebrow">THE ECONOMICS CHECK</p><h2>WHO CAPTURES<br/>THE VALUE?</h2><p>Before and after your experiment, record time, money spent, output, reuse potential, audience response, and what you learned. Measure the difference rather than assuming.</p><div className="discovery-prompt"><span>YOUR FIVE-MINUTE REVIEW</span><strong>What did it cost? What did you make? Who owns it? Who benefited? What would you repeat?</strong></div></section>
    <section className="adventure-map-cta compact-section" id="makers"><div className="route-cards route-cards-balanced"><div><p className="eyebrow">OPTIONAL · DEVELOPERS, DESIGNERS &amp; PRODUCTION</p><h2>WANT TO SEE<br/><em>HOW IT&apos;S MADE?</em></h2><p>This pathway is for people interested in interactive narrative, Ink, web implementation, AI-assisted workflows, production, testing, instrumentation, and the design of audience journeys. Explore the prototypes, source, documentation, and learning resources—then adapt the techniques to your own project.</p><div className="hero-actions"><a className="button primary" href="https://loptr-lab.github.io/training/ai-engineering/applied-projects/play-it-forward/">AI ADVENTURE SCHOOL ↗</a><a className="button secondary" href="https://loptr-lab.github.io/training/ai-engineering/">AI ENGINEERING ↗</a></div><p>We will publish the pilot learnings, implementation notes, and production decisions as they are validated. This is a test—not a claim of proven conversion or revenue.</p><div className="discovery-prompt discovery-prompt-wide"><span>PRODUCTION PATH</span><strong>Brief → Prototype → Test → Learn → Iterate</strong></div></div><aside className="maze-source" aria-label="Original NOT A TOY Threads post"><p className="eyebrow">GET OUT OF THE MAZE · NOT A TOY</p><ThreadsEmbed url="https://www.threads.com/@notatoy/post/Df45C5rCDpq?xmt=AQG0jD7TGbG-Gk-3sHiCydVmczEg1tXsMZKePx21W0JrCQ" title="NOT A TOY Get Out of the Maze Threads post" /></aside></div></section>
    <section className="quest-intro compact-section"><details className="every-day-archive"><summary>Pilot history and production research</summary><p><strong>Featured 2027 pilot:</strong> <Link href="/tour-resilience/london/#wembley-ticket-access">Ren Does OVO Wembley</Link> — ticketing resilience, the third-show challenge and the free fan adventure. NOT A TOY continues through its <Link href="/artists/not-a-toy/">artist adventure hub</Link>.</p><p><strong>Pilot 1:</strong> Ren & The Skinner Brothers — <em>Sick Sick Soul (Vol. 1)</em>. Test a music-led discovery and support pathway around the archived December 4 Bandcamp Friday test window; no outcomes are claimed.</p><p><strong>Next phase:</strong> NOT A TOY — “Get Out of the Maze.” Use the story&apos;s public record on Threads as source material and test the next iteration in the next discovery cycle, informed by the archived December 4 test window. The story is not invented for the campaign; source posts and creator context should be linked as breadcrumbs.</p><p><strong>Tour phase:</strong> the NOT A TOY tour becomes a real-world fan adventure. A city can offer music discovery, local creative places, a show, and a FILTHY YUCK! comic/art/merch side quest. The first researched stop is Glasgow; other cities remain map-search discovery links until they are verified.</p><div className="hero-actions"><Link className="button primary" href="/route/">TOUR MAP ↗</Link></div><p className="disclaimer">GTA VI launched November 19, 2026. It is a cultural timing reference only—this independent fan experience is not affiliated with Rockstar Games, GTA, the artists, management, or venues.</p><p><a className="text-link" href="https://www.rockstargames.com/VI" target="_blank" rel="noreferrer">GTA VI · OFFICIAL RELEASE INFORMATION ↗</a></p></details></section>
    <SiteDirectoryFooter tagline="INDEPENDENT · ACCESSIBLE · SELF-PACED" />
  </main>;
}
