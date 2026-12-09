import Image from "next/image";
import Link from "next/link";

const assetBase = process.env.GITHUB_PAGES ? "/pay-it-forward" : "";
const announcement = "https://www.youtube.com/watch?v=nzUqnJb5Xaw";
const twitch = "https://www.twitch.tv/renmakestwitch";

export default function WembleyExperiment() {
  return (
    <section className="route-stops wolfs-gambit-wembley" id="road-to-wembley" aria-labelledby="wembley-title">
      <p className="eyebrow">Latest experiment</p>
      <h2 id="wembley-title">The Road to Wembley</h2>
      <div className="route-cards route-cards-balanced">
        <article className="route-card">
          <h3>A new Wolf&apos;s Gambit</h3>
          <p>Start in London, from another city or at home. Room #5 and the private garden belong to the original travel account, not a booking requirement. PIXIE’s illustrated clue carries the same fictional mark to any location. No physical sigil has been planted at the tavern.</p>
          <p>Choose the free branching story, or try the separate playable interoperability demo.</p>
          <p><Link className="button primary" href="/adventure/the-exit-is-still-free/">Begin The Exit Is Still Free ↗</Link></p>
          <p>Not travelling to London? Explore the proposed Minneapolis local experience, with an optional concert screening only if licensed. No event or broadcast is confirmed.</p>
          <p><Link className="text-link" href="/tour-resilience/#minneapolis-pilot">Explore Plan B: Minneapolis ↗</Link></p>
          <p><a className="text-link" href="https://violet.daddyslittlemortis.com/review/wolfs-gambit/">Play the interoperability demo ↗</a></p>
          <p><a className="text-link" href="https://github.com/ibloud/violets-revenge/tree/main/review/wolfs-gambit">View the demo source on GitHub ↗</a></p>
        </article>
        <figure className="wembley-storyboard">
          <Image
            src={`${assetBase}/wolfs-gambit/road-to-wembley.webp`}
            width={960}
            height={1021}
            alt="Four illustrated panels show a traveler arriving in London, finding a note under a chess knight at the tavern, opening the fictional Room 5 garden map and meeting a friend outside Wembley Arena."
          />
          <figcaption>Original storyboard for one possible route. The illustrated garden map is part of the story.</figcaption>
        </figure>
        <article className="route-card">
          <h3>Ren at OVO Arena Wembley</h3>
          <p><time dateTime="2027-03-27">Saturday, 27 March 2027</time>. The venue lists doors at <time dateTime="18:30">18:30</time> local time. This is an independent fan companion.</p>
          <details>
            <summary>Play Ren&apos;s Wembley announcement</summary>
            <div className="music-video-frame">
              <iframe
                src="https://www.youtube-nocookie.com/embed/nzUqnJb5Xaw"
                title="Ren’s official Wembley announcement"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </details>
          <ul>
            <li><a href={announcement}>Open the official announcement on YouTube</a></li>
            <li><a href="https://www.facebook.com/share/1A5PEJQj44/">Play It Forward — Facebook concert announcement</a></li>
            <li><a href="https://www.ovoarena.co.uk/events/detail/ren">Venue listing and tickets</a></li>
            <li><a href="https://renmakesmerch.com/pages/live-shows">Ren&apos;s official show and ticket updates</a></li>
            <li><a href="https://www.ovoarena.co.uk/visit-us/accessibility">OVO Arena Wembley accessibility information</a></li>
            <li><a href="https://tfl.gov.uk/plan-a-journey/">Plan your journey with TfL</a></li>
          </ul>
        </article>
        <article className="route-card" id="ren-updates">
          <h3>What to watch for from Ren</h3>
          <p>These leads come from a reader-supplied recap of the <a href="https://www.youtube.com/watch?v=ehmpKCnX10w"><cite>State of the Arts</cite> YouTube premiere</a> live chat dated <time dateTime="2026-12-03">3 December 2026</time>, shared with Play It Forward on 4 December. Check Ren&apos;s channels for confirmed dates or changes.</p>
          <ul>
            <li><strong>Week of 7 December.</strong> The recap mentions drops on Monday 7, Wednesday 9 and Friday 11 December, and a planned Twitch appearance that week. No stream time was listed in the recap.</li>
            <li><strong><cite>Slaughterhouse</cite>.</strong> A track was mentioned for before the end of 2026, followed by more singles in 2027 and a possible summer album.</li>
            <li><strong><cite>State of the Arts</cite> EP and The Big Push.</strong> The recap mentioned six or eight tracks for the EP, with the count still undecided. The recap mentioned Big Push singles ahead of its album, with the album expected after <cite>Slaughterhouse</cite>.</li>
          </ul>
          <p><a className="text-link" href={twitch}>Follow RenMakesTwitch for live streams ↗</a></p>
        </article>
      </div>
      <nav className="hero-actions" aria-label="Ren’s official social channels">
        <a className="button secondary" href="https://www.youtube.com/@RenMakesMusic">Ren on YouTube ↗</a>
        <a className="button secondary" href="https://www.instagram.com/renmakesmusic/">Ren on Instagram ↗</a>
        <a className="button secondary" href="https://www.facebook.com/renmakesmusic/">Ren on Facebook ↗</a>
        <a className="button secondary" href="https://www.tiktok.com/@renmakesmusic">Ren on TikTok ↗</a>
        <a className="button secondary" href="https://renmakesmusic.lnk.to/exploreYD">All official Ren channels ↗</a>
      </nav>
    </section>
  );
}
