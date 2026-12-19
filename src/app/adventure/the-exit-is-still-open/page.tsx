import { readFileSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import { Compiler } from "inkjs/full";
import Breadcrumbs from "../../components/Breadcrumbs";
import Pilot from "./Pilot";

const route = "/adventure/the-exit-is-still-open/";
export const metadata = {
  title: "The Exit Is Still Open · Violet’s Revenge",
  description: "Revisit Violet’s audition or stay on the stairs. A free, self-paced Ink story from Play It Forward.",
  alternates: { canonical: "https://loptr-lab.github.io/pay-it-forward" + route },
};

export default function StoryPage() {
  const source = readFileSync(join(process.cwd(), "src/app/adventure/the-exit-is-still-open/story.ink"), "utf8");
  const compiledStory = new Compiler(source).Compile().ToJson();
  if (typeof compiledStory !== "string") throw new Error("The Ink story did not compile.");
  return <main className="experience-page fy-page exit-adventure">
    <a href="#play-story" className="exit-skip">Skip to story choices</a>
    <header className="experience-nav exit-nav">
      <Link href="/" className="wordmark" aria-label="Play It Forward home">PIF<span aria-hidden="true">✳</span></Link>
      <nav aria-label="Adventure navigation"><Link href="/adventure/#existing-adventures">Choose an adventure</Link><Link href="/">Home</Link></nav>
    </header>
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Adventures", href: "/adventure/" }, { label: "The Exit Is Still Open", href: route }]} />
    <section className="fy-hero exit-hero" aria-labelledby="story-title">
      <p className="eyebrow">Violet’s Revenge · Break This Build 2027</p>
      <h1 id="story-title">The Exit <em>Is Still Open</em></h1>
      <p className="experience-lede">Violet opens a magazine on the public stairs. Will you follow her into the memory, or stay with her here?</p>
      <p>You choose what to revisit. Violet’s decision is hers. This short text-first experiment is free, with no sign-in, timer, or video required.</p>
    </section>
    <Pilot compiledStory={compiledStory} />
    <section className="fy-story-wrap exit-references" aria-labelledby="make-title">
      <h2 id="make-title">Make a scene of your own</h2>
      <p>Start with a clip you already have. Add one choice to turn it into a story someone can play.</p>
      <p><a href="https://loptrlab.com/training/">Find Play It Forward: AI Adventure School in Loptr Lab Training</a></p>
      <p>Creative direction and Violet’s story: Dominique Devereaux. Ink implementation and editing assistance: Dix (OpenAI). The motion take in the Facebook short was generated in Root Film; this page is the playable text version.</p>
      <p>This independent story test is not the DUET session with GameXcel.</p>
    </section>
    <footer className="experience-footer exit-footer"><Link href="/adventure/#existing-adventures">Choose another adventure</Link><Link href="/disclosures/">Project &amp; AI disclosure</Link></footer>
  </main>;
}
