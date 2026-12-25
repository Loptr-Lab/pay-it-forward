import RelatedFieldNotes from "../../components/RelatedFieldNotes";
import { SITE_ORIGIN, definePageMetadata } from "@/lib/site-metadata";
import Link from "next/link";
import type { Metadata } from "next";
import Breadcrumbs from "../../components/Breadcrumbs";
import SiteDirectoryFooter from "../../components/SiteDirectoryFooter";
const path="/field-notes/keeping-a-promise/";
export const metadata: Metadata=definePageMetadata({title:"Keeping a Promise: Why We Want to License ROOKIE | PLAY IT FORWARD",description:"A founder’s development diary on grief, faith, chess and honoring an artist through responsible music licensing.",alternates:{canonical:SITE_ORIGIN+path}});
export default function KeepingAPromise(){return <main className="field-notes"><header className="topbar page-pathways"><nav aria-label="Page pathways"><Link href="/artists/token/">Mortis by Candlelight</Link><Link href="/field-notes/">Field Notes</Link></nav></header><article className="editorial-article editorial-article-spaced">
<Breadcrumbs items={[{label:"Home",href:"/"},{label:"Field Notes",href:"/field-notes/"},{label:"Keeping a Promise",href:path}]}/>
<p className="eyebrow">PLAY IT FORWARD · FIELD NOTES 028 · DEVELOPMENT DIARY</p>
<h1 className="editorial-title-wide">Keeping a promise.</h1><p className="editorial-lede-fluid">Why I want to license ROOKIE — and what it takes to honor the work instead of just using it.</p>
<p><time dateTime="2026-12-18">December 18, 2026</time> · Founder’s note</p>
<p>There comes a time when you have to demonstrate that the principles you speak about are the principles you are willing to work by. For me, that time has come.</p>
<p>Token is the reason I just could not stop. Mortis by Candlelight is my dedication to him. It is about a death doula and a student, and what it means to walk with someone through death into another chapter. God is at the center of my story. The artist’s story remains his own.</p>
<h2>What we carry forward</h2>
<p>What does grief ask of us when the world still expects us to show up and do the work? Listen to <a href="https://www.youtube.com/watch?v=qKEJi2Dqt5s">A Prayer</a> and <a href="https://www.youtube.com/watch?v=OjAFhd8X8HM">ROOKIE</a> in their original context. My creative response is to ask what someone taught us that we still carry, and how we might pass that knowledge forward.</p>
<p>In DUET, that can be as simple as teaching another player a move. There is no obligation to share a personal loss. The experience is about agency, companionship and learning, not winning at someone else’s expense.</p>
<h2>What permission means in practice</h2>
<p>The proposed use is a music placement in DUET promotional material. Before any use, we need to establish the composition and recording rights holders, identify the exact excerpt, duration, media, territories, term and distribution channels, and request written permission and a paid quote for those uses. In-game use, if ever pursued, requires its own expressly covered scope. Read the <a href="https://www.copyright.gov/music-modernization/educational-materials/musicians-income.pdf">U.S. Copyright Office music income guide</a>.</p>
<p>We will keep private negotiations private, document only what can responsibly be shared, and accept a refusal without asking the audience to intervene. The playtest and any trailer can use separately cleared audio while permission remains outstanding.</p>
<aside className="editorial-callout editorial-callout-spaced"><strong>Current status: creative intent.</strong><p>No licensing request, quote, grant, artist participation or endorsement is represented as confirmed by this diary. The dedication does not depend on the outcome.</p></aside>
<h2>Break This Build 2027</h2><p>Our development process should show that music is a production expense and artists deserve the same professional respect we expect for our own work. GameXcel’s complimentary Founding Studio playtest offer gives us an opportunity to test DUET with real players. The <Link href="/playtest/">community playtest and host invitation</Link> explains how we can learn to collaborate and play together. The playtest is separate from this proposed music placement.</p>
<p><Link href="/artists/token/">Read Mortis by Candlelight — For Token</Link> · <a href="https://www.nevertoodifferent.com/">Support Token directly</a> · <a href="https://duet.loptrlab.com/break/">Explore Break This Build</a></p>
</article><RelatedFieldNotes current="keeping-a-promise"/>
    <SiteDirectoryFooter tagline="CREATIVE RESPONSIBILITY · ARTIST AGENCY"/></main>}
