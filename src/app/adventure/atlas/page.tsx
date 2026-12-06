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
        <svg viewBox="0 0 340 510" role="img" aria-labelledby="atlas-title atlas-desc" style={{width:"100%",maxWidth:"600px",height:"auto",display:"block",margin:"auto"}}>
          <title id="atlas-title">The Exit Is Still Free — distinct narrative destinations</title>
          <desc id="atlas-desc">Wolf’s Gambit offers three routes: Room 5 account, portable clue, or missed discovery. The first two lead to the Secret Garden. Missing the discovery leads to another adventure. The garden leads to Obsidian Realm and DUET, the Wembley mystery and either of two crown resolutions (voluntary surrender or mutual rejection of the crown), or a free exit, or the Yellow Door and Sick Sick Soul, optional Patreon membership, and the concert announcement. Dotted routes represent returns or alternative discoveries.</desc>
          <defs><marker id="atlas-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6" fill="currentColor"/></marker></defs>
          <g fill="none" stroke="currentColor" strokeWidth="1.4" markerEnd="url(#atlas-arrow)">
            <path d="M170 44 V56 H56 V73"/><path d="M170 44 V73"/><path d="M170 44 V56 H284 V73"/>
            <path d="M56 112 V130 H170 V147"/><path d="M170 112 V147"/>
            <path d="M284 112 V147"/>
            <path d="M170 183 V197 H56 V216"/><path d="M170 183 V216"/><path d="M170 183 V197 H284 V216"/>
            <path d="M56 256 V274"/><path d="M56 314 V332"/>
            <path d="M170 256 V274"/><path d="M170 314 V332"/><path d="M170 372 V390"/>
            <path d="M284 256 V274"/><path d="M284 314 V332"/><path d="M284 372 V390"/>
          </g>
          <g fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 3" markerEnd="url(#atlas-arrow)">
            <path d="M122 294 H113 V236 H121"/><path d="M219 294 H228 V236 H219"/>
            <path d="M119 236 H111 V410 H107"/>
            <path d="M121 236 H111 V470 H120"/>
          </g>
          <g fill="#22252f" stroke="#b3b8c9" strokeWidth="1.1">
            <rect x="80" y="8" width="180" height="36" rx="5"/>
            <rect x="5" y="73" width="102" height="39" rx="5"/><rect x="119" y="73" width="102" height="39" rx="5"/><rect x="233" y="73" width="102" height="39" rx="5"/>
            <rect x="119" y="147" width="102" height="36" rx="5"/><rect x="233" y="147" width="102" height="36" rx="5" stroke="#90d7ab"/>
            <rect x="5" y="216" width="102" height="40" rx="5"/><rect x="119" y="216" width="102" height="40" rx="5"/><rect x="233" y="216" width="102" height="40" rx="5" stroke="#f2ce58"/>
            <rect x="5" y="274" width="102" height="40" rx="5"/><rect x="119" y="274" width="102" height="40" rx="5"/><rect x="233" y="274" width="102" height="40" rx="5" stroke="#f2ce58"/>
            <rect x="5" y="332" width="102" height="40" rx="5" stroke="#90d7ab"/><rect x="119" y="332" width="102" height="40" rx="5"/><rect x="233" y="332" width="102" height="40" rx="5"/>
            <rect x="5" y="390" width="102" height="40" rx="5" stroke="#90d7ab"/><rect x="119" y="390" width="102" height="40" rx="5" stroke="#90d7ab"/><rect x="233" y="390" width="102" height="40" rx="5" stroke="#90d7ab"/>
            <rect x="119" y="450" width="102" height="40" rx="5" stroke="#90d7ab"/>
          </g>
          <g fill="#f7f7fb" fontSize="10" textAnchor="middle">
            <text x="170" y="23">Wolf’s Gambit<tspan x="170" dy="12">Road to Wembley</tspan></text>
            <text x="56" y="89">Room #5<tspan x="56" dy="12">Account</tspan></text>
            <text x="170" y="89">Portable clue<tspan x="170" dy="12">Optional</tspan></text>
            <text x="284" y="89">No discovery<tspan x="284" dy="12">Move on</tspan></text>
            <text x="170" y="162">Secret Garden<tspan x="170" dy="12">Junction</tspan></text>
            <text x="284" y="162">ENDING<tspan x="284" dy="12">Next adventure</tspan></text>
            <text x="56" y="232">Obsidian Realm<tspan x="56" dy="12">Sigil</tspan></text>
            <text x="170" y="232">OVO Mystery<tspan x="170" dy="12">Three taverns</tspan></text>
            <text x="284" y="232">Yellow Door<tspan x="284" dy="12">Optional portal</tspan></text>
            <text x="56" y="289">The Rebel<tspan x="56" dy="12">Inpatient Corridors</tspan></text>
            <text x="170" y="289">Festival detour<tspan x="170" dy="12">Arena &amp; cipher</tspan></text>
            <text x="284" y="289">Sick Sick Soul<tspan x="284" dy="12">Visitor</tspan></text>
            <text x="56" y="347">ENDING<tspan x="56" dy="12">DUET</tspan></text>
            <text x="170" y="347">Unclaimed Crown<tspan x="170" dy="12">Conflict resolved</tspan></text>
            <text x="284" y="347">Free Patreon<tspan x="284" dy="12">Optional</tspan></text>
            <text x="56" y="405">ENDING<tspan x="56" dy="12">Unsolved free exit</tspan></text><text x="170" y="405">ENDING<tspan x="170" dy="12">Two resolutions</tspan></text>
            <text x="284" y="405">ENDING<tspan x="284" dy="12">Concert invitation</tspan></text>
            <text x="170" y="465">ENDING<tspan x="170" dy="12">FILTHY YUCK!</tspan></text>
          </g>
          <text x="170" y="504" fill="currentColor" textAnchor="middle" fontSize="9">Green-bordered boxes: endings · Dotted: alternative routes</text>
        </svg>
        <figcaption>The account and illustrated clue offer equal access, but neither is required. Missing the discovery is a valid ending. The concert, membership and all purchases remain optional. The Yellow Door links an independent listening experience, not a shared artist canon.</figcaption>
      </figure>
      <ol>
        <li><Link href="/tour-resilience/london/#road-to-wembley">Road to Wembley</Link> and <Link href="/tour-resilience/london/#wolfs-tavern">the Wolf’s Gambit travel account</Link>: real-world entry and return.</li>
        <li><Link href="/adventure/the-exit-is-still-free/">The Exit Is Still Free</Link>: Room #5 account or portable clue, then the Secret Garden junction; alternatively, miss the sigil and move on to another adventure.</li>
        <li>Obsidian Realm: the Rebel and Inpatient Corridors lead to a resolved ending at <a href="https://duet.loptrlab.com/">DUET</a>.</li>
        <li>OVO route: three taverns, festival false lead, Empire Pool and the crown cipher. The crown has two resolved endings: voluntary surrender to the companion, or mutual rejection of the crown. Both end with the pair walking away together; leaving without solving is a separate ending. An alternative choice preserves the original NOT A TOY / FILTHY YUCK! adventure.</li>
        <li><a href="https://ibloud.github.io/inpatient-corridors-review/interactive/yellow-door/docs/">The Yellow Door</a>: a visitor’s listening journey through Sick Sick Soul, optional music and merchant links, <a href="https://www.patreon.com/cw/renmakesmusic">Ren’s free Patreon membership</a> and <a href="https://www.facebook.com/share/1A5PEJQj44/">our concert announcement</a>. Joining is optional.</li>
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
