"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { KeyboardEvent, MouseEvent } from "react";

export default function SiteMainNavigation() {
  const pathname = usePathname();
  const current = (path:string) => pathname === path || pathname === path.slice(0,-1) ? "page" as const : undefined;
  const closeMenu = (event:MouseEvent<HTMLAnchorElement>) => {
    const menu = event.currentTarget.closest("details");
    if (menu) menu.open = false;
  };
  const handleEscape = (event:KeyboardEvent<HTMLElement>) => {
    if (event.key !== "Escape") return;
    const menu = event.currentTarget.closest("details");
    if (menu?.open) { menu.open = false; menu.querySelector("summary")?.focus(); }
  };
  return <header className="topbar campaign-topbar">
    <Link className="wordmark" href="/" aria-label="Play It Forward home">PIF<span aria-hidden="true">✳</span></Link>
    <nav className="campaign-main-nav" aria-label="Main navigation">
      <details name="pif-menu" onKeyDown={handleEscape}><summary>Play</summary><div><Link onClick={closeMenu} href="/adventure/" aria-current={current("/adventure/")}>Build an adventure</Link><Link onClick={closeMenu} href="/adventure/atlas/" aria-current={current("/adventure/atlas/")}>Adventure Atlas</Link><Link onClick={closeMenu} href="/every-day/#fans">Interactive stories</Link><Link onClick={closeMenu} href="/tour-resilience/london/#road-to-wembley">Road to Wembley</Link><Link onClick={closeMenu} href="/every-day/#fan-opportunities">Fan opportunities</Link><a href="https://duet.loptrlab.com/">DUET</a><Link onClick={closeMenu} href="/playtest/">Community playtest</Link><Link onClick={closeMenu} href="/artists/token/">Mortis by Candlelight</Link></div></details>
      <details name="pif-menu" onKeyDown={handleEscape}><summary>Music</summary><div><Link onClick={closeMenu} href="/#tour">Explore nine artist adventures</Link><Link onClick={closeMenu} href="/music/devour/">DEVOUR</Link><Link onClick={closeMenu} href="/radio/">Your Week on Air</Link><Link onClick={closeMenu} href="/music/learn-a-cover/">Learn a cover</Link></div></details>
      <details name="pif-menu" onKeyDown={handleEscape}><summary>2027</summary><div><Link onClick={closeMenu} href="/#15-for-5">15 for 5</Link><Link onClick={closeMenu} href="/creator-readiness/" aria-current={current("/creator-readiness/")}>Creator Readiness</Link><Link onClick={closeMenu} href="/#event">Bandcamp Friday</Link><Link onClick={closeMenu} href="/#artist-outlook-2027">Artist outlook</Link><Link onClick={closeMenu} href="/#pilot">Wembley</Link></div></details>
      <details name="pif-menu" onKeyDown={handleEscape}><summary>About</summary><div><Link onClick={closeMenu} href="/every-day/#makers">Production</Link><Link onClick={closeMenu} href="/field-notes/" aria-current={current("/field-notes/")}>Field Notes</Link><Link onClick={closeMenu} href="/press/">Press &amp; Media</Link><Link onClick={closeMenu} href="/culture/">Cultural Rabbit Hole</Link><Link onClick={closeMenu} href="/field-notes/reaction-economy/#from-reaction-to-reflection">Community action</Link></div></details>
      <Link className="site-search-link" href="/field-notes/#site-search"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="10" cy="10" r="6"/><path d="m14.5 14.5 6 6"/></svg><span>Search</span></Link>
    </nav>
  </header>;
}
