import { SITE_ORIGIN, definePageMetadata } from "@/lib/site-metadata";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import Image from "next/image";
import Breadcrumbs from "../../components/Breadcrumbs";
import Pilot from "./pilot";

export const metadata = definePageMetadata({
  alternates: { canonical: SITE_ORIGIN + "/adventure/the-exit-is-still-free/" },
  title: "The Exit Is Still Free",
  description: "Explore Room #5, a secret garden and a playable way to leave another in a free interactive story that requires no booking or purchase.",
});

export default function PilotPage() {
  const source = readFileSync(join(process.cwd(), "src/app/adventure/the-exit-is-still-free/pilot.ink"), "utf8");
  // This pilot uses Ink knots, text, and direct choice diverts. Read that subset
  // at build time so the static preview and the Ink source share the same script.
  const [entry, ...knots] = source.trim().split(/^=== (\w+) ===\n/gm);
  const start = entry.trim().match(/^-> (\w+)$/)?.[1];
  const scenes: Record<string, { title: string; text: string; choices: { label: string; next: string }[] }> = {};
  for (let i = 0; i < knots.length; i += 2) {
    const [title, text, ...lines] = knots[i + 1].trim().split("\n");
    const choices = lines.flatMap((line) => {
      if (line === "-> END") return [];
      const choice = line.match(/^\* \[(.+)\] -> (\w+)$/);
      if (!choice) throw new Error(`Unsupported pilot Ink line: ${line}`);
      return [{ label: choice[1], next: choice[2] }];
    });
    scenes[knots[i]] = { title, text, choices };
  }
  if (!start || !scenes[start] || Object.values(scenes).some((scene) => scene.choices.some(({ next }) => !scenes[next]))) {
    throw new Error("The pilot contains an unresolved Ink divert.");
  }

  return <main className="experience-page fy-page exit-adventure" id="adventure-top">
    <a className="exit-skip" href="#play-story">Skip to story choices</a>
    <header className="experience-nav exit-nav">
      <Link href="/" className="wordmark" aria-label="Play It Forward home">PIF<span aria-hidden="true">✳</span></Link>
      <nav aria-label="Adventure navigation">
        <Link href="/every-day/#fans">Choose a story</Link>
        <Link href="/adventure/atlas/" target="_blank" rel="noopener noreferrer">Adventure Atlas <span className="exit-nav-note">(new tab)</span></Link>
        <a href="https://ibloud.github.io/sitemap/" target="_blank" rel="noopener noreferrer">World map <span className="exit-nav-note">(new tab)</span></a>
        <Link href="/">Home</Link>
      </nav>
    </header>
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Every Day", href: "/every-day/" }, { label: "The Exit Is Still Free", href: "/adventure/the-exit-is-still-free/" }]} />
    <section className="fy-hero exit-hero" aria-labelledby="exit-title">
      <div className="exit-hero-copy">
        <p className="eyebrow">50 Ways to Leave Another · Play It Forward</p>
        <h1 id="exit-title">The Exit <em>Is Still Free</em></h1>
        <p className="experience-lede">A key, a secret garden and a choice. Follow the narrator’s field notes from Room #5, or take the illustrated clue. Decide when to leave.</p>
        <div className="exit-intro-actions"><a className="button primary" href="#play-story">Begin the adventure</a><Link className="button secondary" href="/tour-resilience/london/">London side quest</Link></div>
        <p className="fy-disclaimer">Interactive prototype · No booking, purchase, sign-in or venue access required.</p>
        <details className="exit-context"><summary>About the story and its real-world setting</summary>
          <p>Room #5 and the Secret Garden come from a real stay. The mark on the key, the sigil and the realm beyond it belong to the fictional treatment. Both the Room #5 key and PIXIE’s illustrated copy can open the same optional memory, The Exit Is Still Open. Neither the flashback nor the garden requires a booking, private access, or a real-world object. You can also miss the discovery entirely and move on to another adventure. Play the full route here, or use the London side quest to explore the area in person. No booking, purchase or venue access is needed to finish.</p>
        </details>
      </div>
      <figure className="exit-hero-flashback">
        <Image src={`${process.env.GITHUB_PAGES ? "/pay-it-forward" : ""}/wolfs-gambit/story-art/violet-audition.webp`} width={960} height={540} loading="eager" alt="Violet reaches for a coin at the audition table, beside a doorway marked HOME." />
        <figcaption>
          <strong>The Exit Is Still Open</strong>
          <p>An optional flashback at Wolf’s Tavern, inside this adventure.</p>
          <a className="button secondary" id="exit-open-flashback" href="?scene=wolf-sigil#play-story">Open the flashback</a>
        </figcaption>
      </figure>
    </section>
    <Pilot start={start} scenes={scenes} artworkSrc={`${process.env.GITHUB_PAGES ? "/pay-it-forward" : ""}/wolfs-gambit/road-to-wembley.webp`} />
    <section className="fy-story-wrap exit-references" aria-labelledby="exit-references-title">
      <h2 id="exit-references-title">Explore the references</h2>
      <details><summary>London travel and history (optional)</summary>
        <p>All clues are available in the text. These are ordinary public businesses, not participating puzzle sites. No booking, physical tokens, private access or purchases are needed. Check current transport, access and availability before travel.</p>
        <ul>
          <li>Fox &amp; Goose — <a href="https://www.foxandgoosehotel.co.uk/">hotel and history</a> · <a href="https://www.booking.com/hotel/gb/foxgoosehotel.html">Booking.com</a></li>
          <li>Drayton Court — <a href="https://www.draytoncourtlondon.co.uk/">hotel and history</a> · <a href="https://www.booking.com/hotel/gb/the-drayton-court.html">Booking.com</a></li>
          <li>Green Man — <a href="https://www.thegreenmanpubandhotel.london/">pub and hotel</a> · <a href="https://www.booking.com/hotel/gb/the-green-man-pub-and.html">Booking.com</a></li>
          <li><a href="https://historicengland.org.uk/">Historic England</a> · <a href="https://tfl.gov.uk/plan-a-journey/">TfL journey planner</a></li>
          <li><a href="https://www.ovoarena.co.uk/events/detail/ren">Official arena event</a> · <a href="https://www.facebook.com/share/1A5PEJQj44/">Our Facebook announcement</a></li>
        </ul>
      </details>
      <details><summary>Minneapolis real-world scenario (optional)</summary>
        <p>Explore the proposed independent local experience and the conditions for a licensed concert screening. This is a planning reference, not a playable story branch, confirmed event or requirement for finishing the adventure.</p>
        <p><Link className="text-link" href="/tour-resilience/#minneapolis-pilot">Explore Plan B: Minneapolis ↗</Link></p>
      </details>
      <details><summary>Music and design references (optional)</summary>
        <p>Independent fan concept, not an official ARG or a claim of affiliation. The 2023 Money Game ARG informs the original puzzle structure. Slaughterhouse, Dead Wax and Secret Garden Party are listening or research leads, not official instructions. No lyrics or film footage are reproduced.</p>
        <ul><li><a href="https://www.youtube.com/@RenMakesMusic">Ren’s official channel</a></li><li><a href="https://www.atlasobscura.com/articles/cyoa-choose-your-own-adventure-maps">Atlas Obscura — branching story maps</a></li></ul>
      </details>
      <details><summary>Story map (contains spoilers)</summary>
        <p>Room #5 account or PIXIE’s portable clue → optional previous-life audition memory → present-day Secret Garden. The memory can be skipped; missing the discovery is still a valid ending. The garden leads to Obsidian Realm, the Yellow Door and OVO. The choices open independent playable games. The Yellow Door offers listening windows into Ren’s independent experience: Lunatic Lullaby, Caskets and Tarantula; the four-song musical perspective and Sick Boi references are separate readings, not Violet’s own events. Inpatient belongs on the Rhapsody island map. Both perspectives point toward Wembley.</p>
        <p>OVO junction ↔ three tavern records. The festival false lead reconnects to all three. The arena record leads to the cipher or back to the festival. Solving the cipher reveals two Unclaimed Crown resolutions: Violet willingly surrenders to her companion, or they reject the crown together. In both endings they walk away together, free from the spirit’s vengeance. Leaving without solving is a distinct ending; choosing another music adventure preserves the original NOT A TOY/FILTHY YUCK! route. Every scene has a path to an ending. The concert and membership are optional; this is a narrative map, not a travel route.</p>
      </details>
    </section>
    <footer className="experience-footer exit-footer"><p>PLAY IT FORWARD · Independent · Self-paced</p><Link href="/disclosures/">Project &amp; AI disclosure</Link><a href="#adventure-top">Back to top ↑</a></footer>
  </main>;
}
