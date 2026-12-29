import { readFile, writeFile } from "node:fs/promises";
import { escape, linkTarget, renderPage } from "../preview.mjs";

const [inputPath, outputPath] = process.argv.slice(2);
if (!inputPath || !outputPath) {
  console.error("Usage: node render.mjs <page.json> <output.html>");
  process.exit(1);
}

const page = JSON.parse(await readFile(inputPath, "utf8"));
const css = await readFile(new URL("./layout.css", import.meta.url), "utf8");
const events = page.events ?? [];
const calendar = page.calendar;
const previewCalendar = Boolean(calendar?.items?.length);
const calendarSection = previewCalendar || Boolean(calendar?.text && (events.length || page.recurring));

function action(link) {
  return link ? `<a class="events-action" href="${linkTarget(link.url)}">${escape(link.label)}</a>` : "";
}

function dateLabel(event) {
  const label = escape(event.day);
  return event.date ? `<time datetime="${escape(event.date)}">${label}</time>` : label;
}

function eventRow(event, index) {
  return `<li class="events-row">
    <div class="events-when">
      <div class="events-day">${dateLabel(event)}</div>
      <div>${escape(event.time)}</div>
    </div>
    <article${event.id ? ` id="${escape(event.id)}"` : ""} aria-labelledby="event-${index}">
      <h3 id="event-${index}">${escape(event.title)}</h3>
      ${event.location ? `<p class="events-location">${escape(event.location)}</p>` : ""}
      <p class="events-description">${escape(event.text)}</p>
      ${action(event.link)}
    </article>
  </li>`;
}

const body = `<main id="main" class="events-page">
  <header class="events-intro">
    <h1>${escape(page.title)}</h1>
    ${page.intro ? `<p>${escape(page.intro)}</p>` : ""}
    ${calendarSection ? action({ label: calendar.jumpLabel ?? "Jump to the calendar", url: "#full-calendar" }) : action(calendar?.link)}
    ${!calendarSection && calendar?.text ? `<p>${escape(calendar.text)}</p>` : ""}
  </header>
  ${events.length ? `<section class="events-agenda" aria-labelledby="upcoming">
    <h2 id="upcoming">Upcoming highlights</h2>
    <ul>${events.map(eventRow).join("")}</ul>
  </section>` : ""}
  ${page.emptyText && !events.length ? `<p>${escape(page.emptyText)}</p>` : ""}
  ${previewCalendar ? `<section class="events-panel events-calendar" aria-labelledby="full-calendar">
    <div><h2 id="full-calendar">${escape(calendar.heading ?? "Full calendar")}</h2>${calendar.text ? `<p>${escape(calendar.text)}</p>` : ""}${action(calendar.link)}</div>
    <ul>${calendar.items.map(item => `<li><div>${dateLabel(item)}<span>${escape(item.time)}</span></div>${action(item.link)}</li>`).join("")}</ul>
  </section>` : calendarSection ? `<section class="events-panel" aria-labelledby="full-calendar">
    <div><h2 id="full-calendar">Full calendar</h2><p>${escape(page.calendar.text)}</p></div>
    ${action(page.calendar.link)}
  </section>` : ""}
  ${page.recurring?.items?.length ? `<section class="events-rhythms" aria-labelledby="recurring">
    <h2 id="recurring">${escape(page.recurring.title)}</h2>
    <ul>${page.recurring.items.map(({ id, heading, when, text, link }) => `<li${id ? ` id="${escape(id)}"` : ""}>
      <h3>${escape(heading)}</h3><p><strong>${escape(when)}</strong></p><p>${escape(text)}</p>${action(link)}
    </li>`).join("")}</ul>
  </section>` : page.recurring ? `<section class="events-panel" aria-labelledby="recurring">
    <div><h2 id="recurring">${escape(page.recurring.title)}</h2><p>${escape(page.recurring.text)}</p></div>
    ${action(page.recurring.link)}
  </section>` : ""}
</main>`;

await writeFile(outputPath, renderPage({ page, css, body }), { flag: "wx" });
