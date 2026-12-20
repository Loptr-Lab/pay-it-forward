"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { portals, videos } from "./routes";
import RepairingBabel from "./repairing-babel";
import PersonalSignal from "./personal-signal";

type Scene = {
  title: string;
  text: string;
  choices: { label: string; next: string }[];
};

export default function Pilot({ start, scenes, artworkSrc }: { start: string; scenes: Record<string, Scene>; artworkSrc: string }) {
  const [trail, setTrail] = useState<string[]>([start]);
  const [loadedVideo, setLoadedVideo] = useState<string | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const jump = document.getElementById("exit-open-flashback");
    function reopen(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (window.location.search !== "?scene=wolf-sigil" || window.location.hash !== "#play-story" || !scenes.wolf_sigil) return;
      event.preventDefault();
      flushSync(() => {
        setLoadedVideo(null);
        setTrail([start, "wolf_sigil"]);
      });
      heading.current?.focus();
    }
    jump?.addEventListener("click", reopen);
    return () => jump?.removeEventListener("click", reopen);
  }, [start, scenes]);

  useEffect(() => {
    const entry = new URLSearchParams(window.location.search).get("scene");
    const next = entry === "unwritten_sister" ? "unwritten_sister" : entry === "wolf-sigil" ? "wolf_sigil" : null;
    if (next && scenes[next]) {
      setTrail([start, next]);
      if (next === "wolf_sigil" && window.location.hash === "#play-story") {
        const frame = window.requestAnimationFrame(() => heading.current?.focus());
        return () => window.cancelAnimationFrame(frame);
      }
    }
  }, [start, scenes]);
  const current = trail[trail.length - 1];
  const scene = scenes[current];
  const atEnding = scene.choices.length === 0;
  const video = videos[current];
  const musicScene = !!video || ["sick_boi","unwritten_sister","listening_windows"].includes(current);
  // Scene-local, owner-approved concept art. Never use the image as a clue or reveal an ending early.
  const artRoot = artworkSrc.replace(/road-to-wembley\.webp$/, "story-art/");
  const contextArt = { src: artworkSrc, width: 960, height: 1021, alt: "Four manga concept panels showing a Black traveler in a purple coat arriving in London, finding a chess piece and a Room 5 clue, and meeting a companion outside Wembley Arena.", caption: "Road to Wembley · original journey concept artwork, not a literal illustration of this scene." };
  const roomArt = { src: artRoot + "wembley-room-5.webp", width: 1000, height: 450, alt: "Violet, with dark curls and a Victorian gown, examines an ornate key beside her companion in a room marked number five.", caption: "Room #5 · manga concept. The story text and portable field card establish the actual clue." };
  const doorArt = { src: artRoot + "yellow-door-threshold.webp", width: 1000, height: 1250, alt: "Violet pauses beside a luminous doorway with musical imagery beyond it.", caption: "The Yellow Door · fictional threshold concept; the destinations remain independent." };
  const departureArt = { src: artRoot + "wembley-crown-renunciation.webp", width: 1000, height: 1250, alt: "Violet and her companion walk hand in hand through an arch, leaving a crown behind on a checkerboard floor.", caption: "The Unclaimed Crown · their shared departure; your choice determines how they reached it." };
  const art = current === "room" || current === "replica" ? roomArt : current === "yellow_door" || current === "sick_soul" ? doorArt : current === "crown_end" || current === "crown_rejected" ? departureArt : contextArt;
  const auditionArt = { src: artRoot + "violet-audition.webp", alt: "Violet reaches toward a coin on the audition contract. A lit doorway behind her is marked HOME.", caption: "A previous life: Violet at the audition table." };
  const gardenArt = { src: artRoot + "violet-garden-gate.webp", alt: "Violet stands at an open iron garden gate in the present day.", caption: "Back in the present: the garden gate." };
  const isFlashback = ["wolf_sigil", "old_audition", "old_coin", "sigil_return"].includes(current);
  const sceneArt = current === "sigil_return" ? gardenArt : auditionArt;
  const navigation = /^(Return to|Go back|Revisit|Leave|Miss the sigil|I didn't find|The garden is inaccessible|Read again|Take the exit)/i;
  const isSecondary = (choice: Scene["choices"][number]) => navigation.test(choice.label) || (current === "wembley_junction" && ["festival", "empire", "exit"].includes(choice.next)) || (current === "yellow_door" && choice.next === "wembley_junction") || (current === "derry_threshold" && choice.next === "wembley_junction");
  const storyChoices = scene.choices.filter(choice => !isSecondary(choice));
  const primaryChoices = (storyChoices.length ? storyChoices : scene.choices.slice(0, 1)).slice(0, 3);
  const exitChoices = scene.choices.filter(choice => !primaryChoices.includes(choice) && /^(Leave|Miss the sigil|I didn't find|The garden is inaccessible|Take the exit)/i.test(choice.label));
  const otherChoices = scene.choices.filter(choice => !primaryChoices.includes(choice) && !exitChoices.includes(choice));
  const renderChoice = ({ label, next }: Scene["choices"][number]) => portals[next] ? (portals[next].startsWith("/") ? <Link key={label} className="exit-portal-choice" href={portals[next]} target="_blank" rel="noopener noreferrer"><span className="exit-choice-label">{label} (new tab)</span><span aria-hidden="true">↗</span></Link> : <a key={label} className="exit-portal-choice" href={portals[next]} target="_blank" rel="noopener noreferrer"><span className="exit-choice-label">{label} (new tab)</span><span aria-hidden="true">↗</span></a>) : <button key={label} type="button" onClick={() => move(next)}><span className="exit-choice-label">{label}</span><span aria-hidden="true">→</span></button>;

  function move(next: string) {
    flushSync(() => {setLoadedVideo(null);setTrail(previous => [...previous, next]);});
    heading.current?.focus();
  }

  function goBack() {
    if (trail.length < 2) return;
    flushSync(() => {setLoadedVideo(null);setTrail(previous => previous.slice(0, -1));});
    heading.current?.focus();
  }

  function restart() {
    flushSync(() => {setLoadedVideo(null);setTrail([start]);});
    heading.current?.focus();
  }

  return <section id="play-story" className={`fy-story-wrap exit-reader${musicScene ? " exit-music-reader" : ""}`} aria-label="Play the pilot" tabIndex={-1}>
    <div className="fy-story-panel">
      <div className="exit-story-tools">
        <button type="button" onClick={goBack} disabled={trail.length < 2}>← Previous choice</button>
        <button type="button" onClick={restart}>Restart story</button>
      </div>
      <p className="exit-scene-status" role="status">{atEnding ? "Story ending · choose what comes next" : "Your current scene"}</p>
      <h2 ref={heading} tabIndex={-1}>{scene.title}</h2>
      <p>{scene.text}</p>
      {current === "wolf_sigil" && <aside className="exit-home-signal" aria-labelledby="exit-home-signal-title">
        <h3 id="exit-home-signal-title">Incoming transmission · Home</h3>
        <p>At the sigil, Violet pauses over a loose contact. Three soft tones come through on the maintenance channel. PIXIE puts the message on screen.</p>
        <p><q>Violet, this is Home. The key still works from your side.</q></p>
        <p id="exit-home-signal-note">Optional five-second signal. There’s no spoken audio, and listening doesn’t unlock or change any choice.</p>
        <audio controls preload="none" aria-label="Play the three-tone Home signal" aria-describedby="exit-home-signal-note">
          <source src={artRoot + "violet-home-signal.mp3"} type="audio/mpeg" />
          <a href={artRoot + "violet-home-signal.mp3"}>Open the optional Home signal audio</a>
        </audio>
        <PersonalSignal />
      </aside>}
      {current === "wolf_sigil" && <RepairingBabel />}
      {isFlashback && <figure className="exit-flashback-media">
        {/* Static, optimized WebP files are served from the same host as the reader. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={sceneArt.src} alt={sceneArt.alt} width={current === "sigil_return" ? 944 : 960} height={current === "sigil_return" ? 532 : 540} decoding="async" />
        <figcaption>{sceneArt.caption}</figcaption>
        {(current === "wolf_sigil" || current === "old_coin") && <details key={current}>
          <summary>{current === "wolf_sigil" ? "Watch the 5-second preview (shows Violet’s choice)" : "Watch the 5-second audition shot"}</summary>
          <video controls playsInline preload="none" poster={auditionArt.src} aria-label="Violet’s audition, a silent production test" aria-describedby="violet-audition-description" width={768} height={432}>
            <source src={artRoot + "violet-audition-preview.mp4"} type="video/mp4" />
            <a href={artRoot + "violet-audition-preview.mp4"}>Open the audition clip</a>
          </video>
          <p id="violet-audition-description">Silent Root timing test: Violet lifts the coin and turns toward the door marked HOME as it closes. Watching is optional; all choices are available in the text.</p>
        </details>}
      </figure>}
      {video && <section className="exit-video" aria-label={video.title}><h3>{video.title}</h3>{video.warning && <p className="fy-disclaimer">Content note: {video.warning}</p>}{loadedVideo === current ? <iframe title={video.title} src={`https://www.youtube-nocookie.com/embed/${video.id}`} allowFullScreen referrerPolicy="strict-origin-when-cross-origin" /> : <button className="button secondary" type="button" onClick={() => setLoadedVideo(current)}>Load video</button>}<p><a href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noopener noreferrer">Watch on YouTube (new tab)</a> · Optional playback; loading connects to YouTube.</p></section>}
      {current === "sick_boi" && <p><a href="https://youtube.com/playlist?list=PLHbj3Gti2ieMOnRfdDEmwsUEd3KWtzyI8" target="_blank" rel="noopener noreferrer">Sick Boi film playlist (new tab)</a></p>}
      {(current === "sick_boi" || current === "sick_slaughter") && <details><summary>Clothing and merchandise (optional)</summary><p><a href="https://sickboi.com/" target="_blank" rel="noopener noreferrer">Sick Boi</a> · <a href="https://renmakesmerch.com/" target="_blank" rel="noopener noreferrer">Ren makes merch</a>. No purchase affects the story.</p></details>}
      {current === "wembley_convergence" && <p><Link href="/tour-resilience/london/#road-to-wembley">Road to Wembley travel and concert information</Link></p>}
      {scene.choices.some(choice => portals[choice.next]) && <p className="fy-disclaimer">Independent adventures open in a new tab. Return to this tab to resume your current scene. No shared scores or inventory.</p>}
      {trail.length > 1 && trail[trail.length - 2] === current && ["fox", "drayton", "green"].includes(current) && <p className="exit-scene-status" role="status">That entry does not match the record. Check the clue again, or return.</p>}
      {current === "replica" && <figure>
        <svg viewBox="0 0 320 170" role="img" aria-labelledby="clue-title clue-desc" style={{width:"100%",maxWidth:"320px",height:"auto"}}>
          <title id="clue-title">PIXIE’s fictional Room 5 key and junction mark</title>
          <desc id="clue-desc">A key marked 5 beside three intersecting lines. One path leads to the Secret Garden; a second is marked OVO. A yellow rectangle represents the optional door.</desc>
          <rect x="3" y="3" width="314" height="164" rx="9" fill="#20222c" stroke="#d7d6df"/>
          <g fill="none" stroke="#f1ce63" strokeWidth="6" strokeLinejoin="round"><circle cx="55" cy="66" r="25"/><path d="M80 66 H138 V86 H122 V76 H109 V66"/></g>
          <text x="55" y="72" fontSize="19" textAnchor="middle" fill="#f1ce63">5</text>
          <g stroke="#f4f4fa" strokeWidth="3" fill="none"><path d="M170 127 V77 L215 32 M170 77 L262 77 M170 77 L215 127"/></g>
          <rect x="212" y="111" width="16" height="26" fill="#f1ce63"/>
          <g fill="#f4f4fa" fontSize="11"><text x="220" y="26">Garden</text><text x="265" y="80">OVO</text><text x="232" y="142">Door</text></g>
        </svg>
        <figcaption>The fictional field card is available to every player, not hidden at the hotel.</figcaption>
      </figure>}
      {(current === "room" || current === "replica") && <p><Link className="fy-official-link" href="/tour-resilience/london/#wolfs-tavern" target="_blank" rel="noopener noreferrer">Read the Wolf’s Gambit travel account (new tab) ↗</Link></p>}
      {current === "garden" && <details>
        <summary>Ask PIXIE to repeat the clue</summary>
        <p>The illustrated copy and the remembered key carry the same fictional mark. Touch the sigil here or follow OVO. No real-world access is necessary.</p>
      </details>}
      {current === "sick_soul" && <p><a className="fy-official-link" href="https://www.patreon.com/cw/renmakesmusic" target="_blank" rel="noopener noreferrer">Join Ren’s Patreon for free (optional, new tab) ↗</a></p>}
      {current === "rebel" && <p><a className="fy-official-link" href="https://www.daddyslittlemortis.com/shop/p/glass-jar-soy-wax-candle">Visit The Rebel’s shop</a></p>}
      {!atEnding && <div className="exit-decisions">
        {primaryChoices.length > 0 && <><h3>{current === "old_coin" ? "Back to the present" : "What will you do?"}</h3><div className="fy-choices">{primaryChoices.map(renderChoice)}</div></>}
        {otherChoices.length > 0 && <details key={current} className="exit-other-choices"><summary>{current === "wembley_junction" ? "Other records and routes" : "Other paths and return options"} ({otherChoices.length})</summary><div className="fy-choices">{otherChoices.map(renderChoice)}</div></details>}
        {exitChoices.length > 0 && <div className="fy-choices exit-independent-choices" aria-label="Ways to leave">{exitChoices.map(renderChoice)}</div>}
      </div>}
      {current === "obsidian_end" && <div className="fy-ending-actions"><a className="button primary" href="https://duet.loptrlab.com/">Play DUET ↗</a><Link className="button secondary" href="/every-day/#fans">Choose another adventure</Link></div>}
      {current === "missed" && <div className="fy-ending-actions"><Link className="button primary" href="/every-day/#fans">Choose another adventure</Link><Link className="button secondary" href="/tour-resilience/london/#road-to-wembley">Continue your journey</Link></div>}
      {current === "ren_end" && <div className="fy-ending-actions"><button className="button primary" type="button" onClick={() => move("wembley_convergence")}>Continue to the shared Wembley scene</button><a className="button primary" href="https://www.facebook.com/share/1A5PEJQj44/">Our Facebook concert announcement ↗</a><Link className="button secondary" href="/tour-resilience/london/#road-to-wembley">Official concert and travel information</Link></div>}
      {(current === "crown_end" || current === "crown_rejected") && <div className="fy-ending-actions"><button className="button primary" type="button" onClick={() => move("wembley_convergence")}>Continue to the shared Wembley scene</button><Link className="button primary" href="/tour-resilience/london/#road-to-wembley">Road to Wembley</Link><a className="button secondary" href="https://www.facebook.com/share/1A5PEJQj44/">Our Facebook concert announcement ↗</a><a className="button secondary" href="https://duet.loptrlab.com/">Explore DUET ↗</a></div>}
      {current === "wembley_exit" && <div className="fy-ending-actions"><p>The concert is optional. Follow the real-world guide or stop here.</p><Link className="button primary" href="/tour-resilience/london/#road-to-wembley">Road to Wembley</Link><a className="button secondary" href="https://www.facebook.com/share/1A5PEJQj44/">Our Facebook concert announcement ↗</a><Link className="button secondary" href="/adventure/#make-an-adventure">Build your own adventure</Link></div>}
      {current === "exit" && <div className="fy-ending-actions">
        <p>One way to leave another. Walk away from unfinished work and follow what still feels like yours.</p>
        <Link className="button primary" href="/every-day/#fans">Choose another story</Link>
        <a className="button secondary" href="https://notatoymerch.myshopify.com/products/filthy-yuck-comic">Explore the official FILTHY YUCK! comic ↗</a>
        <Link className="text-link" href="/filthy-yuck/">Continue to NOT A TOY and FILTHY YUCK!</Link>
        <Link className="button secondary" href="/adventure/#make-an-adventure">Build your own adventure</Link>
      </div>}
      <div className="fy-story-footer">
        <p>You can leave at any time. There is no required ending or score.</p>
        <Link href="/every-day/#fans">Choose another story</Link>
      </div>
    </div>
    {!musicScene && <aside className="exit-story-art" aria-label="Story artwork">
      <figure key={art.src} className="exit-concept-art"><img src={art.src} width={art.width} height={art.height} alt={art.alt} decoding="async" onError={(event) => { event.currentTarget.hidden = true; }} /><figcaption>{art.caption}</figcaption></figure>
      <p>All clues and decisions are available in the story text.</p>
    </aside>}
  </section>;
}
