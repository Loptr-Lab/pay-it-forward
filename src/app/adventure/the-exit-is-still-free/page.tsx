import { readFileSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import Breadcrumbs from "../../components/Breadcrumbs";
import Pilot from "./pilot";

export const metadata = {
  alternates: { canonical: "https://loptr-lab.github.io/pay-it-forward/adventure/the-exit-is-still-free/" },
  title: "The Exit Is Still Free",
  description: "Room #5, a secret garden, and one playable way to leave another.",
};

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

  return <main className="experience-page fy-page">
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Every Day", href: "/every-day/" }, { label: "The Exit Is Still Free", href: "/adventure/the-exit-is-still-free/" }]} />
    <section className="fy-hero">
      <p className="eyebrow">50 Ways to Leave Another · Play It Forward pilot</p>
      <h1>The Exit Is Still Free</h1>
      <p className="experience-lede">Start with the narrator’s field notes. Follow the key to Room #5. Decide when to leave.</p>
      <p>Room #5 and the Secret Garden come from a real stay. The mark on the key, the sigil and the realm beyond it belong to the fictional treatment. The illustrated clue is equally available to anyone who cannot book Room #5 or enter the private garden. You can also miss the discovery entirely and move on to another adventure. Play the full route here, or use the <Link href="/tour-resilience/london/">London side quest</Link> to explore the area in person. No booking, purchase or venue access is needed to finish.</p>
    </section>
    <Pilot start={start} scenes={scenes} />
    <section className="fy-story-wrap" aria-label="Optional references">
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
      <details><summary>Music and design references (optional)</summary>
        <p>Independent fan concept, not an official ARG or a claim of affiliation. The 2023 Money Game ARG informs the original puzzle structure. Slaughterhouse, Dead Wax and Secret Garden Party are listening or research leads, not official instructions. No lyrics or film footage are reproduced.</p>
        <ul><li><a href="https://www.youtube.com/@RenMakesMusic">Ren’s official channel</a></li><li><a href="https://www.atlasobscura.com/articles/cyoa-choose-your-own-adventure-maps">Atlas Obscura — branching story maps</a></li></ul>
      </details>
      <details><summary>Story map (contains spoilers)</summary>
        <p>Room #5 account or PIXIE’s portable clue → Secret Garden; or miss the discovery and choose another adventure. The garden leads to three independent destinations: Obsidian Realm closes at DUET; the Yellow Door offers two independent routes: Sick Sick Soul, optional free Patreon membership and the concert announcement, or the Derry review threshold with routes back to the garden and Wembley; OVO leads to the Wembley mystery.</p>
        <p>OVO junction ↔ three tavern records. The festival false lead reconnects to all three. The arena record leads to the cipher or back to the festival. Solving the cipher reveals two Unclaimed Crown resolutions: Violet willingly surrenders to her companion, or they reject the crown together. In both endings they walk away together, free from the spirit’s vengeance. Leaving without solving is a distinct ending; choosing another music adventure preserves the original NOT A TOY/FILTHY YUCK! route. Every scene has a path to an ending. The concert and membership are optional; this is a narrative map, not a travel route.</p>
      </details>
    </section>
  </main>;
}
