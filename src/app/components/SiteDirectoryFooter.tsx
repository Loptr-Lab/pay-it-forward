import Link from "next/link";

const groups = [
  { title: "EXPLORE", links: [
    { label: "Home", href: "/" },
    { label: "Are You Ready for 2027?", href: "/#15-for-5" },
    { label: "Hello, Every Day · Bandcamp Friday", href: "/#event" },
    { label: "Build an Adventure", href: "/adventure/" },
    { label: "Host a Playtest or Gathering", href: "/playtest/#host" },
    { label: "Founding Roundtable · Build Credits", href: "/playtest/#founding-roundtable" },
    { label: "Radio · Your Week on Air", href: "/radio/" },
    { label: "Ren · Road to Wembley", href: "/tour-resilience/london/#wembley-ticket-access" },
    { label: "NOT A TOY · Artist adventure", href: "/artists/not-a-toy/" },
    { label: "VOILÀ · Moonbloom", href: "/artists/not-a-toy/#voila" },
    { label: "Token · 2027 outlook", href: "/#token-outlook" },
    { label: "Tour Map", href: "/route/" },
    { label: "Cultural Rabbit Hole", href: "/culture/" },
    { label: "Creative Routes · The Unwritten Sister", href: "/culture/unwritten-sister/#creative-routes" },
  ]},
  { title: "MUSIC & STORIES", links: [
    { label: "DEVOUR · VOILÀ × NOT A TOY", href: "/music/devour/" },
    { label: "FILTHY YUCK! Interactive Story", href: "/filthy-yuck/" },
    { label: "Every Day · Ink Adventures", href: "/every-day/" },
    { label: "Field Notes · Independent Music", href: "/field-notes/" },
    { label: "Press & Media", href: "/press/" },
    { label: "From Reaction to Reflection", href: "/field-notes/reaction-economy/#from-reaction-to-reflection" },
  ]},
  { title: "PILOT & PROCESS", links: [
    { label: "Creator Readiness 2027 · Free Gift Kit", href: "/creator-readiness/" },
    { label: "Production / Maker Path", href: "/every-day/#makers" },
    { label: "Music Pilots", href: "/every-day/#pilots" },
    { label: "Fan Opportunities · Connect, Learn, Earn", href: "/every-day/#fan-opportunities" },
    { label: "Tour Resilience · Plan B", href: "/tour-resilience/" },
    { label: "Editorial contacts", href: "/field-notes/media-resources/" },
  ]},
];

export default function SiteDirectoryFooter({ tagline = "INDEPENDENT · FAN-LED · ACCESSIBLE" }: { tagline?: string }) {
  return <footer className="experience-footer site-directory-footer">
    <div className="site-directory-brand"><Link href="/" className="footer-wordmark">PLAY IT FORWARD ✳</Link><p>{tagline}</p><p className="footer-note">Independent concept · self-paced · no purchase required</p></div>
    <nav className="footer-directory" aria-label="Site directory">
      {groups.map(group => <section key={group.title}><h2>{group.title}</h2><ul>{group.links.map(link => <li key={link.href}><Link href={link.href}>{link.label}</Link></li>)}</ul></section>)}
    </nav>
    <nav className="footer-legal" aria-label="Legal and project information">
      <h2>LEGAL &amp; TRANSPARENCY</h2>
      <Link href="/privacy/">Privacy &amp; Data</Link>
      <Link href="/disclosures/">Project &amp; AI Disclosure</Link>
      <a href="https://50ways.loptrlab.com/AI-DISCLOSURE.html" target="_blank" rel="noreferrer">AI Disclosure Framework ↗</a>
      <a href="https://github.com/ibloud/ibloud.github.io/blob/main/MISSION.md" target="_blank" rel="noreferrer">Mission &amp; Participation Principles ↗</a>
      <a href="https://github.com/Loptr-Lab/pay-it-forward/blob/main/LICENSE" target="_blank" rel="noreferrer">Code License ↗</a>
    </nav>
    <div className="footer-meta"><Link href="/sitemap.xml">XML SITEMAP ↗</Link><Link href="/#hero-title">BACK TO TOP ↑</Link><Link href="/">HOME</Link><a href="https://github.com/Loptr-Lab/pay-it-forward" target="_blank" rel="noreferrer">SOURCE &amp; PROJECT ↗</a></div>
  </footer>;
}
