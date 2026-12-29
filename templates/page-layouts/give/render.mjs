import { readFile, writeFile } from "node:fs/promises";
import { escape, linkTarget, renderPage } from "../preview.mjs";

const [inputPath, outputPath] = process.argv.slice(2);
if (!inputPath || !outputPath) {
  console.error("Usage: node render.mjs <page.json> <output.html>");
  process.exit(1);
}

const page = JSON.parse(await readFile(inputPath, "utf8"));
const css = await readFile(new URL("./layout.css", import.meta.url), "utf8");

function actionLink(action, className = "give-link") {
  return action ? `<a class="${className}" href="${linkTarget(action.url)}">${escape(action.label)}</a>` : "";
}

const methods = page.methods?.length ? `
  <section class="give-band" aria-labelledby="give-methods">
    <h2 id="give-methods">${page.primary ? "Other ways to give" : "Ways to give"}</h2>
    <dl class="give-methods">
      ${page.methods.map(({ heading, text, address }) => `<div>
        <dt>${escape(heading)}</dt><dd>${escape(text)}${address?.length ? `<address>${address.map(escape).join("<br>")}</address>` : ""}</dd>
      </div>`).join("")}
    </dl>
  </section>` : "";

const purpose = page.purpose ? `
  <section class="give-band" aria-labelledby="give-purpose">
    <h2 id="give-purpose">${escape(page.purpose.heading)}</h2>
    <p>${escape(page.purpose.text)}</p>
  </section>` : "";

const help = page.help ? `
  <section class="give-help" aria-labelledby="give-help">
    <div>
      <h2 id="give-help">${escape(page.help.heading)}</h2>
      <p>${escape(page.help.text)}</p>
    </div>
    ${actionLink(page.help.action)}
  </section>` : "";

const body = `<main id="main" class="give-flow">
  <div class="give-lead">
    <header>
      <h1>${escape(page.title)}</h1>
      ${page.intro ? `<p>${escape(page.intro)}</p>` : ""}
    </header>
    ${page.primary ? `<section class="give-provider" aria-labelledby="give-primary">
      <h2 id="give-primary">${escape(page.primary.heading)}</h2>
      <p>${escape(page.primary.text)}</p>
      ${actionLink(page.primary.action, "give-action")}
      ${actionLink(page.primary.account)}
    </section>
  ` : ""}</div>${methods}${purpose}
  ${page.fund ? `<section class="give-band give-fund" aria-labelledby="give-fund">
    <h2 id="give-fund">${escape(page.fund.heading)}</h2><div><p>${escape(page.fund.text)}</p>${actionLink(page.fund.action)}</div>
  </section>` : ""}
  ${help}
</main>`;

await writeFile(outputPath, renderPage({ page, css, body }), { flag: "wx" });
