import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { SITE_ORIGIN, definePageMetadata } from "@/lib/site-metadata";
import Breadcrumbs from "../../components/Breadcrumbs";
import RelatedFieldNotes from "../../components/RelatedFieldNotes";
import SiteDirectoryFooter from "../../components/SiteDirectoryFooter";

const title = "What We Do With Influence: Colin Kaepernick and Know Your Rights Camp";
const path = "/field-notes/what-we-do-with-influence/";
const description = "A personal Atlanta memory and a community-impact case study: Colin Kaepernick, Know Your Rights Camp, creative agency and practical ways to play it forward.";
const post = "https://bsky.app/profile/ibloud.xyz/post/3mukcyprxec2k";
const photo = "https://cdn.bsky.app/img/feed_fullsize/plain/did:plc:b5uem672ci23lqrcz6j6bs2c/bafkreifyvqzxlyx4puf4yolv2hbzcygrepr7peold42gyg63tlgvwvqj7u";

export const metadata: Metadata = definePageMetadata({
  title: title + " | PLAY IT FORWARD", description,
  alternates: { canonical: SITE_ORIGIN + path },
  openGraph: { title, description, url: SITE_ORIGIN + path, type: "article", publishedTime: "2026-12-26" },
});

export default function Page() {
  return <main className="field-notes">
    <article className="editorial-article editorial-article-spaced">
      <Breadcrumbs items={[{label:"Home",href:"/"},{label:"Field Notes",href:"/field-notes/"},{label:title,href:path}]} />
      <p className="eyebrow">PLAY IT FORWARD · FIELD NOTES 040 · COMMUNITY IMPACT · <time dateTime="2026-12-26">DECEMBER 26, 2026</time></p>
      <header className="editorial-spotlight editorial-portrait-spotlight">
        <div>
          <h1 className="editorial-title-wide">WHAT WE DO<br/><em>WITH INFLUENCE.</em></h1>
          <p className="editorial-lede-fluid">Colin Kaepernick and Know Your Rights Camp demonstrate what can happen when cultural influence is put to work for communities, rather than used only to grow an audience.</p>
          <p>For Loptr Lab founder Dominique Devereaux, it also begins with a personal memory of encouragement and a hug on March 31, 2019, at 640 West Café in Atlanta’s West End. Dominique recalls that Kaepernick tried to help them that day. The specific assistance is a personal recollection, not a documented business arrangement.</p>
          <a className="button primary" href="https://www.knowyourrightscamp.org/">EXPLORE KNOW YOUR RIGHTS CAMP</a>
        </div>
        <figure className="editorial-spot-art">
          <Image src={photo} alt="Two people stand side by side, smiling at each other inside an Atlanta café." width={3000} height={4000} unoptimized />
          <figcaption className="editorial-note">Atlanta, March 31, 2019. <a href={post}>Original photo post and all three images</a>, shared by I. B. Loud IVXX on September 2, 2026. Source-hosted, unaltered editorial reference; no endorsement or affiliation implied.</figcaption>
        </figure>
      </header>
      <h2 id="community-impact">Seven years later: from conviction to infrastructure</h2>
      <p>In September 2026 Kaepernick published his memoir, <a href="https://www.kaepernickpublishing.com/colin-kaepernick-the-perilous-fight">The Perilous Fight</a>, revisiting his life and the consequences of his 2016 protest. On November 7, the <a href="https://alicenter.org/colin-kaepernick-honored-as-2026-humanitarian-of-the-year/">Muhammad Ali Center honored him as Humanitarian of the Year</a>.</p>
      <div className="editorial-grid editorial-grid-cards">
        <section className="editorial-card"><h3>Education and community</h3><p>On December 12, 2026, Know Your Rights Camp held its 18th camp in San Francisco. Its <a href="https://www.knowyourrightscamp.org/sanfrancisco">event report</a> describes Common, Tiffany Hayes and Kaepernick discussing community, alongside learning about history, rights, arts and health. Young people could ask questions, and received meals, books and supplies.</p></section>
        <section className="editorial-card"><h3>Resources, not just reach</h3><p>In August 2026 KYRC announced a <a href="https://www.knowyourrightscamp.org/milliondollar">renewed $1 million commitment</a> through 2027, with monthly grants for community organizations. Its first announced $100,000 is split among four existing nonprofits, including The Hidden Genius Project and Eternal Seeds. This is a reported commitment, not evidence of a grant to Loptr Lab or an open application.</p></section>
        <section className="editorial-card"><h3>Who gets to tell the story?</h3><p><a href="https://www.kaepernickpublishing.com/ourbooks">Kaepernick Publishing</a> offers books across genres. His <a href="https://www.lumistory.ai/press/colin-kaepernick-launches-lumi-story-ai-to-free-creators-and-democratize-storytelling">2024 Lumi launch</a> addressed storytelling barriers. <a href="https://www.lumistory.ai/">Lumi’s current focus</a> is K–12 writing and literacy, with teacher-guided feedback that does not write students’ work for them. It is a separate service, not a Loptr Lab integration or proof of independently validated accessibility.</p></section>
      </div>
      <section className="editorial-card editorial-card-spaced" aria-labelledby="our-practice">
        <h2 id="our-practice">What this means for Play It Forward</h2>
        <p>Our <Link href="/field-notes/one-billion-mission/">1 Billion Mission reflection</Link> asks how people can gain the skills, tools and means to create independently. Kaepernick’s example belongs here as a community-impact precedent, not as a reactor profile. The Hip-Hop community can do more than react to artists: it can connect education, creative expression and meaningful paid work with the organizations already doing it locally.</p>
        <p>Build with existing resources first. A musician, creator, venue or community host could turn a cultural gathering into an optional reading, writing or music-making session. Provide readable materials, a quiet participation option and clear access information; compensate specialists for agreed work; never make a donation, social post or private disclosure the price of belonging.</p>
        <p>Document who provided what, get permission before sharing another person’s story, and distinguish AI-assisted work from human authorship. Success is a participant gaining a usable skill, finding a resource or completing a creative piece on their own terms, not a follower count or forced conversion.</p>
      </section>
      <h2 id="five-minute-action">15 for 5: one useful action</h2>
      <p>Take fifteen seconds to choose how you want to help. Spend five minutes finding an existing local program, sharing its verified resource with someone who wants it, or making a practical commitment you can keep. If you want to support the camp directly, use its <a href="https://www.knowyourrightscamp.org/">official site</a>. There is no requirement to donate, sign up or join a campaign to participate in our initiative.</p>
      <Link className="button secondary" href="/#15-for-5">EXPLORE 15 FOR 5</Link>
      <p className="editorial-note">Source check: December 26, 2026. Personal recollection is attributed to the founder; public program, book and award claims are attributed to the organizations linked above. This is an independent editorial case study, not a sponsorship, grant application, partnership or client relationship. Text prepared with AI assistance and subject to founder review.</p>
      <RelatedFieldNotes current="what-we-do-with-influence" />
    </article>
    <SiteDirectoryFooter tagline="INDEPENDENT · FAN-LED · ACCESSIBLE · FIELD NOTES" />
  </main>;
}
