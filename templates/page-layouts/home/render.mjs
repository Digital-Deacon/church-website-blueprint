import { readFile, writeFile } from "node:fs/promises";
import { escape, linkTarget, renderPage } from "../preview.mjs";

const [inputPath, outputPath] = process.argv.slice(2);
if (!inputPath || !outputPath) {
  console.error("Usage: node render.mjs <page.json> <output.html>");
  process.exit(1);
}

const page = JSON.parse(await readFile(inputPath, "utf8"));
const css = await readFile(new URL("./layout.css", import.meta.url), "utf8");
const action = (link, className = "") =>
  `<a class="${className}" href="${linkTarget(link.url)}">${escape(link.label)}</a>`;

const body = `<main id="main" class="home-flow">
  <div class="home-opening">
    <header class="home-intro">
      <h1>${escape(page.heading)}</h1>
      <p>${escape(page.intro)}</p>
    </header>
    <section class="home-schedule" aria-labelledby="home-schedule">
      <div>
        <h2 id="home-schedule">${escape(page.gatheringHeading ?? "Sunday worship")}</h2>
        <ul>${page.gatherings.map((time) => `<li>${escape(time)}</li>`).join("")}</ul>
      </div>
      <address>${page.address.map(escape).join("<br>")}${page.directions ? `<br>${action(page.directions)}` : ""}</address>
      ${page.visit || page.watch ? `<div class="home-actions">
        ${page.visit ? action(page.visit, "home-primary") : ""}
        ${page.watch ? action(page.watch) : ""}
      </div>` : ""}
    </section>
    ${page.image?.src ? `<figure class="home-image"><img src="${linkTarget(page.image.src)}" alt="${escape(page.image.alt)}"></figure>` : ""}
  </div>
  ${page.identity ? `<section class="home-section home-identity" aria-labelledby="home-identity">
    <h2 id="home-identity">${escape(page.identity.heading)}</h2>
    <div><p>${escape(page.identity.text)}</p>${page.identity.link ? action(page.identity.link) : ""}</div>
  </section>` : ""}
  ${page.feature ? `<section class="home-section home-feature" aria-labelledby="home-feature">
    <h2 id="home-feature">${escape(page.feature.heading)}</h2>
    <div><p>${escape(page.feature.text)}</p>${action(page.feature.link)}</div>
  </section>` : ""}
  ${page.paths?.length ? `<section class="home-section" aria-labelledby="home-links">
    <h2 id="home-links">Explore the church</h2>
    <div class="home-paths">${page.paths.map(({ heading, text, link }) => `<section>
      <h3>${escape(heading)}</h3><p>${escape(text)}</p>${action(link)}
    </section>`).join("")}</div>
  </section>` : ""}
</main>`;

await writeFile(outputPath, renderPage({ page, css, body }), { flag: "wx" });
