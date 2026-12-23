"use client";

import { useEffect, useRef, useState } from "react";

const eventPressRelease = "https://www.globallymealliance.org/press-releases/lyme-disease-in-the-spotlight-charity-runway-event-at-nyfw-featuring-celebrities-and-advocates";

export default function ProjectLabCoatArtwork() {
  const [imageUnavailable, setImageUnavailable] = useState(false);
  const poster = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const image = poster.current;
    if (image?.complete && image.naturalWidth === 0) setImageUnavailable(true);
  }, []);

  return (
    <figure className="wild-web-artwork">
      {!imageUnavailable && (
        <a href={eventPressRelease}>
          <img
            ref={poster}
            src="https://www.globallymealliance.org/hubfs/events%20pg.jpg"
            alt="Runway 7 New York Fashion Week 2025 poster featuring a white lab coat and Global Lyme Alliance branding."
            width={1080}
            height={1080}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setImageUnavailable(true)}
          />
        </a>
      )}
      <figcaption>
        Project Lab Coat 2025 event artwork from{" "}
        <a href="https://www.globallymealliance.org/events">Global Lyme Alliance’s event archive</a>. Rights remain with their respective holders.{" "}
        <a href={eventPressRelease}>Read the official event announcement ↗</a>
      </figcaption>
    </figure>
  );
}
