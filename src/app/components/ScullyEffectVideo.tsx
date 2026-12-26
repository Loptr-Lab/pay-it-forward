"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const title = "BrainCraft: How Dana Scully Changed Science (PBS)";
const source = "https://www.pbs.org/video/how-dana-scully-changed-science-cd6jwn/";
const playerUrl = "https://player.pbs.org/viralplayer/3018029417/";
const thumbnail = "https://image.pbs.org/video-assets/HeDnYLF-asset-mezzanine-16x9-ge7tpI4.jpg?format=jpg&resize=960x540";

export default function ScullyEffectVideo() {
  const [loaded, setLoaded] = useState(false);
  const player = useRef<HTMLIFrameElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const wasLoaded = useRef(false);
  useEffect(() => {
    if (loaded) {
      wasLoaded.current = true;
      player.current?.focus();
    } else if (wasLoaded.current) {
      opener.current?.focus();
    }
  }, [loaded]);
  return (
    <figure className="editorial-media-figure" id="scully-effect-video">
      <div className="music-video-frame">
        {loaded ? (
          <iframe ref={player} title={title} src={playerUrl} referrerPolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
        ) : (
          <button ref={opener} type="button" className="editorial-video-load" onClick={() => setLoaded(true)} aria-label={"Load " + title}>
            <Image src={thumbnail} alt="Dana Scully in a dark suit beside the words The Scully Effect." width={960} height={540} unoptimized />
            <span>Load PBS video ▶</span>
          </button>
        )}
      </div>
      {loaded && <button className="button secondary" type="button" onClick={() => setLoaded(false)}>Close external video</button>}
      <figcaption className="editorial-note"><strong>How Dana Scully Changed Science.</strong> BrainCraft with Vanessa Hill, PBS, November 1, 2018 (6m 27s, closed captions available). Official source-hosted thumbnail and PBS video player; no autoplay. Loading the external player contacts PBS. <a href={source}>Watch on PBS or choose its Transcript tab</a>. The episode examines why role models matter and asks whether Scully’s influence can be separated from viewers’ pre-existing interest in science.</figcaption>
    </figure>
  );
}
