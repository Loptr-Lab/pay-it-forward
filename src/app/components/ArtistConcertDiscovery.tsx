"use client";
import { useEffect } from "react";
import Link from "next/link";
import { useTourDay, tourStatus, showCardId } from "./TourStatus";
import { tourStops } from "../music/tour-stops";
const artists = [
  { name: "NOT A TOY", directory: "https://www.setlist.fm/setlists/not-a-toy-23fc64df.html", catalog: "https://notatoy.bandcamp.com/album/not-a-toy" },
  { name: "VOILÀ", directory: "https://www.setlist.fm/setlists/voila-6bccee4a.html", catalog: "https://voilamusic.bandcamp.com/music" },
];

export default function ArtistConcertDiscovery() {
  const now = useTourDay();
  const ready = now !== null;
  const shows = tourStops.filter(stop => ["past","today"].includes(tourStatus(stop.date,stop.city,now))).reverse();
  useEffect(() => {
    if (!ready) return;
    const id = window.location.hash.slice(1);
    if (id.startsWith("show-")) document.getElementById(id)?.scrollIntoView();
  }, [ready]);

return <div id="concert-discovery">
      <section className="route-stops" id="radio-builder-title">
        <p className="eyebrow">NOT A TOY × VOILÀ · CONCERT DISCOVERY</p><h2>CHOOSE YOUR SHOW.</h2>
        <p>These are scheduled tour dates, not confirmation that every performance took place or that a setlist exists. Setlist.fm entries are community-edited.</p>
        {!ready ? <p role="status">Loading concert dates…</p> : shows.length===0 ? <p>No past or show-day dates yet.</p> : <div className="route-cards">{shows.map(stop=><article className="route-card" id={showCardId(stop.city,stop.date)} key={showCardId(stop.city,stop.date)}>
          <p className="eyebrow">{stop.date} · {tourStatus(stop.date,stop.city,now)==="today"?"SHOW DAY":"PAST SCHEDULED DATE"}</p><h3>{stop.city}</h3><p>{stop.venue} · {stop.country}</p>
          <p>Song list not verified here. Search each artist’s record for this date and venue.</p>
          {artists.map(artist=><p key={artist.name}><a className="text-link" href={"https://www.setlist.fm/search?query="+encodeURIComponent(artist.name+" "+stop.city+" "+stop.date)} target="_blank" rel="noreferrer">FIND {artist.name} SETLIST ↗</a></p>)}
          <Link className="text-link" href={"/route/#"+showCardId(stop.city,stop.date)}>CITY GUIDE ↗</Link>
        </article>)}</div>}
        <p className="route-note">Cannot find your show? Browse the artist directories: {artists.map(artist=><span key={artist.name}> <a href={artist.directory} target="_blank" rel="noreferrer">{artist.name} ↗</a> · </span>)}</p>
      </section>
      <section className="route-stops" id="transfer"><p className="eyebrow">SETLIST TRANSFER</p><h2>MAKE IT A PLAYLIST.</h2>
        <p>Open a concert’s individual Setlist.fm record, check the songs and copy its URL. Follow the Soundiiz instructions for your chosen service, authorize your own account there and review the matched songs before creating the playlist.</p>
        <div className="hero-actions"><a className="button primary" href="https://soundiiz.com/tutorial/setlist-to-spotify" target="_blank" rel="noreferrer">SPOTIFY ↗</a><a className="button secondary" href="https://soundiiz.com/tutorial/setlist-to-apple-music" target="_blank" rel="noreferrer">APPLE MUSIC ↗</a><a className="button secondary" href="https://soundiiz.com/" target="_blank" rel="noreferrer">OTHER SERVICES ↗</a></div>
        <p className="route-note">No songs listed? Check back or contribute a firsthand correction on Setlist.fm. We do not offer a concert download without a song list. Soundiiz may require an account or paid plan; availability and matching depend on the destination service. Play It Forward does not collect credentials or store playlists.</p>
      </section>

</div>;
}
