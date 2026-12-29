import { readFile, writeFile } from "node:fs/promises";
import { escape, linkTarget, renderPage } from "../preview.mjs";

const [inputPath, outputPath] = process.argv.slice(2);
if (!inputPath || !outputPath) {
  console.error("Usage: node render.mjs <page.json> <output.html>");
  process.exit(1);
}

const page = JSON.parse(await readFile(inputPath, "utf8"));
const css = await readFile(new URL("./layout.css", import.meta.url), "utf8");

function action(link, primary = false) {
  return link ? `<a class="stream-action${primary ? " stream-primary" : ""}" href="${linkTarget(link.url)}">${escape(link.label)}</a>` : "";
}

function player(stream) {
  if (stream.embedUrl) {
    const url = new URL(stream.embedUrl);
    if (url.protocol !== "https:") throw new Error("Use an HTTPS livestream embed URL.");
    return `<iframe src="${escape(url.href)}" title="${escape(stream.playerTitle ?? "Livestream video player")}" allow="fullscreen; picture-in-picture" allowfullscreen></iframe>`;
  }
  return `<div class="stream-player-note"><h2>${escape(stream.heading)}</h2><p>${escape(stream.text)}</p>${action(stream.link, true)}</div>`;
}

const body = `<main id="main" class="stream-page">
  <header class="stream-intro">
    <h1>${escape(page.title)}</h1>
    <p><strong>${escape(page.schedule)}</strong></p>
    ${page.intro ? `<p>${escape(page.intro)}</p>` : ""}
  </header>
  <div class="stream-layout">
    <div>
      <section class="stream-player" aria-label="Livestream video">
        ${player(page.stream)}
      </section>
      ${page.stream.embedUrl && page.stream.link ? `<div class="stream-provider">${action(page.stream.link)}</div>` : ""}
    </div>
    <div class="stream-rail">
      ${page.replay ? `<section class="stream-card" aria-labelledby="stream-replay">
        <h2 id="stream-replay">${escape(page.replay.heading)}</h2>
        <p>${escape(page.replay.text)}</p>
        <div class="stream-actions">${action(page.replay.service, true)}${action(page.replay.sermons)}</div>
      </section>` : ""}
      ${page.next?.links.length ? `<section class="stream-card" aria-labelledby="stream-next">
        <h2 id="stream-next">${escape(page.next.heading)}</h2>
        <p>${escape(page.next.text)}</p>
        <div class="stream-actions">${page.next.links.map((link, index) => action(link, index === 0)).join("")}</div>
      </section>` : ""}
    </div>
  </div>
</main>`;

await writeFile(outputPath, renderPage({ page, css, body }), { flag: "wx" });
