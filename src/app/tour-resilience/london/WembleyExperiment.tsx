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
          <h3>Two confirmed dates. Ren has challenged fans to make a third happen.</h3>
          <p>Second-show sellout reported to Play It Forward by Dominique on 15 December 2026; not independently reverified here. Follow official artist and venue announcements for show and accessibility updates. We do not recommend resellers. No third date or separate disability-access-only show booking is confirmed here.</p>
          <ul>
            <li><strong><time dateTime="2027-03-27">27 March 2027</time> · sold out.</strong> <a href="https://www.ovoarena.co.uk/events/detail/ren">Venue listing</a> · <a href="https://www.aegpresents.co.uk/ren-waiting-list/">Official AEG waiting list</a>.</li>
            <li><strong><time dateTime="2027-04-24">24 April 2027</time> · second show · reported sold out.</strong> Official show information: <a href="https://www.ovoarena.co.uk/events/detail/ren-1">Venue listing</a>. This is not a purchase or resale recommendation.</li>
            <li><strong>Accessible tickets:</strong> the official artist page directs accessible purchases to AXS and describes Nimbus Access Card / free Digital Access Pass registration. <a href="https://www.ovoarena.co.uk/your-visit/accessibility/nimbus-access-card">Access pass information</a> · venue accessibility advice: 020 8782 5629.</li>
          </ul>
          <details><summary>Ren&apos;s original Wembley announcement</summary><p><a href={announcement}>Watch on YouTube ↗</a></p></details>
          <h4>Accept Ren&apos;s challenge constructively</h4><p>In his December 11 statement announcing the second performance, Ren challenged fans: <q>Dare you guys to make us book a third.</q> <a href="https://www.flavourmag.co.uk/ren-second-ovo-arena-wembley-show-24-april-2027/">Read the reported statement ↗</a>. The challenge is real; a third date is not confirmed.</p>
          <ol>
            <li>If you missed tickets, use the official promoter waiting list and follow official artist updates. This indicates interest, not a reservation or a third-date petition.</li>
            <li>If a queue, checkout or access process failed, record the date, provider, error and impact privately. Submit a single factual complaint through <a href="https://axssupportuk.axs.com/hc/en-gb/requests/new?ticket_form_id=584168">AXS support</a> or <a href="https://help.ticketmaster.co.uk/">Ticketmaster support</a>. Do not publish order numbers or disability documents.</li>
            <li>Respectfully ask the promoter and venue to assess unmet demand, accessible allocations and a possible third date, only if the artist and team consider it feasible. No repeated tagging, harassment or pressure on Ren to perform.</li>
            <li>Keep a no-ticket alternative: the independent free story and Minneapolis Plan B remain available; no concert stream or live booking is promised.</li>
          </ol>
          <p><strong>Suggested public comment:</strong> Challenge accepted. Thank you for adding April 24. Please review the queue and accessible ticket process, and assess unmet demand for a third show with Ren and the crew. Please also keep fans informed about the separate disability-access-only show.</p>
          <p>Fan reports are self-reported, not an audited failure rate or evidence of wrongdoing. <a href="https://www.reddit.com/r/ren/comments/1yi9whq/absolutely_devastated/">December 11 fan account</a>. <a href="https://renmakesmerch.com/en-us/pages/live-shows">Ren&apos;s official page</a> confirms the artist team does not directly handle ticket sales.</p>
          <p><Link className="text-link" href="/field-notes/who-speaks-for-the-audience/">Audience representation ↗</Link> · <Link className="text-link" href="/field-notes/when-the-audience-becomes-the-infrastructure/">Audience infrastructure ↗</Link> · <a href="https://made-sick.org/directory.html#resource-fanfair-alliance">Independent ticketing resources ↗</a></p>
        </article>
        <article className="route-card" id="accessible-show">
          <p className="eyebrow">ACCESS FOR FANS WHO CANNOT ATTEND LARGE CROWDS</p>
          <h3>Ren&apos;s proposed disability-access-only show</h3>
          <p>In a December 11 transcript supplied to Play It Forward, Ren described finding a venue for a disability-access-only show and trying to make it free or charge enough to cover the venue. A contemporaneous fan discussion also reports the plan. <a href="https://www.reddit.com/r/ren/comments/1yi9dju/a_plea_an_update_from_connor_on_soldout_wembley/">Community discussion ↗</a>.</p>
          <p>This is a separate proposed performance, not the same as accessible seating at Wembley. No venue, date, eligibility rules, ticket process or price have been confirmed. Follow Ren&apos;s official updates rather than registering with unofficial sellers or disclosing medical information publicly.</p>
          <p>Ren&apos;s reported account of chronic illness at the <a href="https://youtu.be/ja5ogUGVuV4">PolyBio Convergence Summit</a> provides context for why invisible disabilities and artist wellbeing belong in the access conversation. Our proposal is to involve disability-led accessibility reviewers and the venue team, without conditioning participation on a public diagnosis or pressuring Ren to add another performance. <Link href="/tour-resilience/#artist-health-access">Read the health-first access proposal ↗</Link>. The third Wembley date and this separate proposed performance must not be conflated.</p>
          <p>Fans can share general access needs and feedback privately through official channels, without pressure to disclose diagnoses or to attend. <a href="https://renmakesmerch.com/pages/live-shows">Official live updates ↗</a> · <a href="https://www.ovoarena.co.uk/visit-us/accessibility">Wembley accessibility ↗</a> · <a href="https://made-sick.org/directory.html#resource-attitude-is-everything">Independent accessibility feedback ↗</a>.</p>
        </article>
        <article className="route-card" id="ren-updates">
          <h3>From 2026 into 2027</h3><p>Ren entered 2026 with the Sick Sick Soul collaboration and released <a href="https://renmakesmusic.bandcamp.com/album/asylum">Asylum</a> with Chris Webby / Inpatient in 2026. <a href="https://rocksound.tv/news/ren-wins-the-visionary-artist-award-rock-sound-awards-2026">Rock Sound named him Visionary Artist of 2026</a>. Wembley&apos;s two announced shows are the next public milestone.</p><h4>Earlier fan recap · unconfirmed plans</h4>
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
