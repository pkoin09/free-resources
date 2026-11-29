// After `vite build`, fill each page's empty #root with its server-rendered
// HTML, so content is visible before (and without) JavaScript.
import { readFileSync, rmSync, writeFileSync } from "node:fs";

const ssrDir = new URL("../.ssr/", import.meta.url);
const dist = new URL("../dist/", import.meta.url);
const { render } = await import(new URL("prerender.js", ssrDir));

const pages = {
  home: "index.html",
  courses: "courses/index.html",
  jobs: "jobs/index.html",
};
for (const [key, file] of Object.entries(pages)) {
  const path = new URL(file, dist);
  const html = readFileSync(path, "utf8");
  const empty = '<div id="root"></div>';
  if (!html.includes(empty)) throw new Error(`${file}: no empty #root to fill`);
  writeFileSync(
    path,
    html.replace(empty, `<div id="root">${render(key)}</div>`),
  );
  console.log(`prerendered ${file}`);
}
rmSync(ssrDir, { recursive: true, force: true });
