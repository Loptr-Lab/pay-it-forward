/* eslint-disable @typescript-eslint/no-require-imports -- Playwright is installed outside the project on CI and resolved through NODE_PATH. */
const assert = require("node:assert/strict");
const { readFile } = require("node:fs/promises");
const { chromium } = require("playwright");

const url = new URL("/adventure/the-exit-is-still-free/", process.env.PIF_TEST_ORIGIN || "http://127.0.0.1:4173").href;
const sizes = [[390, 100, false], [820, 100, false], [1024, 100, true], [1440, 100, true], [1440, 200, false]];

async function run() {
  const browser = await chromium.launch({ executablePath: process.env.PIF_CHROMIUM_PATH });
  try {
    for (const [width, fontSize, sideBySide] of sizes) {
      const page = await browser.newPage({ viewport: { width, height: 900 } });
      try {
        assert.equal((await page.goto(url)).status(), 200);
        if (fontSize !== 100) await page.addStyleTag({ content: `html { font-size: ${fontSize}% !important; }` });
        await page.getByText("About the story and its real-world setting").click();
        const layout = await page.evaluate(() => {
          const box = (s) => document.querySelector(s).getBoundingClientRect().toJSON();
          const image = document.querySelector(".exit-hero-flashback img");
          return {
            copy: box(".exit-hero-copy"), art: box(".exit-hero-flashback"),
            note: box(".exit-context"), reader: box(".exit-reader"),
            imageWidth: image.naturalWidth,
            styles: [...document.querySelectorAll('link[rel="stylesheet"]')].map((a) => new URL(a.href).pathname),
            horizontalOverflow: document.documentElement.scrollWidth > window.innerWidth,
          };
        });
        const label = `${width}px / ${fontSize}%`;
        assert.equal(layout.horizontalOverflow, false, label);
        assert.equal(layout.imageWidth, 960, label);
        assert.equal(layout.styles.length, 1, label);
        assert.match(layout.styles[0], /^\/_next\/static\/css\//, label);
        assert.ok(Math.abs(layout.copy.left - layout.reader.left) < 2, label);
        assert.ok(Math.abs(layout.copy.width - layout.note.width) < 2, label);
        if (sideBySide) {
          assert.ok(layout.art.left >= layout.copy.right && Math.abs(layout.art.top - layout.copy.top) < 2, label);
        } else {
          assert.ok(layout.art.top >= layout.copy.bottom, label);
        }

        const open = page.getByRole("link", { name: "Open the flashback" });
        const reader = page.locator("#play-story");
        const sigil = reader.getByRole("heading", { name: /The sigil at Wolf’s Tavern/ });
        await open.focus();
        await open.press("Enter");
        await page.waitForURL("**/?scene=wolf-sigil#play-story");
        await sigil.waitFor();
        await page.waitForFunction(() => document.activeElement === document.querySelector("#play-story h2"));
        const babel = reader.getByText("Repairing Babel (optional language exercise)", { exact: true });
        await babel.focus();
        await babel.press("Enter");
        const exercise = reader.locator("details").filter({ has: babel });
        assert.equal(await exercise.getByRole("radio", { name: "English translation" }).isChecked(), true, label);
        const targets = await exercise.locator("label").evaluateAll(labels =>
          labels.map(label => { const {top, bottom, height} = label.getBoundingClientRect(); return {top, bottom, height}; }));
        assert.equal(targets.length, 3, label);
        assert.ok(targets.every((target, idx) => target.height >= 44 && (idx === 0 || target.top >= targets[idx - 1].bottom)), label);
        const translation = exercise.getByText("The door is still open.", { exact: false });
        assert.equal(await translation.isVisible(), true, label);
        await exercise.getByRole("radio", { name: "Guided practice" }).check();
        await exercise.getByText("Try swapping just the noun:", { exact: false }).waitFor();
        assert.equal(await translation.isVisible(), false, label);
        await exercise.getByRole("radio", { name: "Spanish immersion" }).check();
        assert.equal(await exercise.locator("[lang=es]", { hasText: "La puerta sigue abierta" }).first().isVisible(), true, label);
        await exercise.getByRole("button", { name: "Reveal translation help" }).press("Enter");
        assert.equal(await translation.isVisible(), true, label);
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, label);
        const transmission = reader.getByRole("complementary", { name: "Incoming transmission · Home" });
        await transmission.getByText("Violet, this is Home. The key still works from your side.").waitFor();
        const cue = transmission.locator("audio");
        assert.equal(await cue.evaluate((audio) => audio.controls && audio.paused && !audio.autoplay && audio.preload === "none" && audio.getBoundingClientRect().right <= window.innerWidth), true, label);
        const source = await cue.locator("source").getAttribute("src");
        assert.ok(source, label);
        const sound = await page.request.get(new URL(source, url).href);
        assert.equal(sound.status(), 200, label);
        assert.match(sound.headers()["content-type"], /audio\/mpeg/, label);
        const personal = transmission.getByText("Make your own Home signal (optional)", { exact: true });
        await personal.click();
        const sign = transmission.getByLabel("Hekate sign");
        const house = transmission.getByLabel("Hekate house");
        const generate = transmission.getByRole("button", { name: "Make my signal" });
        assert.equal(await generate.isEnabled(), false, label);
        await sign.selectOption("Taurus");
        await house.selectOption("3");
        const attemptedRequests = [];
        const recordRequest = request => attemptedRequests.push(request.url());
        page.on("request", recordRequest);
        const first = await page.evaluate(() => ({url: location.href, local: JSON.stringify(localStorage), session: JSON.stringify(sessionStorage), cookies: document.cookie}));
        await generate.click();
        const player = transmission.getByLabel("Play your personal signal");
        await player.waitFor({ state: "attached" });
        assert.ok(await player.evaluate(audio => audio.paused && !audio.autoplay && audio.src.startsWith("blob:")), label);
        const signalDownload = page.waitForEvent("download");
        await transmission.getByRole("link", { name: "Save your signal (WAV)" }).click();
        const wavFile = await signalDownload;
        const data = await readFile(await wavFile.path());
        assert.equal(wavFile.suggestedFilename(), "home-signal.wav", label);
        assert.equal(data.toString("ascii", 0, 4), "RIFF", label);
        assert.equal(data.toString("ascii", 8, 12), "WAVE", label);
        const exportDownload = page.waitForEvent("download");
        await transmission.getByRole("link", { name: "Download playlist (CSV)" }).click();
        const csvFile = await exportDownload;
        const contents = await readFile(await csvFile.path(), "utf8");
        assert.match(contents, /^title,artist,album\r\n"Ambre","Nils Frahm","Wintermusik"/, label);
        assert.equal(contents.trim().split("\r\n").length, 5, label);
        assert.doesNotMatch(contents, /Taurus|House 3/, label);
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, label);
        const last = await page.evaluate(() => ({url: location.href, local: JSON.stringify(localStorage), session: JSON.stringify(sessionStorage), cookies: document.cookie}));
        assert.deepEqual(last, first, label);
        assert.deepEqual(attemptedRequests.filter(url => /^https?:/.test(url)), [], label);
        page.off("request", recordRequest);
        await personal.click();
        await player.waitFor({ state: "detached" });
        await personal.click();
        assert.equal(await sign.inputValue(), "", label);
        assert.equal(await house.inputValue(), "", label);
        await reader.getByRole("button", { name: "Skip the memory and follow the garden path." }).click();
        await reader.getByRole("heading", { name: "The Secret Garden" }).waitFor();
        assert.equal(await cue.count(), 0, label);
        assert.equal(await babel.count(), 0, label);
        await open.press("Enter");
        await sigil.waitFor();
        await page.waitForFunction(() => document.activeElement === document.querySelector("#play-story h2"));
        await babel.click();
        assert.equal(await exercise.getByRole("radio", { name: "English translation" }).isChecked(), true, label);
        console.log(`${label}: aligned, ${sideBySide ? "two columns" : "stacked"}, one CSS, keyboard route and re-entry passed`);
      } finally {
        await page.close();
      }
    }
  } finally {
    await browser.close();
  }
}

run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
