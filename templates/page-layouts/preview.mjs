export function escape(value) {
  const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return String(value ?? "").replace(/[&<>"']/g, (char) => entities[char]);
}

export function linkTarget(value) {
  const target = String(value).trim();
  const { protocol } = new URL(target, "https://example.invalid");
  if (!target || !["https:", "http:", "mailto:", "tel:"].includes(protocol)) {
    throw new Error("Use a relative link or an HTTP(S), email, or telephone link.");
  }
  return escape(target);
}

const sharedCss = `
:root {
  --page-canvas: #fafaf9;
  --page-surface: #efefed;
  --page-ink: #191919;
  --page-muted: #4b4b49;
  --page-line: #cccac6;
  --page-action: #191919;
  --page-action-ink: #fff;
  --page-radius: .75rem;
  --page-text-font: system-ui, sans-serif;
  --page-heading-font: Georgia, 'Times New Roman', serif;
  --visit-canvas: var(--page-canvas);
  --visit-surface: var(--page-surface);
  --visit-ink: var(--page-ink);
  --visit-muted: var(--page-muted);
  --visit-line: var(--page-line);
  --visit-action: var(--page-action);
  --visit-action-ink: var(--page-action-ink);
  --visit-radius: var(--page-radius);
  --visit-text-font: var(--page-text-font);
  --visit-heading-font: var(--page-heading-font);
}
* { box-sizing: border-box; }
body { margin: 0; background: var(--page-canvas); color: var(--page-ink); font: 1rem/1.65 var(--page-text-font); }
img { max-width: 100%; }
a:focus-visible { outline: 2px solid currentColor; outline-offset: 4px; }
.blueprint-header, .blueprint-footer {
  width: min(calc(100% - clamp(2rem, 8vw, 7rem)), 72rem);
  margin-inline: auto;
  padding-block: 1rem;
}
.blueprint-header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .4rem 1.5rem; border-bottom: 1px solid var(--page-line); }
.blueprint-footer { border-top: 1px solid var(--page-line); }
.blueprint-header a, .blueprint-footer a { color: inherit; text-underline-offset: .2em; }
.blueprint-name { font-weight: 750; }
.blueprint-nav { display: flex; flex-wrap: wrap; gap: .25rem 1rem; list-style: none; margin: 0; padding: 0; }
.blueprint-nav a { display: inline-block; padding-block: .3rem; text-decoration: none; }
.blueprint-nav a:hover, .blueprint-nav [aria-current] { text-decoration: underline; }
.blueprint-nav [aria-current] { font-weight: 700; }
.blueprint-skip { position: absolute; transform: translateY(-200%); z-index: 1; background: var(--page-action); color: var(--page-action-ink); padding: .6rem 1rem; }
.blueprint-skip:focus { transform: translateY(0); }
@media (max-width: 40rem) {
  .blueprint-nav { column-gap: .65rem; font-size: .875rem; }
}
`;

export function renderPage({ page, css, body }) {
  const navigation = page.navigation ?? [];
  const home = [...navigation, ...(page.footerNavigation ?? [])].find(({ url }) => url === "home.html");
  const name = home
    ? `<a class="blueprint-name" href="${linkTarget(home.url)}">${escape(page.church)}</a>`
    : `<span class="blueprint-name">${escape(page.church)}</span>`;
  const links = navigation.map(({ label, url, current }) =>
    `<li><a href="${linkTarget(url)}"${current ? ' aria-current="page"' : ""}>${escape(label)}</a></li>`
  ).join("");
  const more = page.footerNavigation?.map(({ label, url, current }) =>
    `<li><a href="${linkTarget(url)}"${current ? ' aria-current="page"' : ""}>${escape(label)}</a></li>`
  ).join("");

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <title>${escape(page.title)} | ${escape(page.church)}</title>
  <style>${sharedCss}\n${css}</style>${page.themeStylesheet ? `\n  <link rel="stylesheet" href="${linkTarget(page.themeStylesheet)}">` : ""}
</head>
<body>
  <a class="blueprint-skip" href="#main">Skip to content</a>
  <header class="blueprint-header">${name}${links ? `<nav aria-label="Main navigation"><ul class="blueprint-nav">${links}</ul></nav>` : ""}</header>
  ${body}
  ${more ? `<footer class="blueprint-footer"><nav aria-label="More from the church"><ul class="blueprint-nav">${more}</ul></nav></footer>` : ""}
</body>
</html>
`;
}
