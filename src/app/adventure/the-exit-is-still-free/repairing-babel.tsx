"use client";

import { useState } from "react";

export default function RepairingBabel() {
  const [mode, setMode] = useState("translation");
  const [help, setHelp] = useState(false);

  return (
    <details className="exit-home-signal exit-babel">
      <summary>Repairing Babel (optional language exercise)</summary>
      <p>Violet spots a scrap from the missing Rojo Ledger page. Its words echo the lettering on the sigil. You can skip this and use any of the normal story choices.</p>
      <fieldset>
        <legend>How much translation do you want?</legend>
        {[
          ["translation", "English translation"],
          ["guided", "Guided practice"],
          ["immersion", "Spanish immersion"],
        ].map(([value, label]) => (
          <label key={value}><input type="radio" name="babel-mode" value={value} checked={mode === value} onChange={() => {setMode(value); setHelp(false);}} /> {label} </label>
        ))}
      </fieldset>
      <p>Sigil: <strong lang="es">SALIDA</strong>{mode !== "immersion" && " (EXIT)"}</p>
      <p>Ledger: <q lang="es">La salida sigue abierta</q>{mode !== "immersion" && " (The exit is still open.)"}</p>
      <p>Doorway: <q lang="es">La puerta sigue abierta</q></p>
      {mode === "guided" && <p>Try swapping just the noun: <span lang="es">puerta</span> means “door.” What stayed the same?</p>}
      {mode !== "translation" && <button type="button" aria-expanded={help} aria-controls="babel-translation" onClick={() => setHelp(!help)}>{help ? "Hide translation help" : "Reveal translation help"}</button>}
      <div id="babel-translation" hidden={mode !== "translation" && !help}>
        <p><span lang="es">Salida</span> means “exit.” <span lang="es">La salida sigue abierta</span> means “The exit is still open.” <span lang="es">La puerta sigue abierta</span> means “The door is still open.”</p>
      </div>
    </details>
  );
}
