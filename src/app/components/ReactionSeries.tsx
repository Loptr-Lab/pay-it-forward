import Link from "next/link";

const readingOrder = [
  { title: "The Reaction Economy", href: "/field-notes/reaction-economy/", note: "01 · Why reactor-led discovery matters", article:"reaction-economy" },
  { title: "From Reaction to Reflection", href: "/field-notes/reaction-economy/#from-reaction-to-reflection", note: "02 · Meaningful participation and the YouTube effect", article:"" },
  { title: "After The YouTube Effect", href: "/field-notes/reaction-economy/#after-the-youtube-effect", note: "03 · Real audience evidence", article:"" },
  { title: "The Gift That Keeps Playing", href: "/field-notes/the-gift-that-keeps-playing/", note: "04 · From Wembley to Brighton", article:"the-gift-that-keeps-playing" },
  { title: "Hip Hop Lives Beyond the Feed", href: "/field-notes/hip-hop-lives-beyond-the-feed/", note: "05 · A 90-day Blacksky pilot", article:"hip-hop-lives-beyond-the-feed" },
  { title: "A Number I Lost, A Mission I Found", href: "/field-notes/one-billion-mission/#reactor-service-fees", note: "06 · The creator service model", article:"one-billion-mission" },
];

export default function ReactionSeries({current}: {current?: string}) {
  return <nav className="reaction-series" aria-labelledby="reaction-series-title" id="reaction-series">
    <h2 id="reaction-series-title">Reaction Economy · reading order</h2>
    <p>Read the series in sequence, or start with the chapter you need. Return here at any time.</p>
    <ol>{readingOrder.map(item=><li key={item.href}><Link href={item.href} aria-current={current&&current===item.article?"page":undefined}>{item.title}</Link><span>{item.note}</span></li>)}</ol>
  </nav>;
}
