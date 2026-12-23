"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const videoId = "K3GQjjVlrF4";
const title = "Call Me Karizma – 1991, official music video";
const videoPage = `https://www.youtube.com/watch?v=${videoId}`;

export default function KarizmaOfficialVideo() {
  const [loaded, setLoaded] = useState(false);
  const player = useRef<HTMLIFrameElement>(null);
  useEffect(() => { if (loaded) player.current?.focus(); }, [loaded]);
  return (
    <figure className="editorial-media-figure">
      <div className="music-video-frame">
        {loaded ? (
          <iframe ref={player} title={title} src={`https://www.youtube-nocookie.com/embed/${videoId}`} referrerPolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
        ) : (
          <button type="button" className="editorial-video-load" onClick={() => setLoaded(true)} aria-label={"Load " + title}>
            <Image src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`} alt="" width={480} height={360} unoptimized />
            <span>Load official video ▶</span>
          </button>
        )}
      </div>
      {loaded && <button className="button secondary" type="button" onClick={() => setLoaded(false)}>Close external video</button>}
      <figcaption className="editorial-note"><a href={videoPage}>Watch 1991 on the official artist channel</a>. Official YouTube thumbnail; video loads only on request, without autoplay. Direction/camera/editing: Slava Kazakov; color: Andrey Provotorov; styling: Rostislav Tumashev; title design: Ilya Morozov; photo credit from video description: Ivan Ev. Not a re-upload.</figcaption>
    </figure>
  );
}
