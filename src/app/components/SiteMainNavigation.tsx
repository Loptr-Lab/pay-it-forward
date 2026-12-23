import Link from "next/link";

export default function SiteMainNavigation({ homePage = false, current }: { homePage?: boolean; current?: "atlas" | "field-notes" }) {
  const homeLink = (fragment: string) => homePage ? fragment : "/" + fragment;
  return <header className="topbar campaign-topbar">
        <Link className="wordmark" href="/" aria-label="Play It Forward home">PIF<span aria-hidden="true">✳</span></Link>
        <nav className="campaign-main-nav" aria-label="Main navigation">
          <details><summary>Play</summary><div><Link href="/adventure/">Build an adventure</Link><Link href="/adventure/atlas/" aria-current={current === "atlas" ? "page" : undefined}>Adventure Atlas</Link><Link href="/tour-resilience/london/#road-to-wembley">Road to Wembley</Link><Link href="/every-day/#fans">Interactive stories</Link><Link href="/every-day/#fan-opportunities">Fan opportunities</Link><a href="https://duet.loptrlab.com/">DUET</a><Link href="/playtest/">Community playtest</Link></div></details>
          <details><summary>Music</summary><div><Link href={homeLink("#tour")}>All nine artist adventures</Link><Link href="/music/devour/">DEVOUR</Link><Link href="/radio/">Your Week on Air</Link><Link href="/music/learn-a-cover/">Learn a cover</Link></div></details>
          <details><summary>2027</summary><div><Link href={homeLink("#15-for-5")}>15 for 5</Link><Link href={homeLink("#event")}>Bandcamp Friday</Link><Link href={homeLink("#artist-outlook-2027")}>Artist outlook</Link><Link href={homeLink("#pilot")}>Wembley</Link></div></details>
          <details><summary>About</summary><div><Link href="/every-day/#makers">Production</Link><Link href="/field-notes/" aria-current={current === "field-notes" ? "page" : undefined}>Field Notes</Link><Link href="/press/">Press &amp; Media</Link><Link href="/culture/">Cultural Rabbit Hole</Link><Link href="/field-notes/reaction-economy/#from-reaction-to-reflection">Community action</Link></div></details>
        </nav>
      </header>;
}
