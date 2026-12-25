"use client";

import Link from "next/link";
import { useState } from "react";
import { posts, siteDestinations } from "@/lib/discovery-index";

const entries = [...siteDestinations, ...posts];
const normalize = (text:string) => text.toLocaleLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu,"").replace(/[^\p{L}\p{N}]+/gu," ").trim();

export default function SiteSearch() {
  const [query, setQuery] = useState("");
  const words = normalize(query).split(/\s+/).filter(Boolean);
  const matches = words.length ? entries.filter(entry => {
    const searchable = normalize(`${entry.title} ${entry.desc} ${entry.tag} ${entry.href}`);
    return words.every(word => searchable.includes(word));
  }) : [];
  return <section className="site-search" id="site-search" aria-labelledby="site-search-title">
    <h2 id="site-search-title">Search Play It Forward</h2>
    <p>Find a story, artist, resource or Field Note. Your search stays in this browser.</p>
    <label htmlFor="pif-search-query">Search the site</label>
    <div className="site-search-controls"><input id="pif-search-query" type="search" autoComplete="off" value={query} onChange={event=>setQuery(event.target.value)} placeholder="Try reactor, Wembley or playtest"/><button type="button" className="button secondary" onClick={()=>setQuery("")} disabled={!query}>Clear search</button></div>
    <p role="status" className="site-search-status" aria-live="polite">{words.length?`${matches.length} ${matches.length===1?"result":"results"}`:"Enter a word or phrase to see matching pages."}</p>
    {words.length>0&&matches.length===0&&<p>No results. Try another word, or browse the complete Field Notes collection below.</p>}
    {matches.length>0&&<ul className="site-search-results">{matches.map(entry=><li key={entry.href}><Link href={entry.href}>{entry.title}</Link><span>{entry.tag} · {entry.desc}</span></li>)}</ul>}
  </section>;
}
