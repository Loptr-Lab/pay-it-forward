import { SITE_ORIGIN, definePageMetadata } from "@/lib/site-metadata";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Breadcrumbs from "../../components/Breadcrumbs";
import SiteDirectoryFooter from "../../components/SiteDirectoryFooter";

const site = SITE_ORIGIN;
const pageUrl = `${site}/music/learn-a-cover/`;
const renVideoSrc = `${process.env.GITHUB_PAGES ? "/pay-it-forward" : ""}/ren-learning-moment.mp4`;
const renVideoPoster = `${process.env.GITHUB_PAGES ? "/pay-it-forward" : ""}/ren-learning-moment-poster.jpg`;
const tutorialUrl = "https://www.youtube.com/watch?v=pZRI3tRsNOk";
const arrangementUrl = "https://whop.com/don-midi/prod_vrqRU0K4A2zFj/";
const synthesiaUrl = "https://synthesiagame.com/";
const synthesiaImportGuide = "https://www.synthesiagame.com/support/guide/addSongs";

export const metadata: Metadata = definePageMetadata({
  title: "Learn a Cover at Your Own Pace",
  description: "A beginner-friendly path from loving a song to learning a cover with Synthesia, authorized sheet music or MIDI, and room to make the performance your own.",
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Learn a Cover at Your Own Pace",
    description: "Choose a song that matters, work through one part at a time, and share your interpretation when you are ready.",
    url: pageUrl,
    type: "article",
    images: [{ url: `${site}/play-it-forward-trailer.jpg`, alt: "Play It Forward trailer artwork" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Learn a Cover at Your Own Pace",
    description: "Choose a song that matters, work through one part at a time, and share your interpretation when you are ready.",
    images: [`${site}/play-it-forward-trailer.jpg`],
  },
});

export default function LearnACoverPage() {
  return <main className="experience-page music-story-page learn-a-cover-page">
    <header className="experience-nav page-pathways">
      
      <nav aria-label="Page pathways">
        <Link href="/adventure/">Fan adventure</Link>
        <Link href="/#next-track">Music discovery</Link>
        <Link href="/route/">Tour map</Link>
      </nav>
    </header>

    <Breadcrumbs items={[
      { label: "Home", href: "/" },
      { label: "Music Discovery", href: "/#next-track" },
      { label: "Learn a Cover", href: pageUrl },
    ]} />

    <article className="music-cover-reading">
      <header className="music-story-hero music-cover-hero">
        <div className="music-cover-hero-copy">
          <p className="eyebrow">PLAY IT FORWARD · LEARN A COVER</p>
          <h1>SIT WITH IT.<br/><em>WORK IT OUT.</em></h1>
          <p className="experience-lede">Choose a song that means something to you. Learn one piece at a time. When you are ready, make the cover yours.</p>
          <p className="music-story-intro">You do not need to be an expert before you begin. A short clip of Ren working through a difficult piece offers a simple encouragement: musicians learn by listening, trying, and figuring things out too. This is our reading of the moment, not a formal Ren lesson or an endorsement of PLAY IT FORWARD.</p>
        </div>
        <figure className="music-cover-hero-video">
          <video controls playsInline preload="metadata" poster={renVideoPoster} aria-label="Ren works through a challenging guitar piece">
            <source src={renVideoSrc} type="video/mp4" />
            Your browser does not support embedded video. <a href={renVideoSrc}>Open the clip</a>.
          </video>
          <figcaption>“Had to sit down and figure this one out.” A brief line from the clip shared for this page. The encouragement is our interpretation; no endorsement is implied.</figcaption>
        </figure>
      </header>

      <section className="music-story-editorial music-cover-tutorial" id="rhythm-warmup" aria-labelledby="rhythm-warmup-title">
        <div className="music-cover-tutorial-copy">
          <p className="eyebrow">OPTIONAL · BEFORE YOU LEARN A COVER</p>
          <h2 id="rhythm-warmup-title">Find the beat with <em>Falling Motes.</em></h2>
          <p>Follow four original notes as they reach the hit line, or use Next note to step through them without timing. Play silently or with synthesized tones. This is a rhythm exercise, not a Ren recording or a cover arrangement.</p>
          <div className="hero-actions">
            <a className="button primary" href="https://ibloud.github.io/ren-tap-tap-revenge/lesson.html#mote-view">Try Falling Motes <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <figure className="music-cover-tutorial-media music-cover-gameplay">
          <Image src="/falling-motes-gameplay.png" alt="Two numbered motes travel down a three-lane tunnel. The yellow mote in lane one is close to the gold hit line." width={734} height={265} unoptimized />
          <figcaption className="music-story-caption">Falling Motes gameplay. The gold line is where you tap.</figcaption>
        </figure>
      </section>

      <section className="music-story-editorial music-cover-community" aria-labelledby="community-title">
        <p className="eyebrow">A COMMUNITY QUESTION · A PRACTICAL RESPONSE</p>
        <h2 id="community-title">START WITH<br/><em>WHAT MOVES YOU.</em></h2>
        <div className="music-cover-community-copy">
          <p>A recent discussion in <a href="https://www.reddit.com/r/ren/" target="_blank" rel="noreferrer">r/ren</a> asked how to approach vocal covers as a way to appreciate Ren’s music. One community reply suggested choosing a song with personal meaning and making it your own. That conversation is a qualitative sign of interest in cover guidance, not a measure of audience size or buying demand.</p>
        <p>So this page keeps the first step open: sing, play, follow a visualizer, or simply learn how the parts fit together. You can keep practicing privately; sharing is optional.</p>
        <blockquote>“Had to sit down and figure this one out.”</blockquote>
        <p className="music-story-caption">A brief line from the clip shared for this page. The encouragement here is our interpretation of that moment.</p>
          <div id="rhythm-adventures" aria-labelledby="rhythm-adventures-title">
            <h3 id="rhythm-adventures-title">Take rhythm into play</h3>
            <p>Try beat-assisted rooftop jumps in First Movement, or go straight to Quiet Beat for a calmer session with no score or timing requirement. Neither is required for learning a cover.</p>
            <div className="hero-actions">
              <a className="button secondary" href="https://ibloud.github.io/ren-rhapsody/play/">Play First Movement <span aria-hidden="true">↗</span></a>
              <a className="button secondary" href="https://ibloud.github.io/ren-rhapsody/quiet-beat/">Go straight to Quiet Beat <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <section id="handpan-warmup" aria-labelledby="handpan-warmup-title">
            <h3 id="handpan-warmup-title">Handpan warm-up: four beats, then a choice</h3>
            <p>For families and educators trying rhythm with kids with ADHD: offer one short round, without scoring or a speed goal. Let the child choose to listen, play, or take a break. They can try it with soft taps on their knees or a tabletop; no handpan purchase is needed.</p>
            <ol>
              <li>Use a spoken count or open <a href="https://ibloud.github.io/ren-rhapsody/quiet-beat/">Quiet Beat</a>, choose 48 BPM, and turn on Soft tone only if the child wants it. Leave the visual pulse off if movement is distracting.</li>
              <li>Model four light beats: left, right, left, right. On a handpan, touch and lift lightly so each note can ring. Let the child echo, tap their own pattern, or listen.</li>
              <li>Pause after one round. Ask whether to repeat, change the sound, or stop. You can do the entire round away from the screen.</li>
            </ol>
            <h4>Watch or play along</h4>
            <p><a href="https://www.youtube.com/shorts/opKfyTG54U0">Watch Ren try his handpan</a>. He publicly thanked <a href="https://www.meridianhandpans.co.uk/">Meridian Handpans</a>, the Bristol workshop founded by tuner Duncan Arnot.</p>
            <ul>
              <li><a href="https://www.youtube.com/watch?v=pimKOhFTRWA">Amy Naylor’s Beginner Groove</a>: our pick for a four-beat play-along. Watch just the first pattern, pause, and try it at your own pace.</li>
              <li><a href="https://www.youtube.com/watch?v=76B4ogWH77w">Making Meridian Handpans</a>: a two-minute look at how the workshop makes the instruments.</li>
            </ul>
            <p>For more, see <a href="https://www.meridianhandpans.co.uk/handpan-videos">Meridian’s performance videos</a> and its <a href="https://www.meridianhandpans.co.uk/handpan-academy-bristol">Handpan Academy</a>.</p>
            <p>Short instructions, a choice of how to participate, and breaks draw on <a href="https://www.cdc.gov/adhd/treatment/classroom.html">CDC classroom guidance for ADHD</a>. This is an optional music activity, not ADHD treatment. No affiliation or endorsement is implied.</p>
          </section>
        </div>
        <aside className="music-cover-johnson" aria-label="Johnson music learning">
          <Image src="https://ibloud.github.io/tarantula-clone-hero/assets/johnson.jpeg" alt="Johnson’s red rabbit emblem" width={180} height={180} unoptimized />
          <div className="music-story-links">
          <a href="https://ibloud.github.io/tarantula-clone-hero/tutor.html" target="_blank" rel="noreferrer">LEARN WITH JOHNSON ↗</a>
          <a href="https://ibloud.github.io/tarantula-clone-hero/#find-fit" target="_blank" rel="noreferrer">FIND YOUR FIT · PLAY, RECORD, CODE ↗</a>
          </div>
        </aside>
      </section>

      <section className="music-story-video music-cover-tutorial" aria-labelledby="tutorial-title">
        <div className="music-cover-tutorial-copy">
        <p className="eyebrow">A WORKING EXAMPLE · NOT A SPOKEN APP TUTORIAL</p>
        <h2 id="tutorial-title">DOOMSDAY HOLIDAY<br/><em>IN THE FALLING NOTES.</em></h2>
        <p>The Don Midi video turns “DOOMSDAY HOLIDAY” by NOT A TOY into a piano cover and karaoke-style visualizer. The falling bars show note timing and duration; the keyboard labels make the notes easier to follow. A C♯ minor loop anchors much of the arrangement while the melody and energy change between sections.</p>
        </div>
        <div className="music-cover-tutorial-media">
          <div className="music-video-frame">
          <iframe src="https://www.youtube-nocookie.com/embed/pZRI3tRsNOk" title="DOOMSDAY HOLIDAY by NOT A TOY — Don Midi piano cover, karaoke and visualizer" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
        </div>
        <p className="music-story-caption">Watch the original on YouTube: <a href={tutorialUrl} target="_blank" rel="noreferrer">DOOMSDAY HOLIDAY — NOT A TOY piano cover and visualizer ↗</a></p>
        </div>
      </section>

      <section className="music-story-editorial" aria-labelledby="practice-title">
        <p className="eyebrow">A SELF-PACED PRACTICE ROUTE</p>
        <h2 id="practice-title">ONE PART.<br/><em>THEN THE NEXT.</em></h2>
        <div className="music-story-themes">
          <section><h3>01 · LISTEN FIRST</h3><p>Choose a section you connect with. Notice the repeated pulse, the bass or chord pattern, and the melody. You can start with the chorus or any passage that feels manageable.</p></section>
          <section><h3>02 · GET A PLAYABLE ARRANGEMENT</h3><p>The Don Midi listing offers a printable score, editable MusicXML, and a multi-track MIDI with piano, vocal melody, and harmony. The files are sold by the arranger; PLAY IT FORWARD does not host them.</p></section>
          <section><h3>03 · OPEN IT IN SYNTHESIA</h3><p>Synthesia can use MIDI and MusicXML files. Import the file you obtained, then check how its parts are organized. If the piano hands are combined, Synthesia has a hand-splitting guide.</p></section>
          <section><h3>04 · PRACTICE YOUR WAY</h3><p>Slow the passage, work on one hand or part at a time, and repeat a short section. Use the vocal melody track as a listening guide, then sing separately with the score’s synced lyrics if that helps.</p></section>
        </div>
        <p className="music-story-visual-note"><strong>Make room for your version.</strong> A cover can keep the original mood or change the voice, tempo, instrumentation, or arrangement. Give credit to the song’s creators and the arranger, and check the sharing platform’s rules before you publish a performance.</p>
        <div className="music-story-links">
          <a href={arrangementUrl} target="_blank" rel="noreferrer">VIEW DON MIDI’S ARRANGEMENT ↗</a>
          <a href={synthesiaUrl} target="_blank" rel="noreferrer">SYNTHESIA · OFFICIAL SITE ↗</a>
          <a href={synthesiaImportGuide} target="_blank" rel="noreferrer">SYNTHESIA · ADDING SONGS GUIDE ↗</a>
        </div>
        <p className="music-story-caption">Buying an arrangement is optional. If you choose this one, your purchase goes through the creator’s listing. Product details and availability can change.</p>
      </section>

      <section className="music-story-collab" aria-labelledby="pathways-title">
        <p className="eyebrow">A DIFFERENT LEARNING PATH</p>
        <h2 id="pathways-title">FROM FAN<br/><em>TO COVER.</em></h2>
        <div className="music-cover-pathway">
          <div className="music-cover-pathway-copy">
            <p>Tarantula is a separate, song-focused learning project built around artist process and interactive practice. Start with Johnson to explore rhythm, vocal contrast or arrangement, then try the original music-and-code exercise. For keyboard practice, keep using the Synthesia route above with an authorized MIDI or MusicXML file. Each route is optional; no artist endorsement or automatic transfer between tools is implied.</p>
            <p><strong>Learn from the artist, too.</strong> Ren’s <a href="https://www.patreon.com/cw/renmakesmusic/membership" target="_blank" rel="noreferrer">SUPER DOOPER VIP PREMIUM TIER on Patreon</a> includes occasional music tutorials, Q&amp;As and archival demos. Membership is optional and supports his independent work. Johnson provides separate original practice exercises; it does not reproduce or provide access to paid Patreon material. Check Patreon for current prices and benefits.</p>
          </div>
          <figure className="music-cover-synthesia">
            <svg viewBox="0 0 280 150" role="img" aria-labelledby="synthesia-graphic-title" focusable="false">
              <title id="synthesia-graphic-title">Illustration of falling note bars approaching piano keys</title>
              <rect width="280" height="150" fill="#09090d"/>
              {Array.from({length: 9}, (_, i) => <path key={i} d={`M${i*35} 0V112`} stroke="#35323e" strokeWidth="1"/>)}
              <g fill="var(--lime)"><rect x="38" y="55" width="29" height="57" rx="3"/><rect x="143" y="18" width="29" height="46" rx="3"/><rect x="213" y="67" width="29" height="45" rx="3"/></g>
              <g fill="var(--accent)"><rect x="73" y="11" width="29" height="37" rx="3"/><rect x="178" y="44" width="29" height="58" rx="3"/></g>
              {Array.from({length:8},(_,i)=><rect key={i} x={i*35+.5} y="112" width="34" height="37" rx="1" fill="#f5f2ee" stroke="#35323e"/>)}
              {[0,1,3,4,5].map(i=><rect key={i} x={i*35+25} y="112" width="20" height="23" rx="1" fill="#15151d"/>)}
            </svg>
            <figcaption className="music-story-caption"><a href={synthesiaUrl} target="_blank" rel="noreferrer"><strong>Synthesia · keyboard practice ↗</strong></a><br/>Falling-note practice illustration, not an app screenshot. Use an authorized arrangement and practice at your own pace.</figcaption>
          </figure>
        </div>
        <div className="music-story-themes">
          <section><h3>LEARN</h3><p>Break a song into parts you can practice at your own pace.</p></section>
          <section><h3>MAKE</h3><p>Try a voice, instrument, or interpretation that feels like yours.</p></section>
          <section><h3>SHARE</h3><p>Invite covers and learning notes at any stage, without requiring a polished performance or public post.</p></section>
          <section><h3>PASS IT ON</h3><p>Link back to the original artist and the arrangement creator so each cover can introduce someone else to the music.</p></section>
        </div>
        <p className="music-story-visual-note">Cover education can help fans gather around a song and can create discovery for artists and arrangers. This is a community-building idea, not a promise of audience growth or income.</p>
        <div className="music-story-links">
          <Link href="/music/devour/">EXPLORE MORE MUSIC STORIES ↗</Link>
          <Link href="/adventure/">BUILD A FAN ADVENTURE ↗</Link>
          <a href="https://youtube.com/@notatoyofficial" target="_blank" rel="noreferrer">FIND NOT A TOY ON YOUTUBE ↗</a>
        </div>
      </section>
      <section className="music-story-editorial" id="behind-the-lens" aria-labelledby="behind-the-lens-title">
        <p className="eyebrow">A DIFFERENT CREATIVE ROLE · BEHIND THE LENS</p>
        <h2 id="behind-the-lens-title">SEE THE WORK.<br/><em>CREDIT THE MAKER.</em></h2>
        <p>Learning a song is not only about the person performing it. A photographer or videographer can help preserve the process and make the artist’s work easier to discover. We chose Joseph “Joe” Flack’s <em>Behind the Lens</em> interview with Black Pegasus (August 15, 2023) because it introduces the creative person behind the camera, rather than treating a credited photograph as anonymous promotion.</p>
        <p><a href="https://www.youtube.com/watch?v=rzDFb94G4mk">Watch the original Behind the Lens interview on Black Pegasus’s official YouTube channel ↗</a></p>
        <p>For the theme of reflection, <a href="https://www.nme.com/features/ren-interview-sick-boi-glastonbury-hi-ren-3514688">NME’s Sick Boi interview</a> identifies a mirror portrait of Ren credited to Joseph Flack. Follow the original publication; the image is not reproduced here without reuse clearance. The video shown above has its own source frame, not a Flack photo.</p>
        <p><a href="https://flackerzfotos.darkroom.com/">Explore Flackerzfotos’ own print gallery and contact route ↗</a> · <Link href="/field-notes/media-resources/#photography-credits">Photography credits and hiring pathways ↗</Link></p>
        <p className="music-story-caption">Independent educational reference; no affiliation, availability or booking is assumed.</p>
      </section>
    </article>
    <SiteDirectoryFooter />
  </main>;
}
