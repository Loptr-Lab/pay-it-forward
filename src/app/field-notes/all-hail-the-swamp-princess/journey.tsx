"use client";
import {useRef,useState} from "react";
import {flushSync} from "react-dom";
import Link from "next/link";

type Scene={title:string;text:string;choices:{label:string;next:string}[]};
const sources:Record<string,{href:string;label:string}> = {
 swamp:{href:"https://newsroom.spotify.com/2022-09-21/heres-your-first-look-at-planet-hip-hop-spotify-islands-latest-experience-on-roblox/",label:"Read Spotify’s original game announcement"},
 style:{href:"https://www.vogue.com/slideshow/doechii-tour-style",label:"See the tour wardrobe and credited makers in Vogue"},
 award:{href:"https://www.grammy.com/awards/categories/best-rap-album/2025/",label:"Verify the 2025 GRAMMY award and credits"},
 video:{href:"https://www.vogue.com/slideshow/doechii-2026-grammys",label:"See Doechii’s 2026 GRAMMY looks"},
 next_year:{href:"https://www.grammy.com/artists/doechii/57882/",label:"Review the Recording Academy’s official artist record"}
};
export default function MilestoneJourney({start,scenes}:{start:string;scenes:Record<string,Scene>}){
 const [trail,setTrail]=useState([start]);
 const heading=useRef<HTMLHeadingElement>(null);
 const current=trail[trail.length-1],scene=scenes[current];
 function change(next:string[]){flushSync(()=>setTrail(next));heading.current?.focus();}
 return <section className="editorial-card editorial-card-spaced" id="journey" aria-labelledby="journey-title">
  <p className="eyebrow">INTERACTIVE EDITORIAL · STERLING’S ARCHIVE</p>
  <h2 id="journey-title">Walk through the years</h2>
  <p>Follow the public milestones at your pace. All sources are available in the gallery above. No timer, music playback, account or collection of personal information.</p>
  <div className="editorial-panel editorial-panel-compact" id="journey-scene">
   <h3 ref={heading} tabIndex={-1} id="journey-scene-title">{scene.title}</h3>
   <p>{scene.text}</p>
   {sources[current]&&<p><a href={sources[current].href}>{sources[current].label}</a></p>}
   <div className="pilot-actions">
    {scene.choices.map(choice=><button key={choice.label} type="button" className="button secondary" onClick={()=>change([...trail,choice.next])}>{choice.label}</button>)}
    {current==="action"&&<a href="#15-for-5" className="button primary">Take the 15 for 5 challenge</a>}
   </div>
   <div className="pilot-actions">
    {trail.length>1&&<button className="button secondary" type="button" onClick={()=>change(trail.slice(0,-1))}>Previous stop</button>}
    {current!==start&&<button className="button secondary" type="button" onClick={()=>change([start])}>Restart journey</button>}
    <Link className="text-link" href="#15-for-5">Leave journey and choose your action</Link>
   </div>
  </div>
  <p className="editorial-note">Authored in Ink; this uses the site’s existing build-time subset of Ink knots and choice diverts, not a complete Ink runtime. The guide is fictional; dates and achievements are source-linked.</p>
 </section>;
}
