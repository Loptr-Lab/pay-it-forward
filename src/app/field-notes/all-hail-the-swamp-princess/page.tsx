import Image from "next/image";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import MilestoneJourney from "./journey";
import OfficialArtistVideo from "../../components/OfficialArtistVideo";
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
  const source=readFileSync(join(process.cwd(),"src/app/field-notes/all-hail-the-swamp-princess/milestones.ink"),"utf8");
  const [entry,...knots]=source.trim().split(/^=== (\w+) ===\n/gm);
  const start=entry.trim().match(/^-> (\w+)$/)?.[1];
  const scenes:Record<string,{title:string;text:string;choices:{label:string;next:string}[]}>= {};
  for(let i=0;i<knots.length;i+=2){
    const [title,text,...lines]=knots[i+1].trim().split("\n");
    const choices=lines.flatMap(line=>{
      if(line==="-> END")return [];
      const choice=line.match(/^\* \[(.+)\] -> (\w+)$/);
      if(!choice)throw new Error("Unsupported milestone Ink line: "+line);
      return [{label:choice[1],next:choice[2]}];
    });
    scenes[knots[i]]={title,text,choices};
  }
  if(!start||!scenes[start]||Object.values(scenes).some(scene=>scene.choices.some(choice=>!scenes[choice.next])))throw new Error("Unresolved milestone Ink divert");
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
      <div className="pilot-actions"><a className="button primary" href="#15-for-5">15 for 5 · Choose your action</a><a className="button secondary" href="#journey">Walk through her career</a><a className="button secondary" href="#character-kit">Explore the character kit</a></div>
      <section className="editorial-card editorial-card-spaced" aria-labelledby="sterling-welcome">
        <p className="eyebrow">A WORD FROM STERLING · CLUB COTTON</p>
        <h2 id="sterling-welcome">Come on in, darling.</h2>
        <div className="editorial-spotlight editorial-feature-spread" id="sterling-introduction"><div>
        <p>Before you admire the dress, remember the hands that made it. Before you ask a young woman to prove she belongs, ask whether the door was ever built wide enough for her to enter. The women who came before us did not pass down their wisdom so we could spend another generation exchanging our dignity for admission.</p>
        <p>Here at Club Cotton, we remember who we are. We honor the work, pay the maker, fit the garment to the person and leave the next guest a little more room than we found. We have not gathered to point fingers at yesterday. We have gathered to decide what tomorrow deserves.</p>
        <p>Now, let me introduce a woman whose work speaks for itself. All hail the Swamp Princess.</p>
        <OfficialArtistVideo videoId="lZaHvDpctPU" title="BULLFROG | Swamp Sessions" caption="2024 · Swamp Sessions, before her GRAMMY."/>
        </div><figure className="editorial-spot-art"><Image src="/images/club-cotton-sterling-portrait.webp" width={1024} height={1536} alt="Sterling, a smiling older Black woman with silver curls, gold earrings, a plum scarf and cream lapel embroidered with cotton flowers." unoptimized/><figcaption className="editorial-note">Sterling · <a href="https://ceo.loptrlab.com/showreel/#club-cotton">Club Cotton</a>. Original concept: Dominique Devereaux; AI-assisted illustration.</figcaption></figure></div>
        <p className="editorial-note">Original fictional narration by Sterling, the Club Cotton concierge; not words attributed to Doechii.</p>
      </section>
      <h2 id="lineage">The house that remembers</h2>
      <div className="editorial-reading-flow">
      <p>Club Cotton honors Dominique Devereaux’s family lineage and the quiet knowledge handed down by women whose work made other lives possible. A contemporary precedent is Beyoncé and Tina Knowles’s House of Deréon, named to honor seamstress Agnèz Deréon, Beyoncé’s grandmother. In their <a href="https://www.oprah.com/oprahshow/designs-by-beyonce/all">2005 conversation with Oprah</a>, they traced their fashion practice through three generations of women. Beyoncé also honored her family’s craftsmanship in her <a href="https://www.vogue.com/article/beyonce-cfda-fashion-icon-speech">2016 CFDA Fashion Icon speech</a>.</p>
      <p>The name Club Cotton also makes a deliberate historical reversal. The <a href="https://transcription.si.edu/projects/nmaahc/23274">Smithsonian’s Cotton Club program</a> records how Harlem’s nightclub showcased Black talent, including Duke Ellington and Cab Calloway, while excluding Black audiences. We honor those musicians, not that door policy. Club Cotton is an independent vision of shared culture: everyone should be able to enter, learn, create and enjoy the arts with dignity.</p>
      <p>Our work is not a reproduction of that label. It is an invitation to reclaim the honor of our own ancestry: making, teaching and preserving cultural memory, with the wearer’s comfort and autonomy at the center. Couture is a discipline, not a test of a person’s worth.</p>
      </div>
      <section className="editorial-card editorial-card-spaced" aria-labelledby="the-artist"><div className="editorial-spotlight editorial-feature-spread"><div><h2 id="the-artist">Doechii, in her own right</h2>
      <p>Doechii earned the <a href="https://www.grammy.com/awards/categories/best-rap-album/2025/">2025 GRAMMY for Best Rap Album</a> for <em>Alligator Bites Never Heal</em>. In her <a href="https://www.grammy.com/news/2025-grammys-first-time-winners-sabrina-carpenter-chappell-roan/">acceptance speech</a>, she addressed the limiting stereotypes Black women encounter. The work and the achievement are hers. She does not need anyone else to speak on her behalf.</p><p><a className="button secondary" href="https://www.iamdoechii.com/">Explore Doechii’s official website and music</a></p><p><a href="https://www.umusicpub.com/us/artists/doechii">Official publishing artist profile</a> · <a href="https://www.youtube.com/@doechii">Official artist channel</a></p></div><figure className="editorial-spot-art"><a href="https://newsroom.spotify.com/2022-10-13/doechii-our-newest-us-radar-artist-brings-a-piece-of-florida-to-her-fans/"><Image src="https://storage.googleapis.com/pr-newsroom-wp/1/2022/10/Doechii-RADAR.jpeg" width={1440} height={1440} alt="Doechii sitting in a red theater seat wearing a striped ensemble with a sculptural ivory bodice and silver chains." unoptimized loading="lazy" referrerPolicy="no-referrer"/></a><figcaption className="editorial-note">Doechii’s 2022 RADAR editorial portrait, sourced from <a href="https://newsroom.spotify.com/2022-10-13/doechii-our-newest-us-radar-artist-brings-a-piece-of-florida-to-her-fans/">Spotify Newsroom</a>. All image rights remain with their owners; not included in the downloadable kit.</figcaption></figure></div></section>
      <section id="career-gallery" aria-labelledby="career-gallery-title">
        <p className="eyebrow">THE ARTIST’S PUBLIC RECORD · 2022–2027</p>
        <h2 id="career-gallery-title">See the work. Honor the makers.</h2>
        <section className="editorial-card editorial-card-spaced"><div className="editorial-spotlight">
            <figure className="editorial-media-figure"><a className="editorial-media-link" href="https://newsroom.spotify.com/2022-09-21/heres-your-first-look-at-planet-hip-hop-spotify-islands-latest-experience-on-roblox/"><Image src="https://storage.googleapis.com/pr-newsroom-wp/1/2022/09/PHH_16x9_5.jpg" width={1920} height={1080} alt="A Roblox avatar looks toward a portrait of Doechii framed in the green swamp environment." unoptimized loading="lazy" referrerPolicy="no-referrer"/></a><figcaption className="editorial-note">2022 · Spotify Newsroom, Planet Hip-Hop on Roblox.</figcaption></figure><div>
            <h3>Her own world</h3><p><a href="https://newsroom.spotify.com/2022-10-13/doechii-our-newest-us-radar-artist-brings-a-piece-of-florida-to-her-fans/">Spotify RADAR</a> introduced Doechii’s Swamp, inspired by her Florida roots. Our original concept is not a replica or sequel to her world.</p>
          </div></div></section>
        <div className="editorial-grid editorial-grid-cards">
          <section className="editorial-card editorial-card-spaced">
            <figure className="editorial-media-figure"><a className="editorial-media-link" href="https://www.vogue.com/slideshow/doechii-tour-style"><Image src="https://assets.vogue.com/photos/673794b8f6399981b883822f/master/w_1024,c_limit/3882.jpg" width={1024} height={1536} alt="Doechii in a navy pinstripe AKNVAS suit, photographed standing with her hands loosely clasped." unoptimized loading="lazy" referrerPolicy="no-referrer"/></a><figcaption className="editorial-note">2024 · David Jaelin, via Vogue. Atlanta tour look.</figcaption></figure>
            <h3>Fashion as storytelling</h3><p>Her <a href="https://www.vogue.com/slideshow/doechii-tour-style">tour-style interview</a> explores scholarly styling with Sam Woolf. Her <a href="https://www.vogue.com/article/doechii-glastonbury-vivienne-westwood-outfits">Glastonbury wardrobe</a> recognizes Vivienne Westwood.</p>
          </section>
          <section className="editorial-card editorial-card-spaced">
            <figure className="editorial-media-figure"><a className="editorial-media-link" href="https://www.vogue.com/slideshow/final-fitting-doechii-grammys-2025"><Image src="https://assets.vogue.com/photos/67a0f9bb3d0b3ad1426d6f50/2:3/w_1600,c_limit/2197320894" width={1600} height={2400} alt="Doechii accepts the 2025 GRAMMY in a custom gray Thom Browne jacket and dramatic tailored trousers." unoptimized loading="lazy" referrerPolicy="no-referrer"/></a><figcaption className="editorial-note">2025 · Johnny Nunez/Getty Images, via Vogue. Best Rap Album acceptance.</figcaption></figure>
            <h3>Best Rap Album</h3><p><a href="https://www.grammy.com/awards/categories/best-rap-album/2025/">Alligator Bites Never Heal</a> earned the 2025 award. <a href="https://www.vogue.com/slideshow/final-fitting-doechii-grammys-2025">Vogue’s final fitting</a> shows the craft of her four custom Thom Browne looks, not a commercially licensed design for our kit.</p>
          </section>
        </div>
        <section className="editorial-card editorial-card-spaced"><div className="editorial-spotlight">
            <figure className="editorial-media-figure"><a className="editorial-media-link" href="https://www.vogue.com/slideshow/doechii-2026-grammys"><Image src="https://assets.vogue.com/photos/6980fbf7557690a8cafb21f1/16:9/w_1280,c_limit/2259542821" width={1280} height={720} alt="Doechii smiling and holding her golden gramophone in the 2026 GRAMMY press room." unoptimized loading="lazy" referrerPolicy="no-referrer"/></a><figcaption className="editorial-note">2026 · Jeff Kravitz/FilmMagic, via Vogue.</figcaption></figure><div>
            <h3>Best Music Video</h3><p>The <a href="https://www.grammy.com/artists/doechii/57882/">Recording Academy’s artist record</a> credits her 2026 win for “Anxiety.” Vogue documents her Roberto Cavalli and Givenchy looks.</p>
          </div></div></section>
        <p className="editorial-note">Images are source-hosted editorial references linking to their owners’ original coverage. All rights remain with those owners. None of these photographs or game assets are included in the downloadable character kit.</p>
        <h3>2027 · Music meets the runway</h3>
        <p>Her <a href="https://www.grammy.com/artists/doechii/57882/">four 2027 GRAMMY nominations</a> include “Runway” with Lady Gaga and “girl, get up.” featuring SZA. <a href="https://www.20thcenturystudios.com/movies/the-devil-wears-prada-2">The Devil Wears Prada 2</a> credits the soundtrack collaboration. <a href="https://thewaltdisneycompany.com/news/disney-movie-marketing/">Disney’s campaign recap</a> shows the potential of film, fashion and physical experiences working together. Nominations are not wins.</p>
      </section>
      <MilestoneJourney start={start} scenes={scenes}/>
      <section id="collaborations" className="editorial-card editorial-card-spaced" aria-labelledby="collaborations-title">
        <p className="eyebrow">INFLUENCE WITHOUT BORDERS · CREDIT THE COLLABORATORS</p>
        <h2 id="collaborations-title">Her reach crosses genres</h2>
        <p>Doechii’s creative range is documented in released collaborations, not a hypothetical marketing opportunity. Explore these five routes into her work:</p>
        <div className="editorial-spotlight editorial-feature-spread">
          <section className="editorial-card"><h3>R&amp;B · SZA</h3><p><a href="https://www.universalmusic.ca/2022/07/22/doechii-and-sza-join-forces-for-a-mesmerizing-new-version-of-persuasive/">“Persuasive” (2022)</a> and <a href="https://www.grammy.com/songs/girl-get-up/">“girl, get up.”</a> connect rap, R&amp;B and the voices of two distinct artists.</p><p><a href="https://www.qobuz.com/us-en/album/persuasive-sza-doechii/xdlcrro0jnwgc">Buy the digital single on Qobuz</a>.</p></section>
          <section className="editorial-card"><h3>Club and electronic music · JT and KAYTRANADA</h3><p><a href="https://www.universalmusic.ca/2024/05/31/doechii-drops-alter-ego-swamp-mix-pack-featuring-remixes-by-kaytranada-precious-and-von-boch/">“Alter Ego (Swamp Mix)” (2024)</a> moves from Eurodance-inspired rap into a set of distinct DJ remixes.</p><p><a href="https://www.beatport.com/release/alter-ego-swamp-mix/5351228">Purchase the remix pack on Beatport</a>.</p></section>
          <section className="editorial-card"><h3>Pop · Katy Perry</h3><p><a href="https://www.universalmusic.ca/2024/09/20/katy-perrys-new-studio-album-143-is-out-today/">“I’m His, He’s Mine” (2024)</a> brings Doechii into club-pop and a shared performance at the VMAs.</p></section>
          <section className="editorial-card"><h3>Global pop and K-pop · JENNIE</h3><p><a href="https://www.sonymusic.ca/press_release/28432">“ExtraL” (2025)</a> is a collaboration with the BLACKPINK member on her solo project <em>Ruby</em>.</p><p><a href="https://www.qobuz.com/us-en/album/extral-jennie-doechii/r9tgobw165b4b">Buy the single on Qobuz</a>.</p></section>
          <section className="editorial-card"><h3>Film and dance-pop · Lady Gaga</h3><p><a href="https://www.grammy.com/artists/doechii/57882/">“Runway” (2026)</a> links pop, cinema and fashion; the two artists received 2027 GRAMMY nominations for the collaboration.</p><p><a href="https://www.qobuz.com/us-en/album/runway-lady-gaga-doechii/ylpaoxy0qbdc2">Buy the single on Qobuz</a>.</p></section>
          <section className="editorial-card"><h3>Nosebleeds · the victory lap</h3><OfficialArtistVideo videoId="AcIqoSLeATs" title="Nosebleeds (official audio)" caption="2025 · Best Rap Album victory lap."/></section>
        </div>
        <p>Dominique’s <a href="https://bsky.app/profile/ibloud.xyz/post/3lcnz764i6s2e">December 2024 reflection on Doechii’s NPR Tiny Desk concert</a> predates the awards and much of the later commentary. The work was worth recognizing before the industry’s accolades.</p>
      </section>
      <section id="reaction-accountability" className="editorial-card editorial-card-spaced" aria-labelledby="reaction-accountability-title">
        <h2 id="reaction-accountability-title">Change the incentives, not the artist</h2>
        <p>Reaction channels can introduce artists to audiences they could not otherwise reach. The same format can amplify hostility when personal attacks become monetizable content. The difference is in the editorial choices, not the identities of all people who watch or make reaction videos.</p>
        <ul className="editorial-reading-flow">
          <li><strong>May 2025:</strong> <a href="https://www.complex.com/music/a/alex-ocho/adin-ross-rips-doechii-over-viral-met-gala-clip-an-entitled-unintelligent-p">Complex reported Adin Ross’s criticism</a> after the Met Gala footage, including his claim that Doechii was an industry plant. That is his allegation, not a demonstrated fact.</li>
          <li><strong>May 2025:</strong> <a href="https://www.hotnewhiphop.com/910968-dj-akademiks-doechii-adin-ross-criticism-hip-hop-news">HotNewHipHop reported Akademiks’s response</a>: he defended her in the Met Gala backlash while discussing industry-promotion perceptions. This is counterevidence to a claim that he was directing Ross’s attacks.</li>
          <li><strong>January 2026:</strong> <a href="https://www.complex.com/music/a/backwoodsaltar/adin-ross-doechii-criticism-diss">Complex reported Ross renewing his criticism</a> after interpreting Doechii’s collaboration with SZA as a response to him. The song does not name Ross; the interpretation is not proof of its target.</li>
          <li><strong>December 2026:</strong> <a href="https://www.complex.com/pop-culture/a/backwoodsaltar/akademiks-tylil-boxing-challenge">Complex reported a conditional boxing challenge</a> involving Akademiks, Tylil and Ross’s promotion. We found no substantiated link between that proposed match and attacks on Doechii.</li>
        </ul>
        <div className="editorial-reading-flow">
        <p>Our founder questioned how online communities respond to disrespect toward women in music in a <a href="https://bsky.app/profile/ibloud.xyz/post/3mbtxunrlnk2c">January 7, 2026 Blacksky post</a>. Her separate <a href="https://bsky.app/profile/ibloud.xyz/post/3mbkm7hosos2k">January 3 reference to Shuri in <em>Black Panther: Wakanda Forever</em></a> uses fictional storytelling to reflect on responding to hostility. These are personal perspectives, not proof of any coordinated campaign or allegations made by commentators.</p>
        <p>Criticism of art is legitimate. Degrading a person, repeating unsupported claims or encouraging retaliation is not necessary to critique the work. We can support artists and music journalism by paying for music, crediting the people who make it, checking sources, and choosing not to reward abuse with engagement. We do not ask anyone to target or harass another person.</p>
        </div>
      </section>
      <section id="sterling-mind-your-manners" className="editorial-card editorial-card-spaced" aria-labelledby="sterling-manners-title">
        <p className="eyebrow">RADIO CLUB COTTON · A NOTE FROM STERLING</p>
        <div className="editorial-spotlight editorial-feature-spread"><div>
          <h2 id="sterling-manners-title">Mind Your Manners, darling.</h2>
          <p>There is room at this table for disagreement. There is no need to take away someone’s dignity to make a point. Let the work speak, give credit where it is due, and leave the door open for the next guest.</p>
          <p>Sent with love and graciousness,<br/>Sterling.</p>
          <p><a className="button secondary" href="https://suno.com/s/6daF9ezWhe0FJmn9">Listen to Mind Your Manners (Doechii Remix) on Suno</a></p>
          <p className="editorial-note">An independent, AI-assisted Club Cotton dedication by IBLoud_IVXX, hosted on Suno. Not an official remix, recording, collaboration or endorsement by Doechii. Sharing the original listening link; no audio file is reproduced or offered for sale here.</p>
        </div><figure className="editorial-spot-art"><a className="editorial-media-link" href="https://suno.com/s/6daF9ezWhe0FJmn9"><Image src="https://cdn2.suno.ai/image_large_8e0ba230-0fc7-42d9-8d2e-a36c93c5ebea.jpeg" width={1024} height={1024} alt="Cover artwork for Sterling’s Mind Your Manners dedication." unoptimized loading="lazy" referrerPolicy="no-referrer"/></a><figcaption className="editorial-note">Cover artwork from IBLoud_IVXX’s Suno release.</figcaption></figure></div>
      </section>
      <section id="15-for-5" className="editorial-card editorial-card-spaced" aria-labelledby="swamp-action-title">
        <p className="eyebrow">PLAY IT FORWARD · WELCOME TO THE REVOLUTION</p>
        <div className="editorial-spotlight editorial-feature-spread editorial-spotlight-balanced"><div>
          <h2 id="swamp-action-title">15 for 5 · The next five minutes are yours.</h2>
          <p>Take fifteen seconds to choose one thing: listen to Doechii on her official channels, discover a maker whose work you admire, or share a credited article about her actual accomplishments.</p><p>If you choose to purchase music, the Capitol Store lists physical releases and Qobuz offers digital downloads. Prices and availability are set by the sellers. You can also rest or simply leave. No timer, required payment, pledge, sign-up or obligation to post.</p>

        </div><figure className="editorial-spot-art"><Image src="/campaign/2027/15-for-5.png" width={1080} height={1350} alt="15 for 5. Fifteen seconds to choose, five minutes for you. One person can change a life. Theirs." unoptimized loading="lazy"/><figcaption className="editorial-note">The free Play It Forward action card.</figcaption></figure></div>
        <div className="pilot-actions"><a className="button primary" href="https://shop.capitolmusic.com/collections/doechii">Purchase her music · Capitol Store</a><a className="button secondary" href="https://www.qobuz.com/us-en/album/alligator-bites-never-heal-doechii/pisgp8ehfuiyb">Buy Alligator Bites Never Heal digitally</a><a className="button secondary" href="https://www.iamdoechii.com/">Explore her official channels</a><a className="button secondary" href="https://www.vogue.com/slideshow/doechii-tour-style">Learn about her collaborators</a><Link className="button secondary" href="/#15-for-5">Join the free 15 for 5 campaign</Link></div>
      </section>
      <section id="character-kit" className="editorial-card editorial-card-spaced" aria-labelledby="kit-title">
        <p className="eyebrow">VIOLET’S HOUSE OF GOOD FORM · ORIGINAL CONCEPT</p>
        <h2 id="kit-title">The Scholar-Commander</h2>
        <p>An independent ally who leads through knowledge, wit and respect. Her home is the Reed Assembly, an original conservatory-library and rehearsal space. She recruits collaborators for their skills, never asks them to surrender their voices, and leaves them free to decline.</p>
        <figure className="editorial-media-figure">
          <Image src="/images/swamp-princess-character-sheet.webp" width={1672} height={941} alt="Original Scholar-Commander wardrobe reference with front, profile and back views, embroidered fabric details and dispatch folio." unoptimized loading="lazy"/>
          <figcaption className="editorial-note">Illustrative wardrobe development only, not a fitted, manufactured or licensed product. Original design interpretation by Loptr Lab.</figcaption>
        </figure>
        <div className="editorial-feature-spread editorial-followup">
          <div>
            <h3>Cut for a life in motion</h3>
            <p>Soft woven olive and charcoal, ivory collar, warm brass and oxblood detail; removable shoulder mantle, pleated cargo trousers, real pockets and stable footwear. The proposed Dispatch Folio is a non-weapon prop for creative briefs and optional local notes. No prototype engineering or fit testing has been completed.</p>
            <p>Concept stage only. A playable build, physical garment, accessory, teaser and native accessibility testing are proposed, not completed.</p>
          </div>
          <div>
            <h3>Four proposed moments of play</h3>
            <ol><li>Arrival: Sterling welcomes the guest into the Reed Assembly.</li><li>Study: research credited sources and distinguish inspiration from permission.</li><li>Fit: explore garment ease, articulation and access in a visual or text alternative, without body measurements.</li><li>Dispatch: create a personal brief, export locally if desired and leave freely.</li></ol>
          </div>
        </div>
        <div className="editorial-feature-spread">
          <div><p><a className="button primary" href={download} download>Download the character kit (PDF)</a></p></div>
          <div><p className="editorial-note">The full reading version is on this page. No account, purchase, tracking form or attachment exchange is required.</p></div>
        </div>
      </section>
      <h2 id="positive-change">The next generation deserves better</h2>
      <div className="editorial-spotlight editorial-feature-spread editorial-spotlight-balanced"><div>
      <p>The history of Ivy Park underscores the distinction between ownership and operational independence. In 2018, <a href="https://find-and-update.company-information.service.gov.uk/company/02317752/filing-history/MzI0Mzk4MjYwOGFkaXF6a2N4/document#page=37">Topshop’s filed accounts</a> record a $7 million transfer of the venture’s Ivy Park intellectual property to Parkwood. The <a href="https://www.prnewswire.com/news-releases/adidas-and-beyonce-announce-iconic-partnership-300824775.html">2019 Adidas partnership announcement</a> acknowledged Beyoncé’s ownership. A partner’s distribution capacity is valuable, but it should not become the only way an artist can manufacture or reach customers. Our proposed agreements would address ownership, source files, inventory, distribution and a practical exit before launch.</p>
      <p>Our invitation to artists, studios, makers and fashion professionals is practical: pay the person who does the work; credit the source; design the garment around the wearer; let each person choose what they share; and review results before expanding production. Make the means of creating and earning more accessible, not more conditional. That is how we intend to support positive change.</p>
      </div>
        <figure className="editorial-media-figure" id="ivy-park-reference"><a className="editorial-media-link" href="https://news.adidas.com/innovations/adidas-x-ivy-park-and-peloton-launch-first-collaborative-collection/s/07812128-bd26-4621-b714-14e78dec19a6"><Image src="https://preview.thenewsmarket.com/Previews/ADID/StillAssets/1920x1080/596952.jpg" width={1920} height={1080} alt="IVY PARK campaign model in an olive athletic top and black trousers with lime stripes, balancing dynamically with arms extended." unoptimized loading="lazy" referrerPolicy="no-referrer"/></a><figcaption className="editorial-note">2021 · adidas × IVY PARK × Peloton. The capsule included apparel from XXS to 3XL, with pieces designed for layering and movement. Campaign photograph: <a href="https://news.adidas.com/innovations/adidas-x-ivy-park-and-peloton-launch-first-collaborative-collection/s/07812128-bd26-4621-b714-14e78dec19a6">adidas Newsroom</a>. Editorial reference only; image rights remain with their owners.</figcaption></figure>
      </div>
      <section className="editorial-card editorial-card-spaced" aria-labelledby="brand-commitments">
        <h3 id="brand-commitments">Good form for brand decision-makers</h3>
        <ol className="editorial-reading-flow">
          <li><strong>Know whom you serve.</strong> State your purpose and intended community plainly. Do not borrow a culture’s visibility while offering its people inferior service.</li>
          <li><strong>Design with, not merely for.</strong> Pay representative wearers and makers to test comfort, movement, fit, sizing, repair and accessibility. Publish what changed in response.</li>
          <li><strong>Protect the craft.</strong> Name and compensate designers, patternmakers, seamstresses, stylists and production artists. Preserve their credits and agreed rights through distribution.</li>
          <li><strong>Make the business terms honorable.</strong> Agree in writing on ownership, minimum guarantees, source materials, revenue reporting, inventory, returns and an exit that leaves each creator free to operate.</li>
          <li><strong>Show your work.</strong> Measure fit-related returns, customer satisfaction, on-time payment, accessible participation and repeat purchases. If a promise cannot be kept, disclose it and fix the service before another campaign.</li>
        </ol>
        <p className="editorial-reading-close">A brand need not be everything to everyone. Be honest about what you can do, serve the people you invite with distinction, and allow them to choose freely.</p>
      </section>
      <p><a href="https://ceo.loptrlab.com/ecosystem/projects/deaths-daughter/#armoury">Explore the Armoury and Death’s Daughter development roadmap.</a> <Link href="/creator-readiness/">See the general Creator Readiness pathway.</Link></p>
      <section id="rights" className="editorial-card editorial-card-spaced" aria-labelledby="rights-title">
        <h2 id="rights-title">A dedication, not a commercial license</h2>
        <div className="editorial-reading-flow">
        <p>This independent, unsolicited concept is offered to Doechii for consideration, without an expectation of a reply, purchase, endorsement or future work. She and her authorized team may request original project materials and discuss a written handover of rights Loptr Lab can lawfully provide. She may decline without penalty. Nothing is presumed accepted.</p>
        <p>© 2027 Loptr Lab / Dominique Devereaux, to the extent rights exist and are held. Human-directed, AI-assisted original concept. Public download is permitted solely for personal viewing and evaluation. No permission is granted for redistribution, adaptation, resale, merchandising, commercial use, game integration, training datasets or sublicensing without prior written permission from the relevant rights holder(s). Independent rights under applicable law remain unaffected.</p>
        <p>No artist name, likeness, trademark, music, existing character identity or third-party game assets are transferred or licensed. This is not authorized, endorsed, commissioned, sponsored or affiliated with Doechii, her team, or any referenced brand. All named parties retain their own rights.</p>
        </div>
        <p>For a rights or handover discussion: <a href="mailto:questions@loptrlab.com">questions@loptrlab.com</a>.</p>
      </section>
    </article>
    <RelatedFieldNotes current="all-hail-the-swamp-princess"/>
    <SiteDirectoryFooter tagline="INDEPENDENT · FAN-LED · ACCESSIBLE · FIELD NOTES"/>
  </main>;
}
