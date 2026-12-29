import { readFile, writeFile } from "node:fs/promises";
import { escape, linkTarget, renderPage } from "../preview.mjs";

const [inputPath, outputPath] = process.argv.slice(2);
if (!inputPath || !outputPath) {
  console.error("Usage: node render.mjs <page.json> <output.html>");
  process.exit(1);
}

const page = JSON.parse(await readFile(inputPath, "utf8"));
const css = await readFile(new URL("./layout.css", import.meta.url), "utf8");
const action = (link) => `<a href="${linkTarget(link.url)}">${escape(link.label)}</a>`;

const hours = page.office ? `<div class="contact-availability">
  <h3>${escape(page.officeHeading ?? "Office hours")}</h3><p>${escape(page.office)}</p>
</div>` : "";

const body = `<main id="main" class="contact-flow">
  <header class="contact-intro">
    <h1>${escape(page.heading)}</h1>
    <p>${escape(page.intro)}</p>
  </header>
  <div class="contact-essentials">
    <section class="contact-channels" aria-labelledby="contact-channels">
      <h2 id="contact-channels">${escape(page.channelsHeading ?? "Get in touch")}</h2>
      <dl>${page.channels.map(({ label, value, url }) => `<div>
        <dt>${escape(label)}</dt><dd><a href="${linkTarget(url)}">${escape(value)}</a></dd></div>`).join("")}</dl>
      ${page.location ? "" : hours}
      ${page.reply ? `<p class="contact-reply">${escape(page.reply)}</p>` : ""}
    </section>
    ${page.location ? `<section class="contact-location" aria-labelledby="contact-place">
      <h2 id="contact-place">${escape(page.location.heading ?? "Find us")}</h2>
      <address>${page.location.address.map(escape).join("<br>")}</address>
      ${page.location.note ? `<p>${escape(page.location.note)}</p>` : ""}
      ${hours}
      ${page.location.directions ? action(page.location.directions) : ""}
      ${page.location.mailingAddress?.length ? `<h3>Mailing address</h3><address>${page.location.mailingAddress.map(escape).join("<br>")}</address>` : ""}
    </section>` : ""}
  </div>
  ${page.routes?.length ? `<div class="contact-routes">${page.routes.map(({ heading, text, link }, index) => `
    <section aria-labelledby="contact-route-${index}">
      <div>
        <h2 id="contact-route-${index}">${escape(heading)}</h2>
        ${text ? `<p>${escape(text)}</p>` : ""}
      </div>
      ${action(link)}
    </section>`).join("")}
  </div>` : ""}
</main>`;

await writeFile(outputPath, renderPage({ page, css, body }), { flag: "wx" });
