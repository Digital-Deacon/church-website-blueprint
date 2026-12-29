import { readFile, writeFile } from "node:fs/promises";
import { escape, linkTarget, renderPage } from "../preview.mjs";

const [inputPath, outputPath] = process.argv.slice(2);
if (!inputPath || !outputPath) {
  console.error("Usage: node render.mjs <page.json> <output.html>");
  process.exit(1);
}

const page = JSON.parse(await readFile(inputPath, "utf8"));
const css = await readFile(new URL("./layout.css", import.meta.url), "utf8");

function actionLink(action, className = "connect-link") {
  return action ? `<a class="${className}" href="${linkTarget(action.url)}">${escape(action.label)}</a>` : "";
}

function choiceList(choices) {
  return `<ul class="connect-grid" role="list">${choices.map(({ heading, text, action }) => `
    <li class="connect-card">
      <h3>${escape(heading)}</h3>
      ${text ? `<p>${escape(text)}</p>` : ""}
      ${actionLink(action, "connect-card-link")}
    </li>`).join("")}
  </ul>`;
}

const choices = [page.first, ...(page.steps ?? [])].filter(Boolean);
const groups = page.groups?.filter(({ steps }) => steps.length) ?? [];
const steps = groups.length
  ? groups.map(({ heading, steps }, index) => `
  <section class="connect-paths" aria-labelledby="connect-paths-${index}">
    <h2 id="connect-paths-${index}">${escape(heading)}</h2>
    ${choiceList(steps)}
  </section>`).join("")
  : choices.length ? `
  <section class="connect-paths" aria-labelledby="connect-paths">
    <h2 id="connect-paths">Ways to take a next step</h2>
    ${choiceList(choices)}
  </section>` : "";

const help = page.help ? `
  <section class="connect-help" aria-labelledby="connect-help">
    <div>
      <h2 id="connect-help">${escape(page.help.heading)}</h2>
      <p>${escape(page.help.text)}</p>
    </div>
    ${actionLink(page.help.action)}
  </section>` : "";

const body = `<main id="main" class="connect-flow">
  <header class="connect-intro">
    <h1>${escape(page.title)}</h1>
    ${page.intro ? `<p>${escape(page.intro)}</p>` : ""}
    ${groups.length > 1 ? `<nav class="connect-jumps" aria-label="Find your next step">
      <ul>${groups.map(({ heading }, index) => `<li>${actionLink({ label: heading, url: `#connect-paths-${index}` })}</li>`).join("")}
      ${page.help ? `<li>${actionLink({ label: page.help.heading, url: "#connect-help" })}</li>` : ""}</ul>
    </nav>` : ""}
  </header>${steps}${help}
</main>`;

await writeFile(outputPath, renderPage({ page, css, body }), { flag: "wx" });
