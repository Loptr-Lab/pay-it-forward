"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

// Source-hosted interview only; no downloaded or re-uploaded third-party media.
export default function EditorialInterview({id, videoId, title, credit, start}: {id:string;videoId:string;title:string;credit:string;start?:number}) {
  const [loaded,setLoaded] = useState(false);
  const player = useRef<HTMLIFrameElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const wasLoaded = useRef(false);
  useEffect(() => {
    if(loaded){wasLoaded.current=true;player.current?.focus();}
    else if(wasLoaded.current){opener.current?.focus();}
  },[loaded]);
  const source = "https://www.youtube.com/watch?v="+videoId+(start?"&t="+start+"s":"");
  const playerUrl = "https://www.youtube-nocookie.com/embed/"+videoId+(start?"?start="+start:"");
  return <figure className="editorial-media-figure" id={id}>
    <div className="music-video-frame">
      {loaded ? <iframe ref={player} title={title} src={playerUrl} referrerPolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen/> :
      <button ref={opener} type="button" className="editorial-video-load" onClick={()=>setLoaded(true)} aria-label={"Load "+title}>
        <Image src={"https://i.ytimg.com/vi/"+videoId+"/hqdefault.jpg"} alt="" width={480} height={360} unoptimized/>
        <span>Load interview ▶</span>
      </button>}
    </div>
    {loaded && <button className="button secondary" type="button" onClick={()=>setLoaded(false)}>Close external video</button>}
    <figcaption className="editorial-note"><strong>{title}.</strong> {credit} <a href={source}>Watch on YouTube</a>. Loading the external player contacts YouTube; no autoplay.</figcaption>
  </figure>;
}
