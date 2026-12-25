import RelatedFieldNotes from "../../components/RelatedFieldNotes";
import { SITE_ORIGIN, definePageMetadata } from "@/lib/site-metadata";
import type { Metadata } from "next";
import Link from "next/link";
import SiteDirectoryFooter from "../../components/SiteDirectoryFooter";
import Breadcrumbs from "../../components/Breadcrumbs";

const path="/field-notes/the-price-of-color/";
const title="The Price of Color — Viva Las Vegas";
const description="What the history of film color calibration teaches us about AI bias, meaningful creator playtests, accessible hospitality and memories guests own.";
export const metadata: Metadata=definePageMetadata({title:title+" | PLAY IT FORWARD",description,alternates:{canonical:SITE_ORIGIN+path},openGraph:{title,description,type:"article"}});

export default function PriceOfColor(){return <main className="field-notes">
  
  <article className="editorial-article editorial-article-spaced">
    <Breadcrumbs items={[{label:"Home",href:"/"},{label:"Field Notes",href:"/field-notes/"},{label:title,href:path}]}/>
    <p className="eyebrow">PLAY IT FORWARD · FIELD NOTES 035 · <time dateTime="2026-12-25">DECEMBER 25, 2026</time></p>
    <h1 className="editorial-title-wide">THE PRICE OF COLOR.<br/><em>VIVA LAS VEGAS.</em></h1>
    <p className="editorial-lede-fluid">What happens in our game can become a valuable memory through the years. The question is who gets seen, who gets paid, and who gets to keep that memory.</p>
    <h2 id="history">The cost of being seen</h2>
    <p>Film is not neutral just because it is analog. The <a href="https://www.nga.gov/stories/articles/shirley-card-legacy-artists-correcting-photographys-racial-bias">National Gallery of Art explains the history of Shirley cards</a>: commercial color-printing labs calibrated skin tones against images of light-skinned women. Darker skin was often rendered poorly, especially in the same frame as lighter skin. In research published in 2009, <a href="https://doi.org/10.22230/cjc.2009v34n1a2196">Lorna Roth documents how the commercial need to distinguish shades of wood and chocolate</a> helped prompt changes to film chemistry. Families had already been asking for photographs that rendered their loved ones faithfully.</p>
    <section aria-labelledby="shirley-comparison" className="editorial-card editorial-card-spaced">
      <h3 id="shirley-comparison">See the standard change: the Shirley cards</h3>
      <div className="editorial-grid editorial-grid-cards">
        <figure className="editorial-media-figure">
          {/* The historical reference is embedded from its published source for critical comparison, not repackaged as an original asset. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="https://www.nga.gov/sites/default/files/styles/image_scale_height__700/public/migrate_images/content/dam/ngaweb/stories/2023/shirley-card-legacy/shirley-card.jpg?itok=2cMTBklL" alt="1978 Kodak Shirley card: one light-skinned woman with red-brown hair, white clothing, six color patches and a vertical neutral scale." width={485} height={700} loading="lazy" referrerPolicy="no-referrer"/>
          <figcaption><p><strong>1978 · Single-subject reference.</strong> The printer’s standard centered a light-skinned model; darker complexions were not represented on this card. Kodak; courtesy of Hermann Zschiegner, via the <a href="https://www.nga.gov/stories/articles/shirley-card-legacy-artists-correcting-photographys-racial-bias">National Gallery of Art</a>.</p></figcaption>
        </figure>
        <figure className="editorial-media-figure">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="https://i0.wp.com/revistazum.com.br/wp-content/uploads/2016/06/multicultShirleyKodak.jpg?resize=480%2C609&amp;ssl=1" alt="Later Kodak multiracial reference portrait: an East Asian woman in pale clothing, a white woman in black clothing and a Black woman in white clothing, posed together against a gray backdrop." width={480} height={609} loading="lazy" referrerPolicy="no-referrer"/>
          <figcaption><p><strong>1990s · Multiracial reference.</strong> Three models with different complexions share the frame, giving the lab a broader reference. Kodak; published by Lorna Roth in <a href="https://revistazum.com.br/en/zum-magazine-10/a-matter-of-skin/">ZUM, “A Matter of Skin”</a> (the publisher credits Eastman Kodak’s permission).</p></figcaption>
        </figure>
      </div>
      <p>These are two historical reference cards, not before-and-after grades of the same negative. The visual evidence is the expansion of the calibration standard itself, alongside improved film stocks that could distinguish more brown tones. The cards are embedded as attributed objects of commentary, not claimed as our own or licensed for promotional reuse.</p>
    </section>
    <h3 id="belly">Belly (1998): Black skin as cinematic language</h3>
    <p>Director Hype Williams and cinematographer Malik Hassan Sayeed turned color into part of hip-hop’s visual vocabulary. The film’s celebrated opening uses intense blue filtration and light, demonstrating that faithfully representing the richness of darker skin need not mean making every frame bright or neutral. <a href="https://staymacro.com/uprising/malik-hassan-sayeed-after-the-hunt">Sayeed discusses the blue filters and the relationship of light to Black skin</a>; the <a href="https://www.academymuseum.org/programs/detail/belly">Academy Museum recognizes its lasting influence on Hollywood and hip-hop</a>. Williams also describes his approach to lighting and color in his <a href="https://www.redbullmusicacademy.com/lectures/hype-williams/">Red Bull Music Academy lecture</a>.</p>
    <p>That is our production distinction: calibration provides an equitable starting point; lighting, exposure, filtration and the final grade are intentional artistic choices. Reference the craft, not a copied scene. Our proposed test should preserve a range of complexions under a neutral reference and a stylized grade, with the performers and colorist reviewing both.</p>
    <p>We cannot ignore that history as we embrace synthetic media. <a href="https://hai.stanford.edu/policy/policy-brief-demographic-stereotypes">Stanford researchers found demographic stereotypes in image generation</a>, including with prompts that do not specify race or gender. A beautiful image is not an excuse to treat a person’s complexion, culture or identity as disposable.</p>
    <h2 id="production">Old-school film. New-school storytelling.</h2>
    <p><a href="https://supreme.com/random/kodak-super-8-camera">Supreme’s Jim Jarmusch film shot on its Kodak Super 8 camera</a> is a timely demonstration of the appeal of analog craft. Nicolas Cage’s <a href="https://www.televisionacademy.com/news/features/emmy-magazine/articles/cover-2026-06">Spider-Noir</a> reminds us why contemporary audiences may appreciate earlier visual languages. It is an aesthetic reference, not a claim the series was shot in Super 8.</p>
    <p>G-Eazy’s public interest in photography and the work of his mother, photographer and printmaker Suzanne Olmsted, illustrates how cultural memory can inform art; <a href="https://www.architecturaldigest.com/story/step-inside-rapper-g-eazys-la-home">his public account of her photography</a> and <a href="https://metro.co.uk/2022/04/15/g-eazy-opens-up-on-grieving-his-mother-as-he-reveals-song-in-her-memory-16476196/">his 2022 discussion of taking time to grieve and create</a> are reference points, not permissions to use family images or private material. His <a href="https://sharpmagazine.com/2015/01/14/g-easy-picks-your-hip-hop-party-playlist/">earlier affinity for Supreme</a>, <a href="https://g-eazy.com/blogs/news/g-eazy-presents-the-geralds">The Geralds digital collectible experiences</a> and publicly announced 2025 Wynn residency are useful case studies for music, fashion and hospitality. No artist, photographer or estate is attached to our pilot.</p>
    <section className="editorial-card editorial-card-spaced" aria-labelledby="film-test">
      <p className="eyebrow">PROPOSED TEST · NOT A SPONSORED AD</p>
      <h2 id="film-test">Two rolls, one accountable experiment.</h2>
      <p>One color cartridge for an inclusive camera, exposure and grading test; one monochrome cartridge for an original short. Compare consistent reference shots with generated alternatives, with consenting participants, artist review and a human correction gate. Keep the color chart, lighting notes, rejects, original scan and export settings. Neither real film nor AI gets a free pass.</p>
      <p><a href="https://www.pro8mm.com/collections/film-stock-process-and-scan-film-to-digital">Pro8mm’s packages</a> start at $108 per roll for stock, processing and scanning as checked December 25, 2026. Two rolls therefore start at $216 before camera access, shipping, labor, venue and access costs. Seek loan or rental access and paid production agreements, not a collectible purchase or unpaid crew.</p>
    </section>
    <h2 id="hospitality">The city becomes the experience</h2>
    <p>Las Vegas already knows how to celebrate: <a href="https://www.wynnlasvegas.com/about-us/concierge">Wynn and Encore’s concierge</a> arranges personal occasion amenities; <a href="https://www.mgmresorts.com/en/groups-and-weddings/group-vacations.html">MGM’s group celebration service</a> coordinates accommodations and experiences. <a href="https://www.airbnb.com/host/experiences/">Airbnb Experiences</a> offers a possible discovery and booking route for independent local hosts, subject to host vetting, permissions, insurance, accessibility and local requirements. Supreme and Kodak represent possible creative collaborators, not committed sponsors.</p>
    <p>The proposed Duster-inspired adventure connects a public venue, a safe optional side quest, a piece of original music or a creative assignment, and a keepsake. It can test whether guests find value beyond gambling, whether slower weekdays can support local businesses, and whether people return because they genuinely enjoyed their visit. A recent hospitality-technology discussion asked how local venue owners are reacting. That is the right question: venue feedback, costs and bookings are still to be validated.</p>
    <h2 id="memory-pass">Your moment, your memory</h2>
    <p>Guest recognition need not mean a public profile scrape. <a href="https://www.everyguest.co/">Everyguest</a> illustrates guest-controlled QR-based photo sharing with optional marketing permission. Our proposed ATmosphere Memory Pass would let someone choose a milestone, story clue, authorized photo, location and artist credit, then keep it privately or share it through an account they already use. An optional venue shout-out, publication or marketing reuse requires its own consent. Guests can decline photography, leave the route, or keep the souvenir without a new account or paid membership. Physical and remote options should have equal value.</p>
    <h2 id="founding-access">Early access without a new subscription trap</h2>
    <p>The proposed pilot consolidates the perks and services consenting guests already have into one manageable lifestyle itinerary. PIXIE puts the guest first: compare eligibility, inclusions, access needs, cancellation terms and total cost before choosing a route. Pilot participants pay no separate fee for this coordination. Existing room, event, platform and travel costs remain separate and transparent; no provider has agreed to waive them. As cohorts grow toward launch, proposed introductory incentives decrease for new members, rather than changing the earlier participants’ agreed terms. Founding distinction remains even if a member leaves; any early introductory rate would remain available only during continuous eligible participation under the eventual published terms. A break ends that rate, not the guest’s story, keepsake or credit. Rates, definitions, eligibility and renewal terms are not set; no checkout, subscription or data collection has been activated.</p>
    <p>A proposed host agreement would define each venue’s share, guest price and service commitments up front. If guests feel entertained and receive fair value, return visits and transparent revenue can sustain the experience instead of relying on repeated promotions. Test that hypothesis with actual costs, satisfaction and repeat bookings; no split or margin is contracted. Keep basic free play separate from optional paid services and never make early pricing a substitute for compensation or require unpaid labor to retain it.</p>
    <section className="editorial-card editorial-card-spaced" aria-labelledby="decision-test">
      <p className="eyebrow">15-MINUTE DECISION-MAKER TEST · PIXIE</p>
      <h2 id="decision-test">A spark for the people who sign the checks.</h2>
      <p>We have been practicing brief, focused conversations: one meaningful question, one useful source, one concrete change to the proposal. Less than fifteen minutes per connection is the working approach, not an audited time study. Small exchanges have helped frame a safer, more feasible project without requiring a long meeting or a large investment.</p>
      <ol>
        <li><strong>Minutes 0–5:</strong> choose one guest journey and play the existing three-clue browser alpha with PIXIE’s guidance.</li>
        <li><strong>Minutes 5–10:</strong> choose one improvement to venue discovery, pricing clarity, accessible transport or guest recognition. Draft the proposed keepsake or route change on paper or in your own notes.</li>
        <li><strong>Minutes 10–15:</strong> record one observed barrier, one remedy, its estimated cost, and who could own the decision. Decide whether it merits a funded pilot rather than measuring impressions alone.</li>
      </ol>
      <p>Our <Link href="/playtest/#gamexcel">complimentary GameXcel founding studio playtest offer</Link> is for DUET, not a booked hospitality test or an unlimited testing commitment. Learn from that controlled playtest and consider a separately scoped, compensated creator or venue pilot. Track voluntary completions, access barriers, cost per completed test, venue interest and opt-in return visits. Do not claim conversions or venue support before they happen.</p>
      <div className="editorial-actions">
        <a className="button primary" href="https://mreazy.loptrlab.com/GERRYLAND-PLAY.html?v=4#route">TRY THE PLAYABLE ALPHA ↗</a>
        <Link className="button secondary" href="/adventure/">BUILD YOUR ADVENTURE ↗</Link>
        <Link className="text-link" href="/adventure/atlas/#atlas-production-review">STORY ATLAS PRODUCTION REVIEW ↗</Link>
      </div>
      <p className="editorial-note">Current browser alpha has a three-clue loop and local checkpoint. Location-aware alerts, hotel integrations, reservations, Memory Pass and participant-owned social sharing are proposed, not active. No real-person pursuit, gambling, mandatory social accounts or booking required.</p>
    </section>
    <h2 id="the-change">We build in public.</h2>
    <p>Let the pilot prove the value, not the promise. Protect source work and establish compensation, permission, credit, rights and a safe exit before commercial production. A guest should be able to look back years later and say: that moment belonged to me.</p>
    <p>Independent development proposal; no affiliation with Kodak, Supreme, Airbnb, Wynn, MGM, Everyguest, GameXcel beyond the stated DUET offer, G-Eazy or EZMNY. No sponsorship, production or booking is confirmed. Creative direction: Dominique Devereaux / Loptr Lab; research and editorial organization AI-assisted.</p>
    <p>Related Field Notes: <Link href="/field-notes/nice-jacket-wheres-my-check/">Nice Jacket. Where’s My Check?</Link> · <Link href="/field-notes/build-the-experience-before-you-market/">Build the Experience Before You Market</Link> · <Link href="/field-notes/when-the-pass-is-the-clue/">When the Pass Is the Clue</Link>.</p>
  </article>
  <RelatedFieldNotes current="the-price-of-color"/>
    <SiteDirectoryFooter tagline="INDEPENDENT · FAN-LED · ACCESSIBLE · FIELD NOTES"/>
</main>}
