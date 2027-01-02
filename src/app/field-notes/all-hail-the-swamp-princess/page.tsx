import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { SITE_ORIGIN, definePageMetadata } from "@/lib/site-metadata";
import Breadcrumbs from "../../components/Breadcrumbs";
import RelatedFieldNotes from "../../components/RelatedFieldNotes";
import SiteDirectoryFooter from "../../components/SiteDirectoryFooter";

const title = "All Hail the Swamp Princess";
const path = "/field-notes/all-hail-the-swamp-princess/";
const description = "A dedication to Doechii’s artistry from Club Cotton: honor the craft, reclaim our lineage and open doors for the next generation.";
const art = "/images/swamp-princess-cover.webp";
const alt = "Original fictional Scholar-Commander in a woven dark olive uniform, embroidered mantle and pleated trousers inside a sunlit conservatory library. All Hail the Swamp Princess, a dedication to Doechii’s artistry.";
const download = "/downloads/all-hail-the-swamp-princess.pdf";
export const metadata: Metadata = definePageMetadata({
  title: title + " | PLAY IT FORWARD",
  description,
  alternates: {canonical:SITE_ORIGIN + path},
  openGraph:{title, description, url:SITE_ORIGIN+path,type:"article", publishedTime:"2027-01-02",images:[{url:SITE_ORIGIN+art,width:1672,height:941,alt}]},
  twitter:{images:[SITE_ORIGIN+art]},
});

export default function Page(){
  return <main className="field-notes">
    <article className="editorial-article editorial-article-spaced editorial-spread">
      <Breadcrumbs items={[{label:"Home",href:"/"},{label:"Field Notes",href:"/field-notes/"},{label:title,href:path}]} />
      <p className="eyebrow">PLAY IT FORWARD · FIELD NOTES 050 · CLUB COTTON · <time dateTime="2027-01-02">JANUARY 2, 2027</time></p>
      <h1>All Hail the Swamp Princess</h1>
      <p className="editorial-lede-fluid">A dedication to Doechii’s artistry. For the artist, not the algorithm.</p>
      <figure className="editorial-media-figure">
        <Image src={art} width={1672} height={941} alt={alt} unoptimized />
        <figcaption className="editorial-note">Original fictional character concept, human-directed and AI-assisted by Loptr Lab. Not a portrait of Doechii or an authorized depiction.</figcaption>
      </figure>
      <p><a className="button primary" href="#character-kit">Explore the character kit</a></p>
      <section className="editorial-card editorial-card-spaced" aria-labelledby="sterling-welcome">
        <p className="eyebrow">A WORD FROM STERLING · CLUB COTTON</p>
        <h2 id="sterling-welcome">Come on in, darling.</h2>
        <div className="editorial-spotlight editorial-feature-spread" id="sterling-introduction"><div>
        <p>Before you admire the dress, remember the hands that made it. Before you ask a young woman to prove she belongs, ask whether the door was ever built wide enough for her to enter. The women who came before us did not pass down their wisdom so we could spend another generation exchanging our dignity for admission.</p>
        <p>Here at Club Cotton, we remember who we are. We honor the work, pay the maker, fit the garment to the person and leave the next guest a little more room than we found. We have not gathered to point fingers at yesterday. We have gathered to decide what tomorrow deserves.</p>
        </div><figure className="editorial-spot-art"><Image src="/images/club-cotton-sterling-portrait.webp" width={1024} height={1536} alt="Sterling, a smiling older Black woman with silver curls, gold earrings, a plum scarf and cream lapel embroidered with cotton flowers." unoptimized/><figcaption className="editorial-note">Sterling, concierge of <a href="https://ceo.loptrlab.com/showreel/#club-cotton">Club Cotton</a>. Original character artwork; creative direction by Dominique Devereaux, AI-assisted illustration.</figcaption></figure></div>
        <p>Now, let me introduce a woman whose work speaks for itself. All hail the Swamp Princess.</p>
        <p className="editorial-note">Original fictional narration by Sterling, the Club Cotton concierge; not words attributed to Doechii.</p>
      </section>
      <h2 id="lineage">The house that remembers</h2>
      <p>Club Cotton honors Dominique Devereaux’s family lineage and the quiet knowledge handed down by women whose work made other lives possible. A contemporary precedent is Beyoncé and Tina Knowles’s House of Deréon, named to honor seamstress Agnèz Deréon, Beyoncé’s grandmother. In their <a href="https://www.oprah.com/oprahshow/designs-by-beyonce/all">2005 conversation with Oprah</a>, they traced their fashion practice through three generations of women. Beyoncé also honored her family’s craftsmanship in her <a href="https://www.vogue.com/article/beyonce-cfda-fashion-icon-speech">2016 CFDA Fashion Icon speech</a>.</p>
      <p>The name Club Cotton also makes a deliberate historical reversal. The <a href="https://transcription.si.edu/projects/nmaahc/23274">Smithsonian’s Cotton Club program</a> records how Harlem’s nightclub showcased Black talent, including Duke Ellington and Cab Calloway, while excluding Black audiences. We honor those musicians, not that door policy. Club Cotton is an independent vision of shared culture: everyone should be able to enter, learn, create and enjoy the arts with dignity.</p>
      <p>Our work is not a reproduction of that label. It is an invitation to reclaim the honor of our own ancestry: making, teaching and preserving cultural memory, with the wearer’s comfort and autonomy at the center. Couture is a discipline, not a test of a person’s worth.</p>
      <section className="editorial-card editorial-card-spaced" aria-labelledby="the-artist"><div className="editorial-spotlight editorial-feature-spread"><div><h2 id="the-artist">Doechii, in her own right</h2>
      <p>Doechii earned the <a href="https://www.grammy.com/awards/categories/best-rap-album/2025/">2025 GRAMMY for Best Rap Album</a> for <em>Alligator Bites Never Heal</em>. In her <a href="https://www.grammy.com/news/2025-grammys-first-time-winners-sabrina-carpenter-chappell-roan/">acceptance speech</a>, she addressed the limiting stereotypes Black women encounter. The work and the achievement are hers. She does not need anyone else to speak on her behalf.</p><p><a className="button secondary" href="https://www.iamdoechii.com/">Explore Doechii’s official website and music</a></p><p><a href="https://www.umusicpub.com/us/artists/doechii">Official publishing artist profile</a> · <a href="https://www.youtube.com/@doechii">Official artist channel</a></p></div><figure className="editorial-spot-art"><a href="https://newsroom.spotify.com/2022-10-13/doechii-our-newest-us-radar-artist-brings-a-piece-of-florida-to-her-fans/"><Image src="https://storage.googleapis.com/pr-newsroom-wp/1/2022/10/Doechii-RADAR.jpeg" width={1440} height={1440} alt="Doechii sitting in a red theater seat wearing a striped ensemble with a sculptural ivory bodice and silver chains." unoptimized loading="lazy" referrerPolicy="no-referrer"/></a><figcaption className="editorial-note">Doechii’s 2022 RADAR editorial portrait, sourced from <a href="https://newsroom.spotify.com/2022-10-13/doechii-our-newest-us-radar-artist-brings-a-piece-of-florida-to-her-fans/">Spotify Newsroom</a>. All image rights remain with their owners; not included in the downloadable kit.</figcaption></figure></div></section>
      <div className="editorial-grid editorial-grid-cards">
        <section className="editorial-card editorial-card-spaced">
          <h3>Fashion as storytelling</h3>
          <p>Her <a href="https://www.vogue.com/slideshow/doechii-tour-style">Vogue tour-style interview</a> explores scholarly styling and credits stylist Sam Woolf; her <a href="https://www.vogue.com/article/doechii-glastonbury-vivienne-westwood-outfits">Glastonbury wardrobe</a> recognizes the work of Vivienne Westwood. We celebrate the artistry of the designers, stylists and ateliers alongside the performer.</p>
        </section>
        <section className="editorial-card editorial-card-spaced">
          <h3>She has already entered gaming</h3>
          <p><a href="https://newsroom.spotify.com/2022-10-13/doechii-our-newest-us-radar-artist-brings-a-piece-of-florida-to-her-fans/">Spotify’s 2022 RADAR announcement</a> records Doechii’s Swamp in Roblox’s Spotify Island. We respect that existing world; our original concept is neither a replica nor a continuation of it.</p>
        </section>
        <section className="editorial-card editorial-card-spaced">
          <h3>Music meets the runway</h3>
          <p><a href="https://www.20thcenturystudios.com/movies/the-devil-wears-prada-2">The Devil Wears Prada 2</a> credits Doechii and Lady Gaga’s “Runway.” <a href="https://thewaltdisneycompany.com/news/disney-movie-marketing/">Disney’s campaign recap</a> documents fashion, publishing and physical experiences alongside the film. A precedent for connecting media and lived culture, not a prediction of our own sales.</p>
        </section>
      </div>
      <section id="character-kit" className="editorial-card editorial-card-spaced" aria-labelledby="kit-title">
        <p className="eyebrow">VIOLET’S HOUSE OF GOOD FORM · ORIGINAL CONCEPT</p>
        <h2 id="kit-title">The Scholar-Commander</h2>
        <p>An independent ally who leads through knowledge, wit and respect. Her home is the Reed Assembly, an original conservatory-library and rehearsal space. She recruits collaborators for their skills, never asks them to surrender their voices, and leaves them free to decline.</p>
        <figure className="editorial-media-figure">
          <Image src="/images/swamp-princess-character-sheet.webp" width={1672} height={941} alt="Original Scholar-Commander wardrobe reference with front, profile and back views, embroidered fabric details and dispatch folio." unoptimized loading="lazy"/>
          <figcaption className="editorial-note">Illustrative wardrobe development only, not a fitted, manufactured or licensed product. Original design interpretation by Loptr Lab.</figcaption>
        </figure>
        <h3>Cut for a life in motion</h3>
        <p>Soft woven olive and charcoal, ivory collar, warm brass and oxblood detail; removable shoulder mantle, pleated cargo trousers, real pockets and stable footwear. The proposed Dispatch Folio is a non-weapon prop for creative briefs and optional local notes. No prototype engineering or fit testing has been completed.</p>
        <h3>Four proposed moments of play</h3>
        <ol><li>Arrival: Sterling welcomes the guest into the Reed Assembly.</li><li>Study: research credited sources and distinguish inspiration from permission.</li><li>Fit: explore garment ease, articulation and access in a visual or text alternative, without body measurements.</li><li>Dispatch: create a personal brief, export locally if desired and leave freely.</li></ol>
        <p>Concept stage only. A playable build, physical garment, accessory, teaser and native accessibility testing are proposed, not completed.</p>
        <p><a className="button primary" href={download} download>Download the character kit (PDF)</a></p>
        <p className="editorial-note">The full reading version is on this page. No account, purchase, tracking form or attachment exchange is required.</p>
      </section>
      <h2 id="positive-change">The next generation deserves better</h2>
      <p>The history of Ivy Park underscores the distinction between ownership and operational independence. In 2018, <a href="https://find-and-update.company-information.service.gov.uk/company/02317752/filing-history/MzI0Mzk4MjYwOGFkaXF6a2N4/document#page=37">Topshop’s filed accounts</a> record a $7 million transfer of the venture’s Ivy Park intellectual property to Parkwood. The <a href="https://www.prnewswire.com/news-releases/adidas-and-beyonce-announce-iconic-partnership-300824775.html">2019 Adidas partnership announcement</a> acknowledged Beyoncé’s ownership. A partner’s distribution capacity is valuable, but it should not become the only way an artist can manufacture or reach customers. Our proposed agreements would address ownership, source files, inventory, distribution and a practical exit before launch.</p>
      <p>Our invitation to artists, studios, makers and fashion professionals is practical: pay the person who does the work; credit the source; design the garment around the wearer; let each person choose what they share; and review results before expanding production. Make the means of creating and earning more accessible, not more conditional. That is how we intend to support positive change.</p>
      <section className="editorial-card editorial-card-spaced" aria-labelledby="brand-commitments">
        <h3 id="brand-commitments">Good form for brand decision-makers</h3>
        <ol>
          <li><strong>Know whom you serve.</strong> State your purpose and intended community plainly. Do not borrow a culture’s visibility while offering its people inferior service.</li>
          <li><strong>Design with, not merely for.</strong> Pay representative wearers and makers to test comfort, movement, fit, sizing, repair and accessibility. Publish what changed in response.</li>
          <li><strong>Protect the craft.</strong> Name and compensate designers, patternmakers, seamstresses, stylists and production artists. Preserve their credits and agreed rights through distribution.</li>
          <li><strong>Make the business terms honorable.</strong> Agree in writing on ownership, minimum guarantees, source materials, revenue reporting, inventory, returns and an exit that leaves each creator free to operate.</li>
          <li><strong>Show your work.</strong> Measure fit-related returns, customer satisfaction, on-time payment, accessible participation and repeat purchases. If a promise cannot be kept, disclose it and fix the service before another campaign.</li>
        </ol>
        <p>A brand need not be everything to everyone. Be honest about what you can do, serve the people you invite with distinction, and allow them to choose freely.</p>
      </section>
      <p><a href="https://ceo.loptrlab.com/ecosystem/projects/deaths-daughter/#armoury">Explore the Armoury and Death’s Daughter development roadmap.</a> <Link href="/creator-readiness/">See the general Creator Readiness pathway.</Link></p>
      <section id="rights" className="editorial-card editorial-card-spaced" aria-labelledby="rights-title">
        <h2 id="rights-title">A dedication, not a commercial license</h2>
        <p>This independent, unsolicited concept is offered to Doechii for consideration, without an expectation of a reply, purchase, endorsement or future work. She and her authorized team may request original project materials and discuss a written handover of rights Loptr Lab can lawfully provide. She may decline without penalty. Nothing is presumed accepted.</p>
        <p>© 2027 Loptr Lab / Dominique Devereaux, to the extent rights exist and are held. Human-directed, AI-assisted original concept. Public download is permitted solely for personal viewing and evaluation. No permission is granted for redistribution, adaptation, resale, merchandising, commercial use, game integration, training datasets or sublicensing without prior written permission from the relevant rights holder(s). Independent rights under applicable law remain unaffected.</p>
        <p>No artist name, likeness, trademark, music, existing character identity or third-party game assets are transferred or licensed. This is not authorized, endorsed, commissioned, sponsored or affiliated with Doechii, her team, or any referenced brand. All named parties retain their own rights.</p>
        <p>For a rights or handover discussion: <a href="mailto:questions@loptrlab.com">questions@loptrlab.com</a>.</p>
      </section>
    </article>
    <RelatedFieldNotes current="all-hail-the-swamp-princess"/>
    <SiteDirectoryFooter tagline="INDEPENDENT · FAN-LED · ACCESSIBLE · FIELD NOTES"/>
  </main>;
}
