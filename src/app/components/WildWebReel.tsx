"use client";

import Script from "next/script";

const reel = "https://www.instagram.com/reel/DguaR_PTnlC/";
const permalink = reel + "?utm_source=ig_embed&utm_campaign=loading";

export default function WildWebReel() {
  return (
    <figure className="wild-web-reel">
      <blockquote className="instagram-media" data-instgrm-captioned="" data-instgrm-permalink={permalink} data-instgrm-version="14">
        <p><a href={reel} target="_blank" rel="noopener noreferrer">View this post on Instagram</a></p>
        <p><a href={reel} target="_blank" rel="noopener noreferrer">A post shared by Leah Gilly (@gillys_wild_web)</a></p>
      </blockquote>
      <Script
        id="wild-web-instagram-embed"
        src="https://www.instagram.com/embed.js"
        strategy="afterInteractive"
        onReady={() => {
          const instagram = (window as Window & { instgrm?: { Embeds?: { process: () => void } } }).instgrm;
          instagram?.Embeds?.process();
        }}
      />
      <figcaption>Leah Gilly · Gilly’s Wild Web. <a href={reel} target="_blank" rel="noopener noreferrer">Watch the original Reel on Instagram ↗</a> if the embedded video does not load.</figcaption>
    </figure>
  );
}
