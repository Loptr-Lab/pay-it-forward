"use client";
import Image from "next/image";
import {useRef,useState} from "react";
import {flushSync} from "react-dom";

/** Links to an official, source-hosted YouTube player; no media is copied. */
export default function OfficialArtistVideo({videoId,title,caption}:{videoId:string;title:string;caption:string}){
 const [loaded,setLoaded]=useState(false);
 const player=useRef<HTMLIFrameElement>(null);
 const trigger=useRef<HTMLButtonElement>(null);
 function open(){flushSync(()=>setLoaded(true));player.current?.focus();}
 function close(){flushSync(()=>setLoaded(false));trigger.current?.focus();}
 return <figure className="editorial-media-figure" data-official-video={videoId}>
   <div className="music-video-frame">
     {loaded?<iframe ref={player} title={title} src={"https://www.youtube-nocookie.com/embed/"+videoId} referrerPolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen/>
       :<button ref={trigger} type="button" className="editorial-video-load" onClick={open} aria-label={"Load "+title}>
         <Image src={"https://i.ytimg.com/vi/"+videoId+"/maxresdefault.jpg"} width={1280} height={720} alt="" unoptimized loading="lazy"/>
         <span>Load official video ▶</span>
       </button>}
   </div>
   {loaded&&<button className="button secondary" type="button" onClick={close}>Close external video</button>}
   <figcaption className="editorial-note">{caption} <a href={"https://www.youtube.com/watch?v="+videoId}>Watch {title} on Doechii’s official channel</a>. Official source-hosted player; loads only on request, without autoplay. Not a re-upload.</figcaption>
 </figure>
}
