import { execFileSync } from "node:child_process";
import { copyFile, mkdir, mkdtemp, readFile, readdir, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const [outputArg] = process.argv.slice(2);
if (!outputArg) {
  console.error("Usage: node templates/page-layouts/build-examples.mjs <empty-output-directory>");
  process.exit(1);
}

const pages = [
  ["home", "home.html", "Home"],
  ["plan-a-visit", "visit.html", "Plan a Visit"],
  ["about", "about.html", "About"],
  ["contact", "contact.html", "Contact"],
  ["give", "give.html", "Give"],
  ["connect", "connect.html", "Next Steps"],
  ["events", "events.html", "Events"],
  ["watch", "watch.html", "Watch / Listen"],
  ["livestream", "live.html", "Watch Live"],
];

const layouts = path.dirname(fileURLToPath(import.meta.url));
const output = path.resolve(outputArg);
const examples = await Promise.all(pages.map(async ([directory, filename]) => {
  const source = path.join(layouts, directory);
  const page = JSON.parse(await readFile(path.join(source, "example.json"), "utf8"));
  return { source, filename, page };
}));
await mkdir(output, { recursive: true });
if ((await readdir(output)).length > 0) {
  throw new Error(`Choose an empty output directory: ${output}`);
}

const temp = await mkdtemp(path.join(os.tmpdir(), "diakonos-layouts-"));
try {
  await copyFile(
    path.join(layouts, "plan-a-visit", "diakonos-exterior.webp"),
    path.join(output, "diakonos-exterior.webp")
  );
  for (const { source, filename, page } of examples) {
    const links = pages.map(([, url, label]) => ({ url, label, current: url === filename }));
    page.navigation = links.filter(({ url }) => url !== "home.html" && url !== "contact.html" && url !== "live.html");
    page.footerNavigation = links;
    const input = path.join(temp, `${filename}.json`);
    await writeFile(input, JSON.stringify(page));
    execFileSync(process.execPath, [path.join(source, "render.mjs"), input, path.join(output, filename)], { stdio: "inherit" });
  }
} finally {
  await rm(temp, { recursive: true, force: true });
}

console.log(`Built ${pages.length} Diakonos Church examples in ${output}`);
