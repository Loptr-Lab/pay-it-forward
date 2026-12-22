import { SITE_ORIGIN, definePageMetadata } from "@/lib/site-metadata";
import Link from "next/link";
import type { Metadata } from "next";
import Breadcrumbs from "../../components/Breadcrumbs";
import SiteDirectoryFooter from "../../components/SiteDirectoryFooter";
const path="/artists/token/";
export const metadata: Metadata=definePageMetadata({title:"Mortis by Candlelight — For Token | PLAY IT FORWARD",description:"A personal dedication about a death doula, a student, faith, remembrance and beginning another chapter through DUET.",alternates:{canonical:SITE_ORIGIN+path}});
export default function Token(){return <main className="experience-page artist-adventure">
<header className="experience-nav"><Link className="wordmark" href="/">PIF<span aria-hidden="true">✳</span></Link><nav aria-label="Main navigation"><Link href="/#tour">Artists</Link><Link href="/field-notes/">Field Notes</Link><Link href="/every-day/">Hello, Every Day</Link></nav></header>
<Breadcrumbs items={[{label:"Home",href:"/"},{label:"Token",href:path}]}/>
<section className="pilot-feature" aria-labelledby="feature-title"><div className="pilot-copy"><p className="eyebrow">PLAY IT FORWARD · A PERSONAL DEDICATION</p>
<h1 id="feature-title">Mortis by Candlelight<br/><em>For Token.</em></h1>
<p className="pilot-lede">A death doula and a student. Walking with someone through death, and learning how to live into another chapter.</p>
<div className="hero-actions"><a className="button primary" href="#listen">LISTEN TO TOKEN ↓</a><Link className="button secondary" href="/playtest/">COMMUNITY PLAYTEST ↗</Link></div></div><article className="route-card"><h3>A personal dedication</h3><p>Token is the reason I just could not stop. I believe that journey made a difference in both our lives. I can speak for what it changed in mine; his experience is his to tell.</p>
<p>This is not a story about defeating death. It is about being present when a chapter ends, about the importance of how we look at our lives, how we play the game, and what we choose to carry forward.</p>
</article></section><section className="route-stops" id="listen"><h2>Listen to the artist</h2><p>In his September 2022 interview with Samantha De Leon for Lyrical Lemonade, Token described his discomfort with connecting his father’s death to business conversations and viewing statistics. In his later Mundane interview about I’m Leaving Soon, he explained how loss clarified what matters to him, including the impact his work has on others. Those accounts are a reason to keep this dedication separate from a sales campaign.</p>
<p>Before exploring our game, spend time with Token’s own work. His music belongs to him, and his story deserves to be heard on his terms.</p>
<div className="route-cards route-cards-balanced">
<section className="route-card"><h3>A Prayer</h3><div className="music-video-frame"><iframe src="https://www.youtube-nocookie.com/embed/qKEJi2Dqt5s" title="Token — A Prayer" loading="lazy" allowFullScreen /></div><p><a href="https://www.youtube.com/watch?v=qKEJi2Dqt5s">Watch on YouTube</a> · <a href="https://blog.lyricallemonade.com/p/a-prayer-token/">Lyrical Lemonade interview</a></p></section>
<section className="route-card"><h3>ROOKIE</h3><div className="music-video-frame"><iframe src="https://www.youtube-nocookie.com/embed/OjAFhd8X8HM" title="Token — ROOKIE" loading="lazy" allowFullScreen /></div><p><a href="https://www.youtube.com/watch?v=OjAFhd8X8HM">Watch on YouTube</a></p></section>
</div>
<p><a href="https://mundanemag.com/token-faces-mortality-growth-and-radical-honesty-on-im-leaving-soon/">Read the I’m Leaving Soon interview</a> and <a href="https://www.nevertoodifferent.com/">visit Never Too Different to support the artist directly.</a></p>
</section>
<div className="adventure-info-row"><section className="quest-intro" id="dedication"><h2>The death doula and the student</h2>
<p>A death doula accompanies rather than directs. A student learns, questions and discovers a way forward. Neither role requires having all the answers. Sometimes the teacher learns from the student, too.</p>
<p>God is the central character in the story I am telling. My understanding of Jesus as a Jewish teacher informs how I approach companionship, compassion and renewal. That is my faith perspective, not a statement about Token’s beliefs.</p>
</section>
<section className="quest-intro" id="doomsday"><h2>From bereavement to another chapter</h2><p>Alongside Ren, I regard Token as one of our greatest success stories in Play It Forward. His achievements belong to him. His opportunity to work on the Avengers: Doomsday India publicity campaign is a reason to celebrate the artist and listen to his own account.</p><div className="music-video-frame"><iframe src="https://www.youtube-nocookie.com/embed/dSswTYConIE" title="Token — How I Got A Song On Avengers: Doomsday" loading="lazy" allowFullScreen /></div><p><a href="https://www.youtube.com/watch?v=dSswTYConIE">Watch Token’s account</a> · <Link href="/press/#token">Campaign coverage</Link></p></section>
</div><div className="adventure-info-row"><section className="quest-intro" id="first-encounter"><h2>First Encounter</h2>
<p>In DUET, a player can sit with a newcomer and teach a move that the newcomer can carry to another table. We can honor what we inherited without asking anyone to relive a loss. Guided demonstrations, unrated matches and beginners are welcome in the Mortis by Candlelight community playtest.</p>
<p>There is no requirement to disclose grief, explain your faith, win a match or purchase anything to belong at the table. This is a game and an invitation to companionship, not a clinical or bereavement service.</p>
<aside className="editorial-callout editorial-callout-spaced"><strong>What did someone teach you that you still carry?</strong><p>You may keep the answer to yourself. Pass the knowledge forward when you are ready.</p></aside>
<p><Link className="button primary" href="/playtest/">Wanna play DUET? · GameXcel and community gatherings</Link></p></section>
<section className="quest-intro" id="licensing"><h2>Keeping a promise</h2>
<p>I want to earn the opportunity to license ROOKIE. That means respecting the work, asking permission and paying for the rights we need. The dedication stands even if permission is never granted.</p>
<div className="hero-actions"><Link className="button primary" href="/field-notes/keeping-a-promise/">Read the development diary</Link><a className="button secondary" href="https://duet.loptrlab.com/">Explore DUET</a><a className="button secondary" href="https://duet.loptrlab.com/break/">Break This Build 2027</a><a className="button secondary" href="https://www.nevertoodifferent.com/">Support Token</a></div>
<p><Link href="/field-notes/after-the-momentum/">After the Momentum</Link> · <Link href="/press/#token">Existing press and music research</Link></p>
<p className="editorial-note">Personal founder dedication. No artist endorsement, involvement in the playtest, music clearance or commercial partnership is claimed. Private experiences remain private.</p>
</section></div><SiteDirectoryFooter tagline="REMEMBRANCE · COMPANIONSHIP · RENEWAL"/></main>}
