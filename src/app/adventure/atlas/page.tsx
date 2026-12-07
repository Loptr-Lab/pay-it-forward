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
        <svg viewBox="0 0 340 460" role="img" aria-labelledby="atlas-title atlas-desc" style={{width:"100%",maxWidth:"680px",height:"auto",display:"block",margin:"auto"}}>
<title id="atlas-title">Adventure Atlas — a world-selection map</title><desc id="atlas-desc">The Secret Garden junction follows the Room 5 account or portable clue. Three destinations: Obsidian Realm and DUET; OVO and Wembley mystery with two crown resolutions, free exit or FILTHY YUCK; Yellow Door and independent Sick Sick Soul listening or playable Derry chapter. The Derry threshold returns to the garden, Yellow Door or Wembley, or allows departure. The Forensics Trail is a separate companion exercise, not a story route.</desc>
<rect x="1" y="1" width="338" height="458" rx="14" fill="#171b29" stroke="#7b819c"/>
<g fill="none" stroke="#797f9d" strokeOpacity=".26"><path d="M0 85Q85 15 170 86T340 85M0 207Q90 150 170 207T340 207M0 318Q85 260 170 318T340 318M0 432Q90 370 170 432T340 432"/><path d="M45 0Q15 95 45 190T45 380M295 0Q325 95 295 190T295 380"/></g>
<g fill="none" stroke="#e2c675" strokeWidth="2.5" strokeLinecap="round"><path d="M170 75V91H88V112M170 91H252V112M170 91V207H88V225M252 181V225M310 181H332V369H325M88 303V335"/></g><path d="M179 369H168V195H252" fill="none" stroke="#e2c675" strokeWidth="1.5" strokeDasharray="4 4"/><rect x="75" y="20" width="190" height="55" rx="11" fill="#38354d" stroke="#e2c675"/><text x="170" y="40" fill="#fff" fontSize="12" textAnchor="middle">Secret Garden<tspan x="170" dy="16">Room #5 · portable clue</tspan></text>
<g><rect x="15" y="112" width="146" height="69" rx="10" fill="#40334f" stroke="#b9b4c8"/><text x="88" y="133" fill="#fff" fontSize="11" textAnchor="middle">Obsidian Realm<tspan x="88" dy="15">The Rebel · exit</tspan><tspan x="88" dy="15">DUET</tspan></text></g>
<g><rect x="179" y="112" width="146" height="69" rx="10" fill="#655020" stroke="#b9b4c8"/><text x="252" y="133" fill="#fff" fontSize="11" textAnchor="middle">Yellow Door<tspan x="252" dy="15">Choose a reflection</tspan><tspan x="252" dy="15">or follow music</tspan></text></g>
<g><rect x="15" y="225" width="146" height="78" rx="10" fill="#34465c" stroke="#b9b4c8"/><text x="88" y="246" fill="#fff" fontSize="11" textAnchor="middle">OVO · Wembley<tspan x="88" dy="15">Receipts · cipher</tspan><tspan x="88" dy="15">Unclaimed Crown</tspan></text></g>
<g><rect x="179" y="225" width="146" height="78" rx="10" fill="#534862" stroke="#b9b4c8"/><text x="252" y="246" fill="#fff" fontSize="11" textAnchor="middle">Sick Sick Soul<tspan x="252" dy="15">Music and film route</tspan><tspan x="252" dy="15">Pandora · Wembley</tspan></text></g>
<g><rect x="179" y="335" width="146" height="69" rx="10" fill="#593944" stroke="#b9b4c8"/><text x="252" y="356" fill="#fff" fontSize="11" textAnchor="middle">A Night in Derry<tspan x="252" dy="15">Playable chapter</tspan><tspan x="252" dy="15">Return or leave</tspan></text></g>
<g><rect x="15" y="335" width="146" height="69" rx="10" fill="#365c50" stroke="#b9b4c8"/><text x="88" y="356" fill="#fff" fontSize="11" textAnchor="middle">FILTHY YUCK!<tspan x="88" dy="15">Optional music</tspan><tspan x="88" dy="15">or free exit</tspan></text></g>
<text x="170" y="429" fill="#f4e7cb" fontSize="10" textAnchor="middle">Leave freely at any junction.</text><text x="170" y="444" fill="#d4d7e6" fontSize="9" textAnchor="middle">Narrative routes · not geographic directions</text></svg>
        <figcaption>The account and illustrated clue offer equal access, but neither is required. Missing the discovery is a valid ending. The concert, membership and all purchases remain optional. The Yellow Door offers independent listening and a playable Derry route, not a shared artist canon. The diagram is a simplified overview; the playable Ink source owns exact choices.</figcaption>
      </figure>
      <ol>
        <li><Link href="/tour-resilience/london/#road-to-wembley">Road to Wembley</Link> and <Link href="/tour-resilience/london/#wolfs-tavern">the Wolf’s Gambit travel account</Link>: real-world entry and return.</li>
        <li><Link href="/adventure/the-exit-is-still-free/">The Exit Is Still Free</Link>: Room #5 account or portable clue, then the Secret Garden junction; alternatively, miss the sigil and move on to another adventure.</li>
        <li>Obsidian Realm: the Rebel and the freely chosen exit lead to a resolved ending at <a href="https://duet.loptrlab.com/">DUET</a>.</li>
        <li>OVO route: three taverns, festival false lead, Empire Pool and the crown cipher. The crown has two resolved endings: voluntary surrender to the companion, or mutual rejection of the crown. Both end with the pair walking away together; leaving without solving is a separate ending. An alternative choice preserves the original NOT A TOY / FILTHY YUCK! adventure.</li>
        <li><a href="https://ibloud.github.io/inpatient-corridors-review/interactive/yellow-door/docs/">The Yellow Door</a>: a visitor’s listening journey through Sick Sick Soul, optional music and merchant links, <a href="https://www.patreon.com/cw/renmakesmusic">Ren’s free Patreon membership</a> and <a href="https://www.facebook.com/share/1A5PEJQj44/">our concert announcement</a>. Joining is optional. A separate <a href="https://ibloud.github.io/sewers-and-shadows-bot/#chapter">A Night in Derry playable chapter</a> opens directly from the story. Violet’s listening windows lead to Lunatic Lullaby, Caskets and Tarantula. <a href="https://ibloud.github.io/ren-rhapsody/journey.html#ren-path">Ren’s separate island timeline</a> contains Inpatient / Asylum and the creative divergence; Cooperative Corridors remains an independent game, not part of Violet’s adventure. The four-song musical route leads optionally through Sick Boi and Pandora’s <Link href="/culture/unwritten-sister/#pandora">Unwritten Sister</Link> parallel to Wembley.</li>
      </ol>
      <div className="route-cards route-cards-balanced"><article className="route-card"><h3>Companion evidence lab</h3><p><a href="https://ibloud.github.io/violets-revenge/story/">Violet’s Revenge: The Forensics Trail</a> is a separate non-canon exercise in evaluating three sources. No mandatory completion or shared story state.</p></article><article className="route-card"><h3>Explore the wider portfolio</h3><p><a href="https://ibloud.github.io/sitemap/">Loptr Lab world map</a> connects the independent games, screen proposals, creator resources and research evidence. This is a project selector, not a claim of integrated gameplay.</p></article></div>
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
