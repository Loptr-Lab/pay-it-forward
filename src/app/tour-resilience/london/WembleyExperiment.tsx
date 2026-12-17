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
        <article className="route-card" id="wembley-ticket-access">
          <p className="eyebrow">REN DOES OVO WEMBLEY · TICKET ACCESS</p>
          <h3>Wembley hat-trick: challenge accepted.</h3>
          <p>Three performances confirmed and all three sold out, according to <a href="https://renmakesmerch.com/en-us/pages/live-shows">Ren&apos;s official live-show page</a>, checked <time dateTime="2026-12-17">17 December 2026</time>. The third announced date falls between the original two shows.</p>
          <ul>
            <li><strong><time dateTime="2027-03-27">27 March 2027</time> · sold out.</strong> <a href="https://www.ovoarena.co.uk/events/detail/ren">27 March venue listing</a>.</li>
            <li><strong><time dateTime="2027-04-17">17 April 2027</time> · sold out.</strong> Third announced performance. <a href="https://www.ovoarena.co.uk/events/detail/ren-2">17 April venue listing</a>.</li>
            <li><strong><time dateTime="2027-04-24">24 April 2027</time> · sold out.</strong> <a href="https://www.ovoarena.co.uk/events/detail/ren-1">24 April venue listing</a>.</li>
            <li><strong>Accessible tickets:</strong> the official artist page directs accessible purchases to AXS and describes Nimbus Access Card / free Digital Access Pass registration. <a href="https://www.ovoarena.co.uk/your-visit/accessibility/nimbus-access-card">Access pass information</a> · venue accessibility advice: <a href="tel:+442087825629">020 8782 5629</a>. Registration does not guarantee admission.</li>
          </ul>
          <p><a className="text-link" href="https://www.aegpresents.co.uk/ren-waiting-list/">Official AEG waiting-list page ↗</a> · <a className="text-link" href="https://renmakesmerch.com/en-us/pages/live-shows">Official show updates ↗</a>. Check directly for any future availability; no ticket is guaranteed. We do not recommend unauthorized sellers.</p>
          <details><summary>How the challenge began</summary><p>When the second performance was announced in December, Ren invited fans to demonstrate demand for a third. <a href="https://www.flavourmag.co.uk/ren-second-ovo-arena-wembley-show-24-april-2027/">Read the reported statement ↗</a>. <a href={announcement}>Watch the original Wembley announcement on YouTube ↗</a>.</p></details>
          <h4>What we do next matters</h4>
          <p>Celebrate the audience&apos;s collective response without treating an artist&apos;s health or time as an unlimited resource. Three sold-out shows demonstrate demand; they do not resolve the barriers faced by fans who could not obtain tickets or attend large crowds.</p>
          <ol>
            <li>If you missed tickets, follow official artist, venue and promoter updates. Do not commit to nonrefundable travel on the assumption that tickets will become available.</li>
            <li>If a queue, checkout or access process failed, record the date, provider, error and impact privately. Submit a factual complaint through <a href="https://axssupportuk.axs.com/hc/en-gb/requests/new?ticket_form_id=584168">AXS support</a> or <a href="https://help.ticketmaster.co.uk/">Ticketmaster support</a>. Do not publish order numbers or disability documents.</li>
            <li>Encourage the promoter and venue to improve accessible allocations and transparent booking processes. Support the separate proposed access-focused show without pressuring Ren or his crew to add performances.</li>
            <li>No ticket? <Link href="/adventure/the-exit-is-still-free/">Play the free adventure</Link>, <a href="#find-your-party">find your party</a> or explore <Link href="/tour-resilience/#minneapolis-pilot">Minneapolis Plan B</Link>. No concert stream or live event is confirmed.</li>
          </ol>
          <p><strong>Suggested public comment:</strong> Challenge accepted: three sold-out Wembley dates. Thank you, Ren and crew. Now let&apos;s make access, fair ticketing and artist wellbeing part of the achievement.</p>
          <p>Fan reports are self-reported, not an audited failure rate or evidence of wrongdoing. <a href="https://www.reddit.com/r/ren/comments/1yi9whq/absolutely_devastated/">December 11 fan account</a>. <a href="https://renmakesmerch.com/en-us/pages/live-shows">Ren&apos;s official page</a> confirms the artist team does not directly handle ticket sales.</p>
          <p><Link className="text-link" href="/field-notes/who-speaks-for-the-audience/">Audience representation ↗</Link> · <Link className="text-link" href="/field-notes/when-the-audience-becomes-the-infrastructure/">Audience infrastructure ↗</Link> · <a href="https://made-sick.org/directory.html#resource-fanfair-alliance">Independent ticketing resources ↗</a></p>
        </article>
        <article className="route-card" id="accessible-show">
          <p className="eyebrow">ACCESS FOR FANS WHO CANNOT ATTEND LARGE CROWDS</p>
          <h3>Ren&apos;s proposed disability-access-only show</h3>
          <p>In a December 11 transcript supplied to Play It Forward, Ren described finding a venue for a disability-access-only show and trying to make it free or charge enough to cover the venue. A contemporaneous fan discussion also reports the plan. <a href="https://www.reddit.com/r/ren/comments/1yi9dju/a_plea_an_update_from_connor_on_soldout_wembley/">Community discussion ↗</a>.</p>
          <p>This is a separate proposed performance, not the same as accessible seating at Wembley. No venue, date, eligibility rules, ticket process or price have been confirmed. Follow Ren&apos;s official updates rather than registering with unofficial sellers or disclosing medical information publicly.</p>
          <p>Ren&apos;s reported account of chronic illness at the <a href="https://youtu.be/ja5ogUGVuV4">PolyBio Convergence Summit</a> provides context for why invisible disabilities and artist wellbeing belong in the access conversation. Our proposal is to involve disability-led accessibility reviewers and the venue team, without conditioning participation on a public diagnosis or pressuring Ren to add another performance. <Link href="/tour-resilience/#artist-health-access">Read the health-first access proposal ↗</Link>. The three confirmed Wembley dates and this separate proposed performance must not be conflated.</p>
          <p>Fans can share general access needs and feedback privately through official channels, without pressure to disclose diagnoses or to attend. <a href="https://renmakesmerch.com/pages/live-shows">Official live updates ↗</a> · <a href="https://www.ovoarena.co.uk/accessibility">Wembley accessibility ↗</a> · <a href="https://made-sick.org/directory.html#resource-attitude-is-everything">Independent accessibility feedback ↗</a>.</p>
          <h4>Keep the music going</h4>
          <p>Whether or not you can attend Wembley, you can follow Ren&apos;s music and support his independent releases directly.</p>
          <div className="music-video-frame">
            <iframe
              src="https://www.youtube-nocookie.com/embed/SCiMWaFtmmo"
              title="Ren — featured video on YouTube"
              loading="lazy"
              allow="encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
          <p><a href="https://youtu.be/SCiMWaFtmmo?si=cm3X2s_AqF1EzSnt">Watch directly on YouTube ↗</a></p>
          <p>Follow the latest New York EP singles on Ren&apos;s Bandcamp and support the music between shows.</p>
          <p><a className="button primary" href="https://renmakesmusic.bandcamp.com/music">LISTEN &amp; SUPPORT ON BANDCAMP ↗</a></p>
        </article>
        <article className="route-card" id="ren-updates">
          <h3>From 2026 into 2027</h3><p>Ren entered 2026 with the Sick Sick Soul collaboration and released <a href="https://renmakesmusic.bandcamp.com/album/asylum">Asylum</a> with Chris Webby / Inpatient in 2026. <a href="https://rocksound.tv/news/ren-wins-the-visionary-artist-award-rock-sound-awards-2026">Rock Sound named him Visionary Artist of 2026</a>. Wembley&apos;s three sold-out performances are the next public milestone.</p><h4>Earlier fan recap · unconfirmed plans</h4>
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
