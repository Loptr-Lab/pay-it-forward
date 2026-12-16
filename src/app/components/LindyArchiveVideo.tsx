"use client";

import { useEffect, useRef, useState } from "react";

const video = "dSAOV6XEjXA";

export default function LindyArchiveVideo() {
  const region = useRef<HTMLElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [visible, setVisible] = useState(false);
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setEnabled(!motion.matches);
    sync();
    motion.addEventListener("change", sync);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting && entry.intersectionRatio >= 0.5 && !document.hidden), { threshold: [0, 0.5] });
    if (region.current) observer.observe(region.current);
    const hide = () => { if (document.hidden) setVisible(false); else if (region.current) { observer.unobserve(region.current); observer.observe(region.current); } };
    document.addEventListener("visibilitychange", hide);
    return () => { observer.disconnect(); motion.removeEventListener("change", sync); document.removeEventListener("visibilitychange", hide); };
  }, []);
  const playing = visible && enabled;
  return <figure className="lindy-archive-video" ref={region}>
    <div className="lindy-archive-screen">
      {playing ? <iframe ref={frame} title="Whitey’s Lindy Hoppers in Hellzapoppin’ (1941)" src={`https://www.youtube-nocookie.com/embed/${video}?autoplay=1&mute=1&playsinline=1&controls=1&rel=0`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" /> : <div className="lindy-archive-placeholder"><strong>Hellzapoppin’ (1941)</strong><span>Whitey’s Lindy Hoppers</span></div>}
    </div>
    <button type="button" className="button secondary" onClick={() => setEnabled(value => !value)}>{enabled ? "Pause / disable autoplay" : "Enable muted playback"}</button>
    <figcaption>Whitey’s Lindy Hoppers performing in <em>Hellzapoppin’</em> (1941), choreographed by Frankie Manning. Historical performance, not a beginner tutorial. <a href="https://www.youtube.com/watch?v=dSAOV6XEjXA">Watch on YouTube ↗</a> · <a href="https://www.frankiemanningfoundation.org/frankie-photos-and-videos">Historical credits ↗</a></figcaption>
  </figure>;
}
