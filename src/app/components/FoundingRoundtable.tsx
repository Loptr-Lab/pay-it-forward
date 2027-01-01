import Image from "next/image";
import Link from "next/link";

const credits = [
  { title: "Story and spatial design", items: [
    { name: "ScreenWeaver", href: "https://www.screenweaver.ai/", role: "Script and storyboard production notes, scene decisions and visual continuity." },
    { name: "Intangible", href: "https://www.intangible.ai/", role: "Spatial grayboxes and GLB environment handoff; a local island model was viewed on an iPad." },
    { name: "Pexels", href: "https://www.pexels.com/", role: "Credited illustrative photography on the public Accelerator lesson." },
  ]},
  { title: "Playable prototypes", items: [
    { name: "Aura", href: "https://www.tryaura.dev/", role: "Browser-based playable Slices, asset import and iterative rules testing." },
    { name: "GameXcel", href: "https://gamexcel.gg/", role: "Complimentary Founding Studio Playtest Pass for up to 30 players and feedback tools. Hosted session pending." },
    { name: "Blender", href: "https://www.blender.org/", role: "Proposed asset cleanup and transfer." },
    { name: "UEFN", href: "https://dev.epicgames.com/documentation/en-us/fortnite/unreal-editor-for-fortnite-documentation", role: "Proposed island-editor handoff, with native engine implementation and import testing still ahead." },
  ]},
  { title: "Build and publish", items: [
    { name: "OpenAI ChatGPT & Codex", href: "https://openai.com/", role: "AI-assisted research, development, illustration and review under human creative direction." },
    { name: "GitHub", href: "https://github.com/", role: "Source control, pull requests, reproducible checks and GitHub Pages publication." },
    { name: "Vercel", href: "https://vercel.com/", role: "Review deployments and responsive web previews." },
  ]},
  { title: "Infrastructure and portability", items: [
    { name: "Railway", href: "https://railway.com/", role: "Companion hosting and recovery/export questions; the live upgrade remains separately gated." },
    { name: "Tangled", href: "https://tangled.org/", role: "AT Protocol source-control and mirror pathway; portability work in progress." },
    { name: "Sifa", href: "https://sifa.id/", role: "Proposed consent-based professional evidence interoperability, not a confirmed production integration." },
  ]},
  { title: "Learning and audio creation", items: [
    { name: "Loptr Lab Training", href: "https://loptrlab.com/training/", role: "Free skills practice, accessibility-first QA, portfolio evidence and independent-work lessons." },
    { name: "PIXIE Creator OS", href: "https://ibloud.github.io/pixie-creator-os/", role: "Creator-side workstation and local-first production workflow." },
    { name: "Citizen DJ", href: "https://citizen-dj.labs.loc.gov/", role: "Audio-source research and sampling education in the wider Creator OS workflow." },
    { name: "Suno", href: "https://suno.com/", role: "Original composition experiments; rights and license review applies to each asset, and no soundtrack is cleared merely through tool use." },
  ]},
  { title: "Community and distribution", items: [
    { name: "Streamplace", href: "https://stream.place/", role: "Proposed accessible discussion distribution; streaming remains subject to rehearsal and consent." },
    { name: "AARP Foundation", href: "https://www.aarp.org/aarp-foundation/", role: "The founder credits an invitation that helped catalyze her continued learning and personal reinvention; no endorsement or funding relationship implied." },
    { name: "Squarespace", href: "https://www.squarespace.com/", role: "Draft service offerings; sales and bookings remain disabled pending legal readiness." },
  ]},
];

export default function FoundingRoundtable() {
  return <>
    <section className="route-stops route-stops-compact" aria-labelledby="founding-roundtable">
      <p className="eyebrow">MORTIS BY CANDLELIGHT · GODS OF MAYHEM · PROPOSED INDUSTRY ROUNDTABLE</p>
      <h2 id="founding-roundtable">The game starts the conversation.</h2>
      <p>GameXcel’s Founding Studio gift gives us a chance to move from building in public to learning together. We plan to invite game developers, studio leaders, creators, accessibility specialists and product founders to experience our prototypes and discuss the decisions behind an independent creative world.</p>
      <div className="route-cards route-cards-balanced">
        <article className="route-card">
          <p className="eyebrow">THE WORKING TABLE · UP TO 30 PLAYERS</p>
          <h3>Play, evaluate, decide.</h3>
          <p>Our proposed window is late January or early February 2027. Date, player link, test build and participants are not confirmed. Seats will be curated around skills and perspectives, not reserved by buying anything.</p>
          <ol className="editorial-line-loose">
            <li>Experience a short, rights-safe playable prototype and note where it succeeds or fails.</li>
            <li>Discuss accessibility, production workflows, portable content, distribution and economics.</li>
            <li>Decide whether Kickstarter is appropriate now, whether the build needs revision, or whether to pause. Consider real costs, fulfillment and compensation.</li>
          </ol>
          <p>We will not harvest or share a contact list. Visitors choose whether to learn, play, follow a creator or engage GameXcel directly. Paid specialist work requires a separate written scope and fair compensation.</p>
        </article>
        <article className="route-card">
          <figure className="editorial-media-figure">
            <Image src="/images/mayhem-on-air-action-plan.webp" alt="Original Mayhem On Air artwork: Phuck Godfellow broadcasts from a retro radio booth. Poster text: Where’s the action plan?" width={1200} height={675} unoptimized />
            <figcaption>Original AI-assisted Loptr Lab artwork. <Link href="/field-notes/mayhem-on-air-action-plan/">Read the original Mayhem On Air field note.</Link></figcaption>
          </figure>
          <h3>Learn from the discussion.</h3>
          <p>We’re exploring a separately consented, captioned broadcast or recorded discussion for people learning to enter the games and creative-technology fields. Watching would not consume a GameXcel player seat. No live stream, registration, recording or appearance is confirmed.</p>
        </article>
      </div>
      <p className="route-note">No signup, purchase, automatic membership or obligation to participate. A public discussion will require a rights-cleared agenda, accessibility and host rehearsal, explicit consent and a confirmed production decision. A recording with captions and transcript is the fallback.</p>
      <div className="hero-actions"><a className="button primary" href="https://loptrlab.com/training/tracks/accessible-playtesting-qa.html">Explore the free QA learning pathway</a><a className="button secondary" href="https://loptrlab.com/training/phucks-accelerator.html">Build your own path in Phuck’s Accelerator</a></div>
    </section>
    <section className="route-stops route-stops-compact" aria-labelledby="portable-content">
      <p className="eyebrow">THE DESIGN QUESTION · PLAYER CHOICE</p>
      <h2 id="portable-content">Can the collection move with you?</h2>
      <div className="route-cards route-cards-balanced">
        <article className="route-card"><h3>Artist-approved skins and downloadable content</h3><p>Imagine players carrying a collection of original character skins, equipment and story add-ons into compatible experiences. The practical test is whether the asset format, game rules, accessibility, license and entitlement actually travel together. Buying an item does not automatically convey copyright, resale rights or cross-platform compatibility.</p><p><strong>Proof before promises:</strong> validate exports, imports, permissions, device handling, lossless recovery and clear ownership records using original neutral test assets.</p></article>
        <article className="route-card"><h3>From digital collection to real-world product</h3><p>Independent artists need a direct relationship with their audiences; makers need a viable product and fulfillment plan. <a href="https://even.biz/">EVEN</a> represents a direct-to-fan commerce model, and <a href="https://bumpboxx.com/">Bumpboxx</a> demonstrates music-led collectible hardware. We have invited their perspectives, not agreed to an integration, device order, revenue share or artist endorsement.</p><p><a href="https://www.kickstarter.com/">Kickstarter</a> is a proposed crowdfunding route. Our review must establish demand, cost, safety, rights, production readiness and realistic delivery before asking anyone to pledge.</p></article>
      </div>
    </section>
    <section className="route-stops route-stops-compact" aria-labelledby="build-credits">
      <p className="eyebrow">CREDITS · THANK YOU TO THE PEOPLE BUILDING THE TOOLS</p>
      <h2 id="build-credits">How we got here.</h2>
      <p>Dominique Devereaux and Loptr Lab direct the project and its creative decisions. We use existing tools wherever they help us learn, build, test and publish. We owe their product teams a clear account of what their work made possible. These are use-case acknowledgments, not a sponsor or attendee list.</p>
      <div className="route-cards">
        {credits.map(group => <article className="route-card" key={group.title}><h3>{group.title}</h3>{group.items.map(item => <p key={item.name}><strong><a href={item.href}>{item.name}</a></strong>: {item.role}</p>)}</article>)}
      </div>
      <p className="route-note">Additional invitations include the <a href="https://aifilmmakersdirectory.com/">AI Filmmakers Directory</a>, <a href="https://www.womeningames.org/">Women in Games</a> and <a href="https://www.2dcon.net/">2D Con</a>. <a href="https://www.nomadico.io/">Nomadico</a> is an exploratory remote community demonstration, separate from the curated industry seats. No attendance or partnership is confirmed.</p>
      <p>Follow the work, not the hype: <Link href="/creator-readiness/">Creator Readiness and the free gift kit</Link> · <Link href="/disclosures/">Project and AI disclosure</Link> · <a href="https://duet.loptrlab.com/break/community-host-kit.html">Community host kit</a>.</p>
    </section>
  </>;
}
