"use client";

import { useRef, useState } from "react";

const readinessItems = [
  "Clear service or purpose",
  "Useful sample the recipient can use independently",
  "Rights and credit recorded; unresolved material excluded",
  "Editable materials and readable accessible export",
  "Human-reviewed factual claims and disclosure",
  "Optional, consent-based contact and recipient control",
] as const;

const goals = [
  "Make my service easier to understand",
  "Create a useful sample or introduction",
  "Prepare accessible, publishable materials",
  "Explore an artist-owned audience or community destination",
  "Evaluate an existing workflow or commercial opportunity",
  "Another goal",
] as const;

export default function CreatorSpark() {
  const [goal, setGoal] = useState("");
  const [asset, setAsset] = useState("");
  const [nextStep, setNextStep] = useState("");
  const [checked, setChecked] = useState<boolean[]>(readinessItems.map(() => false));
  const [showBrief, setShowBrief] = useState(false);
  const [status, setStatus] = useState("");
  const outputRef = useRef<HTMLTextAreaElement>(null);
  const walkthroughRef = useRef<HTMLDetailsElement>(null);
  const count = checked.filter(Boolean).length;

  const brief = [
    "PLAY IT FORWARD · SELF-SERVE SPARK",
    "My editable working brief · not a proposal, quote or assessment",
    "",
    "Goal: " + (goal || "Not selected"),
    "Existing asset (description only): " + (asset.trim() || "Not supplied"),
    "Practical next step: " + (nextStep.trim() || "Not decided"),
    "",
    "Readiness check (self-reported): " + count + " / " + readinessItems.length,
    ...readinessItems.map((item, i) => (checked[i] ? "[x] " : "[ ] ") + item),
    "",
    "Unmarked items are opportunities to review, not a judgment. Checked items are self-reported, not independently verified.",
    "Before sharing: review permissions, truthful claims, access needs, and whether the asset can be shared. Keep private details out of public materials.",
    "Free learning: https://loptrlab.com/training/",
    "Gift kit and proposed service pathway: https://playitforward.loptrlab.com/creator-readiness/",
    "You may adapt this brief yourself. An inquiry is optional and any paid scope or quote requires a separate written agreement.",
  ].join("\n");

  async function copyBrief() {
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(brief);
      setStatus("Brief copied. You choose where to paste it.");
    } catch {
      outputRef.current?.focus();
      outputRef.current?.select();
      setStatus("Clipboard access is unavailable. The brief is selected so you can copy it manually.");
    }
  }

  function downloadBrief() {
    const url = URL.createObjectURL(new Blob([brief], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "my-creator-spark-brief.txt";
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setStatus("Download requested. Your browser decides where to save the file.");
  }

  function reset() {
    setGoal("");
    setAsset("");
    setNextStep("");
    setChecked(readinessItems.map(() => false));
    setShowBrief(false);
    setStatus("Spark cleared.");
  }

  return (
    <section className="editorial-card editorial-card-spaced creator-spark" id="self-serve-spark" aria-labelledby="spark-title">
      <p className="eyebrow">OPTIONAL SELF-SERVE · FOR CREATORS WHO FOUND US</p>
      <h2 id="spark-title">Your 14-minute Spark</h2>
      <p>Not sure what help you need? Use this free self-serve companion to our existing 15-minute Spark. Four short prompts turn one idea into an editable working brief. The time guidance is optional; pause, skip or leave freely.</p>
      <p>Everything you type stays in the open page’s memory. Nothing is sent to us, stored for later, added to a mailing list or passed to an AI service. Refreshing the page clears your progress, so copy or download the brief if you want to keep it. Please use a general asset description, not names, email addresses, private URLs or files.</p>
      <p>You are opted out and not enrolled by default. Opening the walkthrough or choosing a goal does not join a list, share your contact details, invite a direct-message conversation or authorize future paid work. Each of those would need its own explicit opt-in. Declining or leaving never affects access to free content, and any conversation through a separate platform must be mutually chosen.</p>
      <p><a href="#readiness-overview">Return to Creator Readiness overview and free gift kit</a> · <a href="#service-path">Skip to optional service pathways</a></p>
      <details ref={walkthroughRef} className="spark-walkthrough">
        <summary>Start the optional walkthrough</summary>
        <fieldset>
          <legend>1 · Choose a goal (2 minutes)</legend>
          <label htmlFor="spark-goal">What would be useful to you right now?</label>
          <select id="spark-goal" value={goal} onChange={e => setGoal(e.target.value)}>
            <option value="">Choose a goal (optional)</option>
            {goals.map(item => <option key={item} value={item}>{item}</option>)}
          </select>
        </fieldset>
        <fieldset>
          <legend>2 · Identify one existing asset (3 minutes)</legend>
          <label htmlFor="spark-asset">Describe one thing you already have (optional)</label>
          <p id="spark-asset-help">For example, a sample reel, artwork, press kit, website or rough game concept. Do not upload or paste private materials.</p>
          <textarea id="spark-asset" aria-describedby="spark-asset-help" value={asset} maxLength={500} rows={3} onChange={e => setAsset(e.target.value)} />
        </fieldset>
        <fieldset>
          <legend>3 · Choose one practical next step (4 minutes)</legend>
          <label htmlFor="spark-next-step">What could you complete with what you have?</label>
          <p id="spark-step-help">Try describing one useful result you can test, such as an accessible export, a rights check or a short playable demo.</p>
          <textarea id="spark-next-step" aria-describedby="spark-step-help" value={nextStep} maxLength={500} rows={3} onChange={e => setNextStep(e.target.value)} />
        </fieldset>
        <fieldset>
          <legend>4 · Check readiness (5 minutes)</legend>
          <p>Use the same six items as the free gift kit. Only mark what you have already completed. You can leave every item blank.</p>
          <div className="spark-checks">
            {readinessItems.map((item, i) => <label key={item}><input type="checkbox" checked={checked[i]} onChange={e => { const isChecked = e.target.checked; setChecked(previous => previous.map((value, index) => index === i ? isChecked : value)); }} /> <span>{item}</span></label>)}
          </div>
          <p role="status" aria-live="polite">{count} of {readinessItems.length} items marked complete (self-reported).</p>
        </fieldset>
        <div className="spark-actions">
          <button type="button" className="button secondary" onClick={() => { setShowBrief(true); setStatus("Working brief ready below."); }}>Generate my working brief</button>
          <button type="button" className="button secondary" onClick={reset}>Clear Spark</button>
        </div>
        {showBrief && <section aria-labelledby="spark-output-title">
          <h3 id="spark-output-title">Your editable working brief</h3>
          <p>The brief below updates as you change your answers. Copy it to your own editor or download the plain-text version to edit later.</p>
          <label htmlFor="spark-output">Working brief (select to copy manually)</label>
          <textarea ref={outputRef} id="spark-output" value={brief} readOnly rows={12} />
          <div className="spark-actions">
            <button type="button" className="button secondary" onClick={copyBrief}>Copy brief</button>
            <button type="button" className="button secondary" onClick={downloadBrief}>Download editable brief</button>
          </div>
          <p>Keep this for yourself or, if you choose, review and share it with a human. We do not receive the brief unless you deliberately send it yourself.</p>
        </section>}
        <p role="status" aria-live="polite">{status}</p>
        <p><a className="button secondary" href="mailto:questions@loptrlab.com?subject=Creator%20Readiness%20inquiry">Optional: open an email inquiry</a></p>
        <p>Opens your own email app with a generic subject only. You choose whether and what to send. This does not send answers, book a meeting, request payment or promise a quote.</p>
        <div className="spark-actions">
          <button type="button" className="button secondary" onClick={() => { reset(); const walkthrough = walkthroughRef.current; if (walkthrough) { walkthrough.open = false; walkthrough.querySelector("summary")?.focus(); } }}>Stop and clear walkthrough</button>
          <a href="#readiness-overview">Return to free gift kit without sharing</a>
        </div>
      </details>
    </section>
  );
}
