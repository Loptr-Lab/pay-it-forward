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
      <h2 id="look-at-the-work">Look at the work</h2>
      <p>I first discovered Kayla G through Token’s <a href="https://www.youtube.com/watch?v=fMK43XDVvX4">Back Burner</a>. The official video credits her for styling. She also appears as the featured artist on <a href="https://www.youtube.com/watch?v=H1nMbfsN2h4">Let This Go</a>. Her own <a href="https://kaykore.com/">KayKore storefront</a> offers individually handmade and sewn items. Those are distinct creative and commercial contributions worth recognizing on their own terms.</p>
      <div className="editorial-grid editorial-grid-cards">
        <section className="editorial-card"><h3>Her work on its own terms</h3><p><a href="https://www.youtube.com/watch?v=JMwl0VkKKf4">Block That · Kayla G’s official solo video</a> (filmed by @Jyn.xtakesflicks; produced by kylanonline).</p><p><a href="https://open.spotify.com/artist/70a2f8eEAvvtz3uLxq35CL">Kayla G’s own artist profile and portrait</a>, linked from <a href="https://linktr.ee/kaykore">her official links</a>.</p></section>
        <section className="editorial-card"><h3>Professional collaboration</h3><p><a href="https://www.youtube.com/watch?v=H1nMbfsN2h4">Let This Go · Token featuring Kayla G</a> (directed by Nic Violets). See both artists’ work on the official video page.</p><p>We link to the artist-owned sources and their credits rather than rehost their photographs or footage.</p></section>
      </div>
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
