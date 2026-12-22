import { SITE_ORIGIN, definePageMetadata } from "@/lib/site-metadata";
import Link from "next/link";
import type { Metadata } from "next";
import LindyArchiveVideo from "../../components/LindyArchiveVideo";
import Breadcrumbs from "../../components/Breadcrumbs";
import SiteDirectoryFooter from "../../components/SiteDirectoryFooter";

const canonical = SITE_ORIGIN + "/adventure/the-clock-cant-dance/";
const description = "Violet’s self-paced Lindy Hop dance challenge: discover Harlem’s swing history, learn solo or partner steps, and create to The Clock Can't Dance.";
export const metadata: Metadata = definePageMetadata({
  title: "The Clock Can't Dance — Violet's Dance Challenge",
  description,
  alternates: { canonical },
  openGraph: { title: "The Clock Can't Dance · PLAY IT FORWARD", description, url: canonical, type: "website" },
});

const lessons = [
  { title: "Start with the pulse", body: "Learn the fundamentals with Temujin Gill and Wendy Steatham. Greenwich Dance also offers an audio-described version.", url: "https://greenwichdance.org.uk/whats-on/online-lindy-hop-tutorial-1-introduction-to-lindy-hop/", label: "Free introduction · audio-described option" },
  { title: "Find your six-count", body: "Explore rock step and triple-step rhythms at a comfortable pace before trying the full song.", url: "https://courses.ilindy.com/grounded-beginner-partnered", label: "iLindy beginner course information" },
  { title: "Dance without a partner", body: "Explore Big Apple solo jazz vocabulary, or choose one step and make a phrase of your own.", url: "https://greenwichdance.org.uk/digital-stage/lindy-hop-tutorial-3-the-big-apple-solo-moves/", label: "Big Apple solo moves tutorial" },
  { title: "Connect with a partner", body: "Explore lead and follow as a conversation. Ask first, respect boundaries, and keep the movement comfortable for both people.", url: "https://greenwichdance.org.uk/digital-stage/lindy-hop-tutorial-4-lead-follow-partner-work/", label: "Partner work tutorial" },
];

export default function DanceChallengePage() {
  return <main className="experience-page">
    <header className="experience-nav"><Link href="/" className="wordmark">PIF<span aria-hidden="true">✳</span></Link><nav aria-label="Visitor pathways"><Link href="/adventure/">Build an adventure</Link><Link href="/culture/">Culture</Link><Link href="/">Home</Link></nav></header>
    <Breadcrumbs items={[{label:"Home",href:"/"},{label:"Build Your Adventure",href:"/adventure/"},{label:"The Clock Can't Dance",href:"/adventure/the-clock-cant-dance/"}]} />
    <section className="experience-hero adventure-hero">
      <p className="eyebrow">PLAY IT FORWARD · VIOLET’S DANCE LAB</p>
      <h1>THE CLOCK<br/><em>CAN’T DANCE.</em></h1>
      <p className="experience-lede">The clock can’t dance. Every generation can.</p>
      <p>Imagine a young Violet making music just for the fun of it. Her playful song brings Harlem swing, loose hip-hop drum timing and neo-soul phrasing together. Now it is your turn to play with the rhythm.</p>
      <div className="hero-actions"><a className="button primary" href="https://suno.com/s/yg7MoOpjicLWIeix">LISTEN ON SUNO ↗</a><a className="button secondary" href="#learn">LEARN THE DANCE ↓</a><a className="button secondary" href="#challenge">TRY THE CHALLENGE ↓</a></div>
      <p>Track: <strong>The Clock Can&apos;t Dance</strong> · IBLoud_IVXX · AI-assisted music created with Suno. The published style specifies 132 BPM with half-time vocal phrasing. Playback is on Suno; no audio download or autoplay required.</p>
      <p className="disclaimer">An independent creative invitation from Play It Forward, connected to <a href="https://violet.daddyslittlemortis.com/">Violet’s Revenge</a>. No dance school, artist or foundation partnership is confirmed. No competition, entry fee or deadline.</p>
    </section>
    <section className="quest-intro compact-section" id="history" aria-labelledby="history-title">
      <p className="eyebrow">01 · KNOW THE ROOTS</p><h2 id="history-title">Harlem made the rhythm move</h2>
      <div className="lindy-history-grid"><div className="lindy-history-copy"><p>Lindy Hop grew from Black American social dance in Harlem in the late 1920s. At the Savoy Ballroom, opened in 1926, dancers improvised with jazz bands and developed a shared vocabulary. Frankie Manning, Norma Miller, Al Minns, Leon James, Ann Johnson and other dancers helped shape and spread the form.</p>
      <p>Whitey’s Lindy Hoppers brought it to the screen, including in <em>Hellzapoppin’</em> (1941). Although mainstream fashions shifted after the swing era, Black dancers and teachers including Mama Lu Parks sustained the tradition. Later generations learned from archival footage and living teachers; the dance is still practiced today.</p>
      <p>Revival means supporting the people who have kept the culture alive, not treating it as a rediscovered novelty. Learn the history, credit the dancers and pay educators when commissioning their work.</p>
      </div><LindyArchiveVideo /></div>
      <div className="hero-actions"><a className="button secondary" href="https://www.frankiemanningfoundation.org/archival-resources">HISTORY &amp; ARCHIVAL FILMS ↗</a><a className="button secondary" href="https://www.frankiemanningfoundation.org/archives-of-early-lindy-hop">ORIGINAL DANCERS &amp; FILM CLIPS ↗</a><a className="button secondary" href="https://blacklindyhoppersfund.org/our-mission">BLACK LINDY HOPPERS FUND ↗</a></div>
      <p><a href="https://swingdancehome.com/en/mama-lu-parks-history/">Read about Mama Lu Parks and preservation</a>.</p>
    </section>
    <section className="route-stops" id="learn" aria-labelledby="learn-title">
      <p className="eyebrow">02 · LEARN AT YOUR PACE</p><h2 id="learn-title">Find your feet</h2><p>Start with a gentle pulse and a short phrase. Practice without music or at a comfortable tempo before trying the recording. The 132 BPM track uses a steady intended dance pulse and loose percussion; listen for the bass and count the beat rather than chasing every drum accent.</p>
      <div className="route-cards route-cards-balanced">{lessons.map(lesson=><article className="route-card" key={lesson.title}><h3>{lesson.title}</h3><p>{lesson.body}</p><a className="quest-link" href={lesson.url}>{lesson.label} ↗</a></article>)}</div>
      <p><a href="https://ilindy.com/blog/how-to-work-on-your-lindy-hop-on-your-own/">More independent practice ideas from iLindy</a>. External lessons may have their own costs or access requirements.</p>
    </section>
    <section className="route-stops" id="challenge" aria-labelledby="challenge-title">
      <p className="eyebrow">03 · THE CLOCK CAN’T DANCE CHALLENGE</p><h2 id="challenge-title">Make the rhythm yours</h2>
      <p>Listen, learn one phrase, and improvise for 15–30 seconds if you feel like it. No scoring, filming or posting is required. The length is a suggestion, not a timer.</p>
      <div className="route-cards route-cards-balanced">
        <article className="route-card"><h3>Solo swing</h3><p>Choose a comfortable jazz step or simple weight shift. Repeat it, change the accent and add a little personality.</p></article>
        <article className="route-card"><h3>Partner conversation</h3><p>With a willing partner, try a basic rhythm and trade improvised responses. Skip aerials, lifts and tricks; learn those only in appropriate supervised settings.</p></article>
        <article className="route-card"><h3>Seated rhythm or listening</h3><p>Tap a finger, clap, move your shoulders, or mark the pulse in whatever way works for you. Listening and describing the groove count as participation, too. This is an invitation, not a certified adapted-dance lesson.</p></article>
        <article className="route-card"><h3>Producer’s corner</h3><p>Try contrasting a steady walking bass or swing ride with offset hip-hop percussion and relaxed vocals. Keep a clear beat so dancers can follow. Share your own notes or an original rhythmic interpretation.</p></article>
      </div>
      <p>Choose a safe space, stop when you wish, and respect other people&apos;s consent. If you choose to share a recording, credit the dance tradition and educators, obtain permission from everyone depicted, and confirm music and platform permissions first. No public location, diagnosis, contact information or account required here.</p>
      <p>Optional discovery tag: <strong>#TheClockCantDance</strong>. Sharing is not a submission or a requirement; no prize or repost is promised.</p>
    </section>
    <section className="quest-intro compact-section" id="community">
      <p className="eyebrow">04 · PASS IT FORWARD</p><h2>Keep a living tradition moving</h2>
      <div className="lindy-history-grid"><div className="lindy-history-copy"><p>Invite Black-led swing educators and musicians to teach, document oral histories and create contemporary choreography through separately agreed paid opportunities. For a possible Minneapolis pilot, explore <a href="https://www.uptownswing.net/classes">Uptown Swing classes</a>. Discover the <a href="https://blacklindyhoppersfund.org/">Black Lindy Hoppers Fund</a> and its work supporting dancers and community builders. No workshop, grant, paid brief or partnership is currently promised.</p>
      <p>Ask an older dancer what they learned from the music. Introduce someone younger to jazz. Credit the source, respect the culture, and let each generation bring its own expression.</p>
      </div><figure className="lindy-archive-video"><iframe className="campaign-suno-player" title="Listen to the Suno track" src="https://suno.com/embed/91373d3c-a210-4082-ae00-4f496a3da3ff" width="760" height="240" allow="autoplay; encrypted-media; fullscreen" allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" /><figcaption><a href="https://suno.com/song/91373d3c-a210-4082-ae00-4f496a3da3ff">Listen on Suno ↗</a></figcaption></figure></div>
      <div className="hero-actions"><Link className="button primary" href="/adventure/">CHOOSE ANOTHER ADVENTURE ↗</Link><Link className="button secondary" href="/every-day/#makers">EXPLORE THE MAKER PATH ↗</Link></div>
    </section>
    <SiteDirectoryFooter tagline="FAN-LED · ACCESSIBLE · SELF-PACED" />
  </main>;
}
