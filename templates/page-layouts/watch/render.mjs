import { readFile, writeFile } from "node:fs/promises";
import { escape, linkTarget, renderPage } from "../preview.mjs";

const [inputPath, outputPath] = process.argv.slice(2);
if (!inputPath || !outputPath) {
  console.error("Usage: node render.mjs <page.json> <output.html>");
  process.exit(1);
}

const page = JSON.parse(await readFile(inputPath, "utf8"));
const css = await readFile(new URL("./layout.css", import.meta.url), "utf8");

function action(link) {
  return link ? `<a class="watch-action" href="${linkTarget(link.url)}">${escape(link.label)}</a>` : "";
}

function liveBlock(live) {
  return live ? `<section class="watch-live" aria-labelledby="live-heading">
    <div>
      <h2 id="live-heading">${escape(live.heading)}</h2>
      <p class="watch-time">${escape(live.time)}</p>
      <p>${escape(live.text)}</p>
    </div>
    ${action(live.link)}
  </section>` : "";
}

function featuredBlock(featured) {
  if (!featured) return "";
  const meta = [featured.format, featured.date, featured.duration].filter(Boolean).map(escape).join(" · ");
  return `<section class="watch-featured" aria-labelledby="featured-heading">
    <h2 id="featured-heading">Latest recording</h2>
    <div class="watch-featured-content">
      <div>
        ${meta ? `<p class="watch-meta">${meta}</p>` : ""}
        <h3>${escape(featured.title)}</h3>
        ${featured.speaker || featured.scripture ? `<p class="watch-meta">${[featured.speaker, featured.scripture].filter(Boolean).map(escape).join(" · ")}</p>` : ""}
        <p>${escape(featured.text)}</p>
      </div>
      ${action(featured.link)}
    </div>
  </section>`;
}

const library = (page.library ?? []).map(({ title, text, link }) => `
    <li class="watch-library-row">
      <div><h3>${escape(title)}</h3><p>${escape(text)}</p></div>
      ${action(link)}
    </li>`).join("");

const body = `<main id="main" class="watch-page">
  <header class="watch-intro">
    <h1>${escape(page.title)}</h1>
    <p>${escape(page.intro)}</p>
  </header>
  ${liveBlock(page.live)}
  ${featuredBlock(page.featured)}
  ${library ? `<section class="watch-library" aria-labelledby="media-library">
    <h2 id="media-library">More to watch and listen to</h2>
    <ul>${library}</ul>
  </section>` : ""}
  ${page.next ? `<section class="watch-next" aria-labelledby="watch-next">
    <div><h2 id="watch-next">${escape(page.next.heading)}</h2><p>${escape(page.next.text)}</p></div>
    ${action(page.next.link)}
  </section>` : ""}
  ${page.prayer ? `<section class="watch-next" aria-labelledby="watch-prayer">
    <div><h2 id="watch-prayer">${escape(page.prayer.heading)}</h2><p>${escape(page.prayer.text)}</p></div>
    ${action(page.prayer.link)}
  </section>` : ""}
</main>`;

await writeFile(outputPath, renderPage({ page, css, body }), { flag: "wx" });
