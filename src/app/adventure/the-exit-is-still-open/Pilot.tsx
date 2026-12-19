"use client";

import { Story } from "inkjs";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";

type Choice = { index: number; text: string };
type Scene = { title: string; lines: string[]; choices: Choice[] };

function readScene(story: Story): Scene {
  const tags = new Set<string>();
  const lines: string[] = [];
  while (story.canContinue) {
    const text = story.Continue()?.trim();
    for (const tag of story.currentTags ?? []) tags.add(tag);
    if (text) lines.push(text);
  }
  const title = tags.has("memory") ? "Earlier: the audition"
    : tags.has("clip") ? "Violet’s choice"
    : tags.has("ending") ? "Back on the landing" : "The public stairs";
  return { title, lines, choices: story.currentChoices.map(({ index, text }) => ({ index, text })) };
}

export default function Pilot({ compiledStory }: { compiledStory: string }) {
  const storyRef = useRef<Story | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const [scene, setScene] = useState(() => {
    const story = new Story(compiledStory);
    storyRef.current = story;
    return readScene(story);
  });

  function choose(index: number) {
    const story = storyRef.current;
    if (!story) return;
    story.ChooseChoiceIndex(index);
    const next = readScene(story);
    flushSync(() => setScene(next));
    heading.current?.focus();
  }

  function restart() {
    const story = new Story(compiledStory);
    storyRef.current = story;
    const first = readScene(story);
    flushSync(() => setScene(first));
    heading.current?.focus();
  }

  return <section id="play-story" className="fy-story-wrap exit-reader" aria-labelledby="current-scene" tabIndex={-1}>
    <div className="fy-story-panel">
      <h2 id="current-scene" ref={heading} tabIndex={-1}>{scene.title}</h2>
      {scene.lines.map((line, i) => <p key={i}>{line}</p>)}
      {scene.choices.length > 0
        ? <div className="fy-choices">{scene.choices.map(({ index, text }) => <button key={index} type="button" onClick={() => choose(index)}>{text}</button>)}</div>
        : <><p>End of this reading.</p>
          <div className="fy-choices"><button type="button" onClick={restart}>Start over</button></div>
          <h3>Leave one note</h3>
          <p>If you came from Facebook, go back to the original post and answer: “Where, if anywhere, did you lose the thread?” Feedback is optional. Facebook comments may be public, so please leave out personal information.</p></>}
      <noscript><p>Turn on JavaScript to choose a path. No sign-in is needed.</p></noscript>
    </div>
  </section>;
}
