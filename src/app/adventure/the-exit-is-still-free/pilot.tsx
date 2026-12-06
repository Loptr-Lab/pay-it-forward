"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";

type Scene = {
  title: string;
  text: string;
  choices: { label: string; next: string }[];
};

export default function Pilot({ start, scenes }: { start: string; scenes: Record<string, Scene> }) {
  const [current, setCurrent] = useState(start);
  const heading = useRef<HTMLHeadingElement>(null);
  const scene = scenes[current];

  function move(next: string) {
    flushSync(() => setCurrent(next));
    heading.current?.focus();
  }

  return <section className="fy-story-wrap" aria-label="Play the pilot">
    <div className="fy-story-panel">
      <h2 ref={heading} tabIndex={-1}>{scene.title}</h2>
      <p>{scene.text}</p>
      {(current === "room" || current === "replica") && <p><Link className="fy-official-link" href="/tour-resilience/london/#wolfs-tavern" target="_blank" rel="noopener noreferrer">Read the Wolf’s Gambit travel account (new tab) ↗</Link></p>}
      {current === "garden" && <details>
        <summary>Ask PIXIE to repeat the clue</summary>
        <p>The illustrated copy and the remembered key carry the same fictional mark. Touch the sigil here or follow OVO. No real-world access is necessary.</p>
      </details>}
      {current === "yellow_door" && <p><a className="fy-official-link" href="https://ibloud.github.io/inpatient-corridors-review/interactive/yellow-door/docs/" target="_blank" rel="noopener noreferrer">Open the independent Yellow Door pilot (new tab) ↗</a></p>}
      {current === "rebel" && <p><a className="fy-official-link" href="https://www.daddyslittlemortis.com/shop/p/glass-jar-soy-wax-candle">Visit The Rebel’s shop</a></p>}
      <div className="fy-choices">
        {scene.choices.map(({ label, next }) => <button key={label} type="button" onClick={() => move(next)}>{label}</button>)}
      </div>
      {current === "wembley_exit" && <div className="fy-ending-actions"><p>The concert is optional. Follow the real-world guide or stop here.</p><Link className="button primary" href="/tour-resilience/london/#road-to-wembley">Road to Wembley</Link><a className="button secondary" href="https://www.facebook.com/share/1A5PEJQj44/">Our Facebook concert announcement ↗</a><Link className="button secondary" href="/adventure/#make-an-adventure">Build your own adventure</Link></div>}
      {scene.choices.length === 0 && current !== "wembley_exit" && <div className="fy-ending-actions">
        <p>One way to leave another. Walk away from unfinished work and follow what still feels like yours.</p>
        <Link className="button primary" href="/every-day/#fans">Choose another story</Link>
        <a className="button secondary" href="https://notatoymerch.myshopify.com/products/filthy-yuck-comic">Explore the official FILTHY YUCK! comic ↗</a>
        <Link className="text-link" href="/filthy-yuck/">Continue to NOT A TOY and FILTHY YUCK!</Link>
        <Link className="button secondary" href="/adventure/#make-an-adventure">Build your own adventure</Link>
      </div>}
      <div className="fy-story-footer">
        <button type="button" className="fy-small-reset" onClick={() => move(start)}>Restart the pilot</button>
      </div>
    </div>
  </section>;
}
