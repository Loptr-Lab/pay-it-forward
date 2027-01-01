import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { SITE_ORIGIN, definePageMetadata } from "@/lib/site-metadata";
import Breadcrumbs from "../../components/Breadcrumbs";
import RelatedFieldNotes from "../../components/RelatedFieldNotes";
import SiteDirectoryFooter from "../../components/SiteDirectoryFooter";

const title = "Credit Is Not Proximity";
const path = "/field-notes/credit-is-not-proximity/";
const description = "Recognizing Kayla G’s independent creative work, offering useful resources without obligation, and protecting an artist’s right to choose what comes next.";
const art = "/images/her-story-her-choice.webp";
const alt = "An anonymous silhouette framed in violet and gold light. Her story. Her choice. A new world awaits. Interested? Let her decide what comes next.";
export const metadata: Metadata = definePageMetadata({
  title: title + " | PLAY IT FORWARD", description,
  alternates: { canonical: SITE_ORIGIN + path },
  openGraph: { title, description, url: SITE_ORIGIN + path, type: "article", publishedTime: "2027-01-01", images: [{ url: SITE_ORIGIN + art, width: 1672, height: 941, alt }] },
  twitter: { images: [SITE_ORIGIN + art] },
});

export default function Page() {
  return <main className="field-notes">
    <article className="editorial-article editorial-article-spaced">
      <Breadcrumbs items={[{label:"Home",href:"/"},{label:"Field Notes",href:"/field-notes/"},{label:title,href:path}]} />
      <p className="eyebrow">PLAY IT FORWARD · FIELD NOTES 049 · CREATIVE AGENCY · <time dateTime="2027-01-01">JANUARY 1, 2027</time></p>
      <h1 className="editorial-title-wide">Credit Is Not <em>Proximity.</em></h1>
      <p className="editorial-lede-fluid">How we approach women as independent creative professionals.</p>
      <p>An introduction is an opportunity to discover someone’s work. It should never determine what we believe a woman can create, whom she must ask for permission to pursue her own work, or what her contribution is worth.</p>
      <figure className="editorial-media-figure">
        <Image src={art} width={1672} height={941} alt={alt} unoptimized />
        <figcaption className="editorial-note">Her Story. Her Choice. Original AI-assisted editorial illustration under Loptr Lab’s creative direction. The anonymous silhouette is not a portrait or a reveal of the private concept.</figcaption>
      </figure>
      <section id="look-at-the-work" aria-labelledby="kayla-profile-title" className="editorial-card editorial-card-spaced">
        <div className="editorial-spotlight editorial-portrait-spotlight">
          <div>
            <p className="eyebrow">ARTIST SPOTLIGHT · KAYKORE</p>
            <h2 id="kayla-profile-title">Meet Kayla G</h2>
            <p>Kayla G is a recording artist, stylist and the creator behind KayKore. In her <a href="https://music.apple.com/us/artist/kayla-g/1677703445">Apple Music artist Q&amp;A</a>, she recalls writing songs as a child and describes KayKore as her own genre, combining vocal range, voice acting and energetic performance.</p>
            <p>Her <a href="https://kaykore.com/">KayKore storefront</a> presents her individually handmade and sewn work. Discover her on <a href="https://linktr.ee/kaykore">her official channels</a> and explore what she creates independently.</p>
          </div>
          <figure className="editorial-spot-art" id="kayla-portrait">
            <a href="https://open.spotify.com/artist/70a2f8eEAvvtz3uLxq35CL"><Image src="https://i.scdn.co/image/ab6761610000e5eba41cfb85251a8fabc8227339" alt="Kayla G in her official artist portrait, wearing a dark top and camouflage cap, reaching for a payphone against a neon-green wall." width={640} height={640} unoptimized loading="lazy" referrerPolicy="no-referrer" /></a>
            <figcaption className="editorial-note">Kayla G’s <a href="https://open.spotify.com/artist/70a2f8eEAvvtz3uLxq35CL">official artist portrait</a> on Spotify. Photographer not credited.</figcaption>
          </figure>
        </div>
        <section className="kayla-social-section" aria-labelledby="kayla-social-title">
          <h3 id="kayla-social-title">Follow Kayla’s own work</h3>
          <p>Her official profiles and storefront are the destination. Discover and support her work on your terms.</p>
          <div id="kayla-socials" className="kayla-social-grid">
            <a className="button secondary" href="https://instagram.com/ikaylag">Instagram</a>
            <a className="button secondary" href="https://tiktok.com/@kaykoree">TikTok</a>
            <a className="button secondary" href="https://www.youtube.com/@kaylag">YouTube</a>
            <a className="button secondary" href="https://open.spotify.com/artist/70a2f8eEAvvtz3uLxq35CL">Spotify</a>
            <a className="button secondary" href="https://kaykore.com/">KayKore shop</a>
            <a className="button secondary" href="https://linktr.ee/kaykore">All official links</a>
          </div>
        </section>
      </section>
      <h2 id="kayla-work">Her work, in her own right</h2>
      <p>I first discovered Kayla G through Token’s <a href="https://www.youtube.com/watch?v=fMK43XDVvX4">Back Burner</a>, where the official video credits her for styling. Her solo recording and featured performance show two more distinct sides of her craft.</p>
      <div className="editorial-grid editorial-grid-cards" id="kayla-work-gallery">
        <section className="editorial-card kayla-work-card" aria-labelledby="kayla-solo-title">
          <figure className="editorial-media-figure">
            <a className="editorial-media-link" href="https://www.youtube.com/watch?v=JMwl0VkKKf4"><Image src="https://i.ytimg.com/vi/JMwl0VkKKf4/maxresdefault.jpg" alt="Official Block That video thumbnail: Kayla G in a camouflage cap poses with her hands framing her face in a neon-lit room." width={1280} height={720} unoptimized loading="lazy" referrerPolicy="no-referrer" /></a>
            <figcaption className="editorial-note">Official artist-channel thumbnail. Filmed by @Jyn.xtakesflicks; produced by kylanonline.</figcaption>
          </figure>
          <p className="eyebrow">SOLO · FEB 5, 2026</p>
          <h3 id="kayla-solo-title">Block That</h3>
          <p>Kayla G and kylanonline on her own release. <a href="https://music.apple.com/us/album/block-that-single/1870768398">Release credits and artist catalogue</a>.</p>
          <a className="text-link kayla-work-action" href="https://www.youtube.com/watch?v=JMwl0VkKKf4">Watch official solo video</a>
        </section>
        <section className="editorial-card kayla-work-card" aria-labelledby="kayla-collab-title">
          <figure className="editorial-media-figure">
            <a className="editorial-media-link" href="https://www.youtube.com/watch?v=H1nMbfsN2h4"><Image src="https://i.ytimg.com/vi/H1nMbfsN2h4/maxresdefault.jpg" alt="Official Let This Go video thumbnail: Token and Kayla G sit together on a sunlit grassy hillside in the filmed scene." width={1280} height={720} unoptimized loading="lazy" referrerPolicy="no-referrer" /></a>
            <figcaption className="editorial-note">Official Token-channel thumbnail featuring both artists. Directed by Nic Violets.</figcaption>
          </figure>
          <p className="eyebrow">COLLAB · NOV 19, 2026</p>
          <h3 id="kayla-collab-title">Let This Go</h3>
          <p>Token featuring Kayla G. <a href="https://music.apple.com/us/album/let-this-go-feat-kayla-g-single/6831251282">Official single listing and artist credit</a>.</p>
          <a className="text-link kayla-work-action" href="https://www.youtube.com/watch?v=H1nMbfsN2h4">Watch official collaboration video</a>
        </section>
      </div>
      <section className="editorial-card editorial-card-spaced" aria-labelledby="kayla-press-title" id="kayla-press">
        <h2 id="kayla-press-title">In her words &amp; in the press</h2>
        <ul>
          <li><a href="https://music.apple.com/us/artist/kayla-g/1677703445">Apple Music · In the artist’s words</a> — read Kayla’s own account of her musical beginnings, her genre and creative ambitions.</li>
          <li><a href="https://www.bostonuncut.com/token-salem-marblehead-rapper-im-leaving-soon-let-this-go-kayla-g-artist-feature/">Boston Uncut · Token Is Closing Out 2026 on a High</a> (November 27, 2026) — independent coverage of the new release, identifying Kayla as the featured artist. This is coverage of their collaboration, not a standalone Kayla interview.</li>
          <li><a href="https://hiphop.ragnet.co.jp/latest-hiphop-songs/14">RAG Music · recent international hip-hop selections</a> (Japanese) — editorial coverage of their collaboration.</li>
        </ul>
        <p className="editorial-note">These source-linked images are artist/profile and official video previews; they load from the original media hosts. All rights remain with their owners. No video or audio plays here, and no artist endorsement is implied.</p>
      </section>
      <h2 id="gift-not-gateway">A gift, not a gateway</h2>
      <p>Her work impressed us enough to send her a private creative-development kit, free of charge, with editable production guidance, suggested pricing and rights resources. She can use it, adapt it, work with someone else or decline. No reply is required. Saying no, or saying nothing, carries no penalty and does not diminish our respect for her work.</p>
      <p>The private concept is hers to consider. It is not a released product, approved portrayal or endorsement. We will not reveal the character without her agreement.</p>
      <p>That inspiration led us to prepare a neutral, reusable Playtest-to-Product approach and share it with <a href="https://www.even.biz/">EVEN</a> for its independent creator audience. We are paying it forward to the platform, too. There is no obligation to respond, partnership or promised outcome.</p>
      <section className="editorial-card editorial-card-spaced" aria-labelledby="more-choices">
        <h2 id="more-choices">More choices, not more obligations</h2>
        <p>A professional invitation should recognize the work, offer a useful resource directly and leave its recipient in control. If paid work follows, agree on scope, compensation, credit, ownership and permissions before proceeding.</p>
        <p>Our <Link href="/creator-readiness/">free Creator Readiness resources</Link> are available to creators who wish to explore the same general method for themselves. No purchase required.</p>
      </section>
      <p>The measure of the gift is whether it leaves the recipient with more genuine choices. We can celebrate someone’s work without expecting access to her time, her private life or her future projects.</p>
      <p className="editorial-note">Independent editorial note: this is our account of our own approach and public credits. No artist or platform is represented as participating in, endorsing or accepting this work. Please respect each creator’s choice; this is not an invitation to pressure anyone for a reveal or response.</p>
    </article>
    <RelatedFieldNotes current="credit-is-not-proximity" />
    <SiteDirectoryFooter tagline="INDEPENDENT · FAN-LED · ACCESSIBLE · FIELD NOTES" />
  </main>;
}
