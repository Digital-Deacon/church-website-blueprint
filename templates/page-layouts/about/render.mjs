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

const statements = (page.beliefs?.statement ?? []).map((statement, index) => ({
  ...statement,
  anchor: `belief-${statement.id ?? index + 1}`,
}));

const body = `<main id="main" class="about-flow">
  <header class="about-intro">
    <h1>${escape(page.heading)}</h1>
    <p>${escape(page.intro)}</p>
    ${page.next?.link ? action(page.next.link) : ""}
  </header>
  ${page.mission?.items.length ? `<section class="about-section" aria-labelledby="about-mission">
    <h2 id="about-mission">${escape(page.mission.heading)}</h2>
    <div class="about-items">${page.mission.items.map(({ heading, text }) => `<section><h3>${escape(heading)}</h3><p>${escape(text)}</p></section>`).join("")}</div>
  </section>` : ""}
  ${page.beliefs ? `<section class="about-beliefs" aria-labelledby="about-beliefs">
    <h2 id="about-beliefs">${escape(page.beliefs.heading)}</h2>
    <p>${escape(page.beliefs.summary)}</p>
    ${page.beliefs.link ? action(page.beliefs.link) : ""}
    ${page.beliefs.topics?.length ? `<div class="about-topics">${page.beliefs.topics.map(({ heading, text, link }) => `<section><h3>${escape(heading)}</h3><p>${escape(text)}</p>${link ? action(link) : ""}</section>`).join("")}</div>` : ""}
  </section>` : ""}
  ${page.story ? `<section class="about-section" aria-labelledby="about-story">
    <h2 id="about-story">${escape(page.story.heading)}</h2>
    <div><p>${escape(page.story.text)}</p>${page.story.link ? action(page.story.link) : ""}</div>
  </section>` : ""}
  ${page.leadership?.items.length ? `<section class="about-section" aria-labelledby="about-people">
    <h2 id="about-people">${escape(page.leadership.heading)}</h2>
    <div class="about-items">${page.leadership.items.map(({ name, role, text, link }) => `<section><h3>${escape(name)}</h3><p><strong>${escape(role)}</strong></p>${text ? `<p>${escape(text)}</p>` : ""}${link ? action(link) : ""}</section>`).join("")}</div>
  </section>` : ""}
  ${statements.length ? `<section class="about-section about-statement" aria-labelledby="about-statement">
    <div class="about-statement-index">
      <h2 id="about-statement">Statement of faith</h2>
      ${statements.length > 4 ? `<nav aria-label="Statement of faith topics">
        <ul>${statements.map(({ heading, anchor }) => `<li>${action({ label: heading, url: `#${anchor}` })}</li>`).join("")}</ul>
      </nav>` : ""}
    </div>
    <div class="about-doctrines">
      ${statements.map(({ anchor, heading, text }) => `<section aria-labelledby="${escape(anchor)}"><h3 id="${escape(anchor)}">${escape(heading)}</h3><p>${escape(text)}</p></section>`).join("")}
    </div>
  </section>` : ""}
  ${page.next ? `<section class="about-section about-next" aria-labelledby="about-next">
    <h2 id="about-next">${escape(page.next.heading)}</h2>
    <div><p>${escape(page.next.text)}</p>${page.next.link ? action(page.next.link, "about-primary") : ""}
      ${page.next.topics?.length ? `<div class="about-topics">${page.next.topics.map(({ heading, text, link }) => `<section><h3>${escape(heading)}</h3><p>${escape(text)}</p>${link ? action(link) : ""}</section>`).join("")}</div>` : ""}
    </div>
  </section>` : ""}
</main>`;

await writeFile(outputPath, renderPage({ page, css, body }), { flag: "wx" });
