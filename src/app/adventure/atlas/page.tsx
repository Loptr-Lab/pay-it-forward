import Link from "next/link";
import Breadcrumbs from "../../components/Breadcrumbs";

export const metadata = {
  title: "Adventure Atlas",
  description: "Explore the Play It Forward narrative routes, documented design lineage and optional commerce pathways.",
  alternates: { canonical: "https://loptr-lab.github.io/pay-it-forward/adventure/atlas/" },
};

export default function AdventureAtlas() {
  return <main className="experience-page fy-page">
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Build Your Adventure", href: "/adventure/" }, { label: "Adventure Atlas", href: "/adventure/atlas/" }]} />
    <section className="fy-hero">
      <p className="eyebrow">PLAY IT FORWARD · INVESTOR AND CREATOR OVERVIEW</p>
      <h1>Adventure Atlas</h1>
      <p className="experience-lede">Real places. Original stories. Optional commerce. One freely chosen exit.</p>
      <p>This is a review-stage map of existing prototypes and proposed expansion, not a claim of partner participation, revenue or completed production.</p>
    </section>
    <section className="route-stops" aria-labelledby="atlas-map">
      <h2 id="atlas-map">The story network</h2>
      <figure className="route-card">
        <svg viewBox="0 0 340 470" role="img" aria-labelledby="atlas-title atlas-desc" style={{width:"100%",maxWidth:"520px",height:"auto",display:"block",margin:"auto"}}>
          <title id="atlas-title">The Exit Is Still Free — adventure network</title>
          <desc id="atlas-desc">The Wolf’s Gambit leads to Room 5 or an equivalent portable clue. Both meet at the Secret Garden. The original Obsidian route and the Wembley mystery have free exits. The Yellow Door is an optional independent story, with a return to the garden or Wembley. The Wembley mystery includes three taverns, a festival false lead, a cipher and a teaser, or a free exit.</desc>
          <g fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M170 43 V60 M170 60 H82 V76 M170 60 H258 V76 M82 110 V122 H170 V141 M258 110 V122 H170 M170 176 V190 H56 V208 M170 190 V208 M170 190 H284 V208 M56 249 V266 M170 249 V266 M284 249 V266 M170 305 V325 M170 366 V387 M56 305 V400 H90 M284 305 V317 H220 V190 M250 408 H308 V43 H260" />
          </g>
          <g fill="#22252f" stroke="#b3b8c9" strokeWidth="1.2">
            <rect x="80" y="7" width="180" height="36" rx="5"/><rect x="5" y="76" width="154" height="34" rx="5"/><rect x="181" y="76" width="154" height="34" rx="5"/><rect x="95" y="141" width="150" height="35" rx="5"/>
            <rect x="5" y="208" width="102" height="41" rx="5"/><rect x="117" y="208" width="106" height="41" rx="5"/><rect x="233" y="208" width="102" height="41" rx="5" stroke="#f2ce58"/><rect x="5" y="266" width="102" height="39" rx="5"/><rect x="117" y="266" width="106" height="39" rx="5"/><rect x="233" y="266" width="102" height="39" rx="5" stroke="#f2ce58"/><rect x="90" y="325" width="160" height="41" rx="5"/><rect x="90" y="387" width="160" height="42" rx="5"/>
          </g>
          <g fill="#f7f7fb" fontSize="10" textAnchor="middle">
            <text x="170" y="22">Wolf’s Gambit<tspan x="170" dy="12">Road to Wembley</tspan></text>
            <text x="82" y="90">Room #5<tspan x="82" dy="12">Narrator’s account</tspan></text>
            <text x="258" y="90">Portable clue<tspan x="258" dy="12">No booking required</tspan></text>
            <text x="170" y="155">Secret Garden<tspan x="170" dy="12">Fictional threshold</tspan></text>
            <text x="56" y="223">Obsidian Realm<tspan x="56" dy="12">Original branch</tspan></text>
            <text x="170" y="223">OVO mystery<tspan x="170" dy="12">Three taverns</tspan></text>
            <text x="284" y="223">Yellow Door<tspan x="284" dy="12">Optional link</tspan></text>
            <text x="56" y="280">The Rebel<tspan x="56" dy="12">FILTHY YUCK!</tspan></text>
            <text x="170" y="280">Festival detour<tspan x="170" dy="12">Empire Pool / cipher</tspan></text>
            <text x="284" y="280">Sick Sick Soul<tspan x="284" dy="12">Independent pilot</tspan></text>
            <text x="170" y="341">Veiled Dominion<tspan x="170" dy="12">The Unclaimed Crown</tspan></text>
            <text x="170" y="403">Free exit<tspan x="170" dy="12">Concert or return to guide</tspan></text>
          </g>
          <text x="170" y="451" fill="currentColor" textAnchor="middle" fontSize="10">Overview only · retries and alternative exits omitted</text>
        </svg>
        <figcaption>Both entries share the same clues. The concert and all purchases are optional. The Yellow Door is an independent experience, not a shared story world.</figcaption>
      </figure>
      <ol>
        <li><Link href="/tour-resilience/london/#road-to-wembley">Road to Wembley</Link> and <Link href="/tour-resilience/london/#wolfs-tavern">the Wolf’s Gambit travel account</Link>: real-world entry and return.</li>
        <li><Link href="/adventure/the-exit-is-still-free/">The Exit Is Still Free</Link>: Room #5 account or portable clue, then the Secret Garden junction.</li>
        <li>Original Obsidian route: the Rebel, Inpatient Corridors and the FILTHY YUCK! ending.</li>
        <li>OVO route: Fox &amp; Goose, Drayton Court, Green Man, a festival false lead, the Empire Pool and the optional Unclaimed Crown teaser. Each branch can return to a junction or reach a free exit.</li>
        <li><a href="https://ibloud.github.io/inpatient-corridors-review/interactive/yellow-door/docs/">The Yellow Door</a>: separate pilot, optional music and merchant links.</li>
      </ol>
    </section>
    <section className="route-stops" aria-labelledby="atlas-lineage">
      <h2 id="atlas-lineage">Design lineage · Battle the Beast</h2>
      <p><a href="https://github.com/ibloud/battle-the-beast">Battle the Beast</a> documents the earlier interactive story atlas and Ink prototype. Its <a href="https://github.com/ibloud/battle-the-beast/blob/main/story/battle-the-beast.ink">playable source</a> uses a fountain threshold, musical navigation, memory and returning to a junction. Its <a href="https://github.com/ibloud/battle-the-beast/blob/main/src/data.js">story atlas</a> identifies travel between realms as a narrative infrastructure. These are precedents for the secret-door and realm-transition design, not proof of a current franchise crossover.</p>
      <p>The historical fan project remains separate. Its <a href="https://github.com/ibloud/battle-the-beast/blob/main/docs/VEILED_DOMINION_LINEAGE.md">Veiled Dominion lineage record</a> permits transferring abstract design principles, not franchise characters, settings, dialogue or media. The present pilot uses original fictional clues and a new narrative transition. The exact historical secret-door scene has not been located in the inspected source.</p>
      <p>Ren’s 2024 Secret Garden Party performance is a real event and a possible false lead in the fictional mystery. The creator’s contemporaneous social archive is a separate provenance question; the relevant posts have not yet been recovered or verified. No artist influence, approval or collaboration is inferred.</p>
    </section>
    <section className="route-stops" aria-labelledby="atlas-commerce">
      <h2 id="atlas-commerce">Narrative-led commerce</h2>
      <p>Players discover an object or a place first and may then visit its merchant. Purchasing never changes access to clues or endings. External checkout stays with the merchant.</p>
      <div className="route-cards route-cards-balanced">
        <article className="route-card"><h3>Existing discovery links</h3><p>The Rebel candle, FILTHY YUCK! comic, tavern accommodation and official concert information. No verified affiliate agreement or sales attribution.</p></article>
        <article className="route-card"><h3>Existing separate prototype</h3><p>The Yellow Door demonstrates optional artist-specific Shopify cart permalinks. Stock, pricing, merchant authorization and conversion remain outside the prototype.</p></article>
        <article className="route-card"><h3>Expansion opportunities</h3><p>Original Keeper’s ledger, cards, tabletop experiences, artist recordings and additional city routes. These are proposals, not launched integrations or revenue projections.</p></article>
      </div>
    </section>
    <section className="route-stops"><h2>Expansion and validation</h2><p>Extend the network with independently cleared stories and city modules. Keep entry and exit routes equivalent, preserve accessible alternatives, verify source records, and test the complete narrative path before release. Existing <a href="https://github.com/Loptr-Lab/training/blob/main/docs/NARRATIVE_CONTINUITY_INK.md">narrative continuity training</a> supplies the review method.</p><p><Link href="/adventure/#make-an-adventure">Build your own adventure</Link> · <Link href="/every-day/#fans">Explore existing pilots</Link></p></section>
  </main>;
}
