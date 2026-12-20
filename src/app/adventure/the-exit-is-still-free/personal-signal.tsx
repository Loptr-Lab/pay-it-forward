"use client";

import { useEffect, useState } from "react";

const signs = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"] as const;
const tracks = [
  { artist: "Tycho", title: "A Walk", album: "Dive", mood: "Forward motion" },
  { artist: "Nils Frahm", title: "Ambre", album: "Wintermusik", mood: "Solid ground" },
  { artist: "Brian Eno", title: "An Ending (Ascent)", album: "Apollo: Atmospheres and Soundtracks", mood: "Open sky" },
  { artist: "Ólafur Arnalds", title: "saman", album: "re:member", mood: "Back to shore" },
] as const;

function tones(sign: number) {
  return [0, 3, 7].map(interval => 196 * 2 ** ((sign + interval) / 12));
}

function makeWave(frequencies: number[], house: number) {
  const rate = 22050;
  const spacing = 0.73 + (house - 1) * 0.055;
  const duration = 0.94;
  const count = Math.ceil(rate * (0.45 + spacing * 2 + duration));
  const buffer = new ArrayBuffer(44 + 2 * count);
  const view = new DataView(buffer);
  const tag = (offset: number, text: string) => {
    for (let i = 0; i < text.length; i++) view.setUint8(offset + i, text.charCodeAt(i));
  };
  tag(0, "RIFF");
  view.setUint32(4, buffer.byteLength - 8, true);
  tag(8, "WAVEfmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, rate, true);
  view.setUint32(28, 2 * rate, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  tag(36, "data");
  view.setUint32(40, 2 * count, true);
  for (let i = 0; i < count; i++) {
    let sample = 0;
    frequencies.forEach((frequency, n) => {
      const t = i / rate - 0.2 - n * spacing;
      if (t < 0 || t >= duration) return;
      const envelope = Math.sin(Math.PI * t / duration) ** 2;
      sample += 0.08 * envelope * Math.sin(2 * Math.PI * t * frequency);
    });
    view.setInt16(44 + 2 * i, Math.round(sample * 32767), true);
  }
  return new Blob([buffer], { type: "audio/wav" });
}

function SignalControls() {
  const [sign, setSign] = useState("");
  const [house, setHouse] = useState("");
  const [waveUrl, setWaveUrl] = useState<string>();
  useEffect(() => () => { if (waveUrl) URL.revokeObjectURL(waveUrl); }, [waveUrl]);

  const signIndex = signs.findIndex(value => value === sign);
  const houseNumber = Number(house);
  const valid = signIndex >= 0 && Number.isInteger(houseNumber) && houseNumber >= 1 && houseNumber <= 12;
  const frequencies = valid ? tones(signIndex) : [];
  const first = valid ? signIndex % tracks.length : 0;
  const playlist = [...tracks.slice(first), ...tracks.slice(0, first)];
  const csv = ["title,artist,album", ...playlist.map(track =>
    [track.title, track.artist, track.album].map(value => '"' + value.replaceAll('"', '""') + '"').join(",")
  )].join("\r\n") + "\r\n";

  return <>
    <p>PIXIE can turn a Hekate sign and house into your own three-note signal. Use a placement you already know, or choose one for your character. This is a musical rule for the story, not a chart calculator or a sleep or health tool.</p>
    <p id="signal-privacy">No birth date, time, location, or account needed. Your choices stay in this panel and clear when you close it or leave the scene. Only files you choose to download are saved to your device; the track list contains no chart details.</p>
    <fieldset aria-describedby="signal-privacy">
      <legend>Choose a Hekate placement</legend>
      <div className="exit-signal-fields">
        <label>Hekate sign
          <select value={sign} onChange={event => { setSign(event.target.value); setWaveUrl(undefined); }}>
            <option value="">Choose a sign</option>
            {signs.map(value => <option key={value}>{value}</option>)}
          </select>
        </label>
        <label>Hekate house
          <select value={house} onChange={event => { setHouse(event.target.value); setWaveUrl(undefined); }}>
            <option value="">Choose a house</option>
            {Array.from({length: 12}, (_, i) => i + 1).map(value => <option key={value} value={value}>House {value}</option>)}
          </select>
        </label>
      </div>
    </fieldset>
    <p>The sign sets the pitch and which track comes first. The house sets the space between notes.</p>
    <div className="exit-signal-actions">
      <button className="button secondary" type="button" disabled={!valid} onClick={() => setWaveUrl(URL.createObjectURL(makeWave(frequencies, houseNumber)))}>Make my signal</button>
      <button className="button secondary" type="button" onClick={() => { setSign(""); setHouse(""); setWaveUrl(undefined); }}>Clear choices</button>
    </div>
    <div role="status">{waveUrl && <p>Your signal is ready: {frequencies.map(value => value.toFixed(1)).join(", ")} Hz.</p>}</div>
    {waveUrl && <div className="exit-signal-output">
      <audio key={waveUrl} controls preload="metadata" aria-label="Play your personal signal" src={waveUrl} />
      <p><a href={waveUrl} download="home-signal.wav">Save your signal (WAV)</a></p>
      <h4>After the signal: {playlist[0].mood}</h4>
      <ol>{playlist.map(track => <li key={track.title}>{track.title} · {track.artist}</li>)}</ol>
      <div className="exit-signal-actions">
        <a className="button secondary" href={`data:text/csv;charset=utf-8,${encodeURIComponent(csv)}`} download="home-signal-playlist.csv">Download playlist (CSV)</a>
        <a href="https://support.soundiiz.com/hc/en-us/articles/360010006793-What-is-the-CSV-format-to-import-playlists-and-favorites" target="_blank" rel="noopener noreferrer">Soundiiz import guide (new tab)</a>
      </div>
      <p>In Soundiiz, choose <strong>Import Playlist → From File</strong>, then review the matches. The CSV lists released tracks, not audio. Your generated signal is a separate WAV and cannot be imported as a streaming track through Soundiiz.</p>
    </div>}
  </>;
}

export default function PersonalSignal() {
  const [open, setOpen] = useState(false);
  return <details className="exit-personal-signal" onToggle={event => setOpen(event.currentTarget.open)}>
    <summary>Make your own Home signal (optional)</summary>
    {open && <SignalControls />}
  </details>;
}
