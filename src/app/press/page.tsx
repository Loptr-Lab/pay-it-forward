import { SITE_ORIGIN, definePageMetadata } from "@/lib/site-metadata";
import Link from "next/link";
import type { Metadata } from "next";
import Breadcrumbs from "../components/Breadcrumbs";
import SiteDirectoryFooter from "../components/SiteDirectoryFooter";
const canonical = SITE_ORIGIN + "/press/";
const description = "Independent reporting, artist announcements, ticketing sources and editorial contacts for Are You Ready for 2027?";
export const metadata: Metadata = definePageMetadata({ title:"Press & Media | PLAY IT FORWARD",description,alternates:{canonical},openGraph:{title:"Press & Media · Are You Ready for 2027?",description,url:canonical,type:"website"},twitter:{card:"summary",title:"Press & Media",description} });
const articles = [
  [
    "ren",
    "Pop Scoop · Dec 11, 2026",
    "Second Wembley show and the third-show challenge",
    "Coverage of the April date, live return and State of the Arts.",
    "https://www.popscoop.org/2026/12/11/ren-adds-second-wembley-arena-show-following-rapid-sell-out/"
  ],
  [
    "ren",
    "Flavourmag · Dec 11, 2026",
    "Second OVO Arena Wembley show",
    "Ren’s invitation to fans and the December 15 sale.",
    "https://www.flavourmag.co.uk/ren-second-ovo-arena-wembley-show-24-april-2027/"
  ],
  [
    "ren",
    "Pop Scoop · Dec 5, 2026",
    "First solo headline show in over seven years",
    "The first arena announcement and theatrical production context.",
    "https://www.popscoop.org/2026/12/05/ren-announces-first-solo-headline-show-in-over-seven-years-at-wembley-arena/"
  ],
  [
    "ren",
    "Flavourmag · Dec 4, 2026",
    "First arena show and State of the Arts",
    "December release plans and the original Wembley announcement.",
    "https://www.flavourmag.co.uk/ren-first-headline-show-seven-years-ovo-arena-wembley/"
  ],
  [
    "ren",
    "Rock Sound · Nov 5, 2026",
    "Visionary Artist Award",
    "Ren’s 2026 award and creative work.",
    "https://rocksound.tv/news/ren-wins-the-visionary-artist-award-rock-sound-awards-2026"
  ],
  [
    "ren",
    "High Times · Sep 3, 2026",
    "Inpatient / Asylum review",
    "A critic’s perspective on the Ren and Chris Webby collaboration.",
    "https://hightimes.com/culture/music/inpatient-ren-chris-webby-asylum-review/"
  ],
  [
    "bands",
    "MELODIC Magazine · Jun 4, 2026",
    "Where music meets magic: Moonbloom",
    "Original tour announcement, The Wilt to Live and NOT A TOY / Austin Giorgio support. Some dates later changed.",
    "https://www.melodicmag.com/news/tour-dates/where-music-meets-magic-voila-announces-the-moonbloom-tour/"
  ],
  [
    "bands",
    "FullMoon · Dec 4, 2026 concert",
    "VOILÀ + NOT A TOY + Austin Giorgio",
    "Czech-language live coverage of Prague, including DEVOUR.",
    "https://www.fullmoonzine.cz/voila-not-a-toy-austin-giorgio/"
  ],
  [
    "bands",
    "Scene & Sound · Jun 2026",
    "Moonbloom tour announcement",
    "US and European lineups; check later changes against venue records.",
    "https://www.sceneandsound.com/news/m5c753r7p7mw9ro6cmr3h9cde5sqbn"
  ],
  [
    "access",
    "ImJustBrighton · Dec 2026",
    "Wembley presale and accessible tickets",
    "The first-show accessible-ticket process; check official updates for later dates.",
    "https://www.imjustbrighton.co.uk/brighton-news/ren-wembley-accessible-tickets-axs-digital-access-pass-presale-dates"
  ],
  [
    "token",
    "Cinema Express · Mar 12, 2026",
    "Aari Aari from Dhurandhar: The Revenge",
    "The soundtrack single brings together Indian vocalists and rap contributions by Reble and Token.",
    "https://www.cinemaexpress.com/hindi/news/2026/Mar/12/aari-aari-from-dhurandhar-the-revenge-out"
  ],
  [
    "token",
    "twnty three · 2026",
    "Token announces I'm Leaving Soon",
    "Artist publicity: July 24 release through his own label, Never Too Different.",
    "https://twntythree.com/token-announces-new-album-im-leaving-soon/"
  ],
  [
    "token",
    "Variety India · Dec 11, 2026",
    "Shashwat Sachdev's Avengers: Doomsday India anthem",
    "Standalone India campaign track with Jasmine Sandlas, Token and Ellisar; live premiere announced for December 14.",
    "https://varietyindia.com/shashwat-sachdev-composes-track-for-avengers-doomsday-in-global-first-for-india/"
  ],
  [
    "token",
    "The Indian Express · Dec 11, 2026",
    "Vailiyaan de Sardaar: the Indian theme",
    "Coverage of Marvel's localized promotional music collaboration.",
    "https://indianexpress.com/article/entertainment/hollywood/vailiyaan-de-sardaar-shashwat-sachdev-packs-a-powerful-punch-with-avengers-doomsdays-indian-theme-11001749/lite/"
  ]
];
function Coverage({group}:{group:string}) {return <div className="press-grid">{articles.filter(item=>item[0]===group).map(([,outlet,title,summary,url])=><a key={url} className="press-card" href={url} rel="noreferrer"><span>{outlet}</span><h3>{title}</h3><p>{summary}</p><b>READ AT SOURCE ↗</b></a>)}</div>}
export default function Press(){return <main className="experience-page">
<header className="experience-nav"><Link className="wordmark" href="/">PIF<span>✳</span></Link><nav aria-label="Press pathways"><Link href="/#event">2027 outlook</Link><Link href="/tour-resilience/london/#wembley-ticket-access">Wembley</Link><Link href="/artists/not-a-toy/">Artist adventures</Link><Link href="/field-notes/media-resources/">Editorial contacts</Link><Link href="/">Home</Link></nav></header>
<Breadcrumbs items={[{label:"Home",href:"/"},{label:"Press & Media",href:"/press/"}]}/>
<section className="experience-hero"><p className="eyebrow">ARE YOU READY FOR 2027? · RESEARCH REVIEWED DECEMBER 13</p><h1>PRESS &amp;<br/><em>MEDIA.</em></h1><p className="experience-lede">The receipts behind the campaign. Independent reporting and primary announcements about the artists and the industry, not coverage or endorsements of Play It Forward.</p><div className="hero-actions"><a className="button primary" href="#ren">REN &amp; WEMBLEY ↓</a><a className="button secondary" href="#bands">NOT A TOY &amp; VOILÀ ↓</a><a className="button secondary" href="#token">TOKEN ↓</a><a className="button secondary" href="#access">TICKETING &amp; ACCESS ↓</a><a className="button secondary" href="#art-with-purpose">ART WITH PURPOSE ↓</a><Link className="button secondary" href="/field-notes/media-resources/#artist-contacts">ARTIST CONTACTS ↗</Link><Link className="button secondary" href="/field-notes/media-resources/">EDITORIAL CONTACTS ↗</Link></div></section>
<section className="press-library" id="ren"><h2>REN DOES<br/><em>WEMBLEY.</em></h2><Coverage group="ren"/><p className="press-note">December 11 reports differ on the exact sell-out time (four versus twenty-five minutes). We report the sell-out, not a reconciled time or audited queue performance.</p><Link className="button primary" href="/tour-resilience/london/#wembley-ticket-access">TICKETS &amp; THIRD-SHOW CHALLENGE ↗</Link><p><a href="https://made-sick.org/directory.html#artist-ren">Ren’s public record on Made-Sick ↗</a></p></section>
<section className="press-library" id="bands"><h2>NOT A TOY<br/><em>× VOILÀ.</em></h2><Coverage group="bands"/><div className="hero-actions"><Link className="button primary" href="/artists/not-a-toy/">ARTIST ADVENTURE ↗</Link><Link className="button secondary" href="/artists/not-a-toy/#press">EARLIER INTERVIEWS &amp; REVIEWS ↗</Link><Link className="button secondary" href="/music/devour/">DEVOUR ↗</Link></div></section>
<section className="press-library" id="token"><p className="eyebrow">CROSS-MEDIA COLLABORATION · INDIA</p><h2>TOKEN.<br/><em>FROM SOUNDTRACK TO FRANCHISE CAMPAIGN.</em></h2><Coverage group="token"/><p className="press-note">Aari Aari is a soundtrack release; Vailiyaan De Sardaar is a separate promotional commission. No in-film Marvel placement or contractual details are established. <a href="https://www.youtube.com/watch?v=L6FKFGJI3Po">Aari Aari official launch credits</a> · <a href="https://www.youtube.com/watch?v=KprwPtwmnKA">Marvel Music official single</a>.</p><Link className="button primary" href="/artists/token/">MORTIS BY CANDLELIGHT · FOR TOKEN ↗</Link></section>
<section className="press-library" id="access"><h2>ACCESS<br/><em>MATTERS.</em></h2><Coverage group="access"/><p>Official sources take precedence when booking. The separate disability-access-only proposal and third show do not have confirmed dates.</p><div className="hero-actions"><Link className="button primary" href="/tour-resilience/london/#accessible-show">ACCESSIBLE SHOW OUTLOOK ↗</Link><Link className="button secondary" href="/field-notes/who-pays-when-the-software-fails/">TICKETING ACCOUNTABILITY ↗</Link></div></section>
<section className="route-stops" id="primary-sources"><p className="eyebrow">PRIMARY SOURCES · NOT PRESS COVERAGE</p><h2>CHECK THE<br/><em>ORIGINAL.</em></h2><div className="route-cards route-cards-balanced"><article className="route-card"><h3>Ren and Wembley</h3><p><a href="https://renmakesmerch.com/pages/live-shows">Official artist updates</a> · <a href="https://www.ovoarena.co.uk/events/detail/ren">March venue listing</a> · <a href="https://www.ovoarena.co.uk/events/detail/ren-1">April venue listing</a> · <a href="https://www.ovoarena.co.uk/accessibility">Venue accessibility</a></p></article><article className="route-card"><h3>Artist catalogs</h3><p><a href="https://renmakesmusic.bandcamp.com/album/asylum">Asylum</a> · <a href="https://music.apple.com/us/artist/not-a-toy/1510814882">NOT A TOY</a> · <a href="https://voilamusic.bandcamp.com/music">VOILÀ</a> · <a href="https://www.wearevoila.com/tour">VOILÀ tour</a></p></article><article className="route-card"><h3>Independent music and reactors</h3><p><a href="https://daily.bandcamp.com/features/bandcamp-fridays">Bandcamp Daily: 2027 schedule</a> · <a href="https://renmakesmusic.lnk.to/exploreYD">Ren official channels and reactor claim-release form</a></p></article></div></section>
<section className="press-library" id="lily-fangz"><p className="eyebrow">INDEPENDENT HIP-HOP · POETRY · WORDPLAY</p><h2>LILY FANGZ.<br/><em>THE WORDSMITH.</em></h2><p><a href="https://cmhof.org/music-news/the-women-of-colorado-hip-hop/">Colorado Music Hall of Fame · The Women of Colorado Hip-Hop (2021)</a> · <a href="https://thenewmonastics.buzzsprout.com/1940753/episodes/14205754-tuning-the-moment-the-spirituality-of-hip-hop-and-performance-with-lily-fangz">The New Monastics interview (2024)</a> · <a href="https://shangrilafest.com/lineup/">Shangri-La festival lineup (2026)</a></p><Link className="button secondary" href="/artists/lily-fangz/#press">ARTIST PRESS &amp; VIDEO LIBRARY ↗</Link></section>
 <section className="press-library" id="art-with-purpose"><p className="eyebrow">ART WITH PURPOSE · VOICES &amp; ACCESS</p><h2>ART AS<br/><em>TESTIMONY.</em></h2><p>Explore the artists’ own words on creative expression, equality, autonomy and access. These editorial connections do not establish a formal alliance with Ren or Play It Forward.</p><div className="route-cards route-cards-balanced"><article className="route-card"><h3>Santa Salut</h3><p>Equality, identity and the collective voice of hip-hop.</p><p><a href="https://madamerap.com/en/santa-salut-the-key-is-to-base-feminism-on-love-not-anger/">Madame Rap interview ↗</a> · <a href="https://imperioh2.cl/breves/258556-cypherfem/">2026 Cypher FEM Chile coverage ↗</a></p><Link className="button secondary" href="/artists/santa-salut/">ARTIST MEDIA ↗</Link></article><article className="route-card"><h3>SOFIA ISELLA</h3><p>Autonomy, gender and social conditioning through music and poetry.</p><p><a href="https://www.elle.com/culture/music/a70885954/sofia-isella-women-in-music-interview-2026/">ELLE interview ↗</a> · <a href="https://officemagazine.net/sofia-isella-snow-angel-mud">Office Magazine ↗</a></p><Link className="button secondary" href="/artists/sofia-isella/">ARTIST MEDIA ↗</Link></article><article className="route-card"><h3>Lily Fangz</h3><p>Creative expression, poetry and community.</p><Link href="/artists/lily-fangz/">The Wordsmith ↗</Link></article><article className="route-card"><h3>Ren · Project Lyme</h3><p>Invisible illness, access and patient advocacy.</p><a href="#project-lyme">From the runway to the research room ↓</a></article></div><p><Link href="/field-notes/media-resources/#artist-contacts">Artist management, booking and press contacts ↗</Link></p></section><section className="press-library" id="project-lyme"><p className="eyebrow">ART WITH PURPOSE · INVISIBLE ILLNESS</p><h2>FROM THE RUNWAY<br/><em>TO THE RESEARCH ROOM.</em></h2><p>Independent artists are contributors to the creative economy. Access, rest and health advocacy belong in the conversation.</p><figure className="wild-web-artwork"><a href="https://projectlyme.org/event/projectlabcoat2025/"><img src="https://projectlyme.org/wp-content/uploads/2025/07/ProjectLabCoatHeader-1024x309.jpg" alt="Fierce Fashion Fighting Lyme — Project Lab Coat 2025 event artwork" loading="lazy"/></a><figcaption>Official Project Lyme event artwork. Rights remain with their respective holders.</figcaption></figure><div className="route-cards"><article className="route-card"><h3>September 13, 2025 · Project Lab Coat</h3><p>Ren participated in the New York Fashion Week runway event supporting Lyme disease awareness with Project Lyme, Global Lyme Alliance and LymeLight Foundation.</p><p><a href="https://projectlyme.org/event/projectlabcoat2025/">Official event archive ↗</a> · <a href="https://www.fox5ny.com/video/1706844">FOX 5 New York video coverage ↗</a> · <a href="https://www.lymedisease.org/walked-fashion-runway-for-lyme/">LymeDisease.org participant report ↗</a> · <a href="https://projectlabcoat.com/press-media/">Event press library ↗</a></p></article><article className="route-card"><h3>September 14, 2026 · Ten years of Project Lyme</h3><p>Project Lyme marked its tenth anniversary at Gotham Hall in New York. No Ren appearance at this event is asserted.</p><a href="https://projectlyme.org/event/the-tenth-anniversary-gala-an-evening-of-purpose/">Official anniversary archive ↗</a></article><article className="route-card"><h3>November 18–20, 2026 · Patient voices and research</h3><p>PolyBio’s Convergence Summit took place in Cambridge, Massachusetts, with Ren speaking about his lived experience. This was a separate event from the New York runway.</p><p><a href="https://polybio.org/virtual-summit/">Official summit ↗</a> · <a href="https://www.prnewswire.com/news-releases/polybio-announces-inaugural-convergence-summit-on-pathogen-persistence-across-chronic-disease-and-aging-302940901.html">Summit press announcement ↗</a></p></article><article className="route-card"><h3>Project Lyme</h3><p>Explore education, advocacy and support directly through the organization.</p><a href="https://projectlyme.org/">Project Lyme ↗</a><p><a href="https://made-sick.org/directory.html#resources">Made-Sick community resources ↗</a></p></article></div><div className="adventure-info-row"><section className="quest-intro"><h3>Ren on Lyme Disease</h3><p>PolyBio Convergence Summit presentation, published December 13, 2026. A patient’s account is not medical advice.</p><p><a href="https://made-sick.org/directory.html#resource-project-lyme">Project Lyme’s Made-Sick resource card ↗</a></p></section><div><div className="music-video-frame"><iframe src="https://www.youtube-nocookie.com/embed/ja5ogUGVuV4" title="Ren on Lyme Disease — PolyBio Convergence Summit" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /></div><p><a href="https://www.youtube.com/watch?v=ja5ogUGVuV4">Watch on YouTube ↗</a></p></div></div><p className="disclaimer">Independent editorial resources, not confirmed partnerships or medical advice. No personal health disclosure or donation required.</p><Link href="/artists/lily-fangz/">Return to the Wordsmith adventure ↗</Link> · <Link href="/tour-resilience/london/">Ren’s accessibility adventure ↗</Link></section><section className="route-bottom"><h2>FOR THE<br/><em>MEDIA.</em></h2><p>Use original sources for fact checks. No artist affiliation, interview access or press credentials are implied. Use the existing public editorial contact directory for legitimate inquiries.</p><div className="hero-actions"><Link className="button primary" href="/field-notes/media-resources/">PITCH RESOURCES &amp; CONTACTS ↗</Link><Link className="button secondary" href="/field-notes/">FIELD NOTES ↗</Link><Link className="button secondary" href="/#event">2027 OUTLOOK ↗</Link></div></section><SiteDirectoryFooter/></main>}
