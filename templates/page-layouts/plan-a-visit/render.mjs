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

const groups = (page.groups ?? [])
  .filter(({ items }) => items.length > 0)
  .map((group, index) => ({ ...group, id: group.id ?? `visit-group-${index}` }));
const sectionLinks = groups.length >= 3 ? `
      <nav class="visit-section-links" aria-label="On this page">
        <ul>${groups.map(({ heading, id }) => `<li><a href="#${escape(id)}">${escape(heading)}</a></li>`).join("")}</ul>
      </nav>` : "";
const timeline = page.timeline?.items.length ? `<section class="visit-timeline" aria-labelledby="visit-timeline">
      <h2 id="visit-timeline">${escape(page.timeline.heading)}</h2>
      <ol>${page.timeline.items.map(({ label, text }) => `<li><strong>${escape(label)}</strong><span>${escape(text)}</span></li>`).join("")}</ol>
    </section>` : "";
const timelineGroup = groups.find(({ id }) => id === page.timeline?.afterGroup);
const details = groups.length > 0
  ? groups.map(({ heading, id, items }) => `
    <section class="visit-group" aria-labelledby="${escape(id)}">
      <h2 id="${escape(id)}">${escape(heading)}</h2>
      <div class="visit-group-details">${renderDetails(items, 3)}
      </div>
    </section>${timelineGroup?.id === id ? timeline : ""}`).join("")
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
        ${page.arrivalNote ? `<p class="visit-arrival-note">${escape(page.arrivalNote)}</p>` : ""}
      </section>${sectionLinks}
      ${media}
    </div>
    ${details}
    ${timelineGroup ? "" : timeline}
  </main>`;

await writeFile(outputPath, renderPage({ page, css, body }), { flag: "wx" });
