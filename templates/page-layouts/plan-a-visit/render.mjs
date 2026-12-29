import { readFile, writeFile } from "node:fs/promises";
import { escape, linkTarget, renderPage } from "../preview.mjs";

const [inputPath, outputPath] = process.argv.slice(2);
if (!inputPath || !outputPath) {
  console.error("Usage: node render.mjs <page.json> <output.html>");
  process.exit(1);
}

const page = JSON.parse(await readFile(inputPath, "utf8"));
const css = await readFile(new URL("./layout.css", import.meta.url), "utf8");
const media = page.image?.src
  ? `<figure class="visit-image"><img src="${linkTarget(page.image.src)}" alt="${escape(page.image.alt)}"></figure>`
  : page.image?.note
    ? `<figure class="visit-image"><figcaption class="visit-image-note">${escape(page.image.note)}</figcaption></figure>`
    : "";
function renderDetails(items, level) {
  return items.map(({ heading, text, link }) => `
      <section class="visit-detail">
        <h${level}>${escape(heading)}</h${level}>
        <p>${escape(text)}</p>${link ? `
        <a href="${linkTarget(link.url)}">${escape(link.label)}</a>` : ""}
      </section>`).join("");
}

const groups = (page.groups ?? []).filter(({ items }) => items.length > 0);
const sectionLinks = groups.length >= 3 ? `
      <nav class="visit-section-links" aria-label="On this page">
        <ul>${groups.map(({ heading }, index) => `<li><a href="#visit-group-${index}">${escape(heading)}</a></li>`).join("")}</ul>
      </nav>` : "";
const details = groups.length > 0
  ? groups.map(({ heading, items }, index) => `
    <section class="visit-group" aria-labelledby="visit-group-${index}">
      <h2 id="visit-group-${index}">${escape(heading)}</h2>
      <div class="visit-group-details">${renderDetails(items, 3)}
      </div>
    </section>`).join("")
  : renderDetails(page.details ?? [], 2);

const body = `<main id="main" class="visit-flow">
    <div class="visit-lead">
      <header class="visit-intro">
        <h1>${escape(page.title)}</h1>
        <p>${escape(page.intro)}</p>
      </header>
      <section class="visit-schedule" aria-labelledby="when-and-where">
        <h2 id="when-and-where">When and where</h2>
        <ul>${page.gatherings.map((item) => `<li>${escape(item)}</li>`).join("")}</ul>
        <address>${page.address.map(escape).join("<br>")}</address>${page.directionsUrl ? `
        <a class="visit-action" href="${linkTarget(page.directionsUrl)}">Get directions <span aria-hidden="true">↗</span></a>` : ""}
      </section>${sectionLinks}
      ${media}
    </div>
    ${page.timeline?.items.length ? `<section class="visit-timeline" aria-labelledby="visit-timeline">
      <h2 id="visit-timeline">${escape(page.timeline.heading)}</h2>
      <ol>${page.timeline.items.map(({ label, text }) => `<li><strong>${escape(label)}</strong><span>${escape(text)}</span></li>`).join("")}</ol>
    </section>` : ""}
    ${details}
  </main>`;

await writeFile(outputPath, renderPage({ page, css, body }), { flag: "wx" });
