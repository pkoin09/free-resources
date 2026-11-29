// Site-wide build additions that need the public URL:
// - link-preview, canonical, and icon tags in every page's <head>, built from
//   that page's own <title> and description;
// - sitemap.xml (submit it in Search Console; a robots.txt in a project
//   subfolder is ignored by crawlers) and a standalone 404.html.

export const SITE_URL = "https://pkoin09.github.io/free-resources/";
const SITE_NAME = "Free Resources";

const pages = ["", "courses/", "jobs/"];

const escapeAttr = (value) =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;");

function headTags({ title, description, path }) {
  const url = SITE_URL + path;
  const root = path ? "../" : "./";
  return [
    `<link rel="canonical" href="${url}" />`,
    `<link rel="icon" href="${root}favicon.svg" type="image/svg+xml" />`,
    `<link rel="apple-touch-icon" href="${root}apple-touch-icon.png" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:title" content="${escapeAttr(title)}" />`,
    `<meta property="og:description" content="${escapeAttr(description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${SITE_URL}og-image.png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Free Resources: useful resources, in one place." />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ].join("\n    ");
}

const notFoundPage = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex" />
    <title>Page not found — ${SITE_NAME}</title>
    <link rel="icon" href="${SITE_URL}favicon.svg" type="image/svg+xml" />
    <style>
      body { margin: 0; min-height: 100vh; display: grid; place-items: center;
        background: #f4f1e9; color: #142b25; font-family: system-ui, sans-serif; padding: 1.5rem; }
      main { max-width: 34rem; }
      small { color: #ed6338; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; }
      h1 { font-size: clamp(2.5rem, 9vw, 4.5rem); line-height: 0.95; letter-spacing: -0.05em; margin: 1rem 0; }
      p { color: #50615b; line-height: 1.6; }
      nav { display: flex; flex-wrap: wrap; gap: 0.75rem; margin-top: 2rem; }
      a { display: inline-flex; align-items: center; min-height: 44px; padding: 0 1.1rem;
        border: 1px solid #142b2528; border-radius: 999px; color: inherit; font-weight: 600; text-decoration: none; }
      a:hover, a:focus-visible { background: #dce96f; }
    </style>
  </head>
  <body>
    <main>
      <small>404 / Not found</small>
      <h1>This page isn’t here.</h1>
      <p>The link may be out of date. Everything on the site is reachable from these pages:</p>
      <nav aria-label="Site pages">
        <a href="${SITE_URL}">Home</a>
        <a href="${SITE_URL}courses/">Courses</a>
        <a href="${SITE_URL}jobs/">Jobs</a>
      </nav>
    </main>
  </body>
</html>
`;

export default function sitePlugin() {
  return {
    name: "free-resources-site",
    transformIndexHtml(html, { path: htmlPath }) {
      const title = html.match(/<title>([^<]*)<\/title>/)?.[1];
      const description = html.match(
        /<meta\s+name="description"\s+content="([^"]*)"/,
      )?.[1];
      if (!title || !description) {
        throw new Error(`${htmlPath} needs a <title> and meta description`);
      }
      const path = htmlPath.replace(/^\//, "").replace(/index\.html$/, "");
      return html.replace(
        "</title>",
        `</title>\n    ${headTags({ title, description, path })}`,
      );
    },
    generateBundle() {
      const today = new Date().toISOString().slice(0, 10);
      const urls = pages
        .map(
          (path) =>
            `  <url><loc>${SITE_URL}${path}</loc><lastmod>${today}</lastmod></url>`,
        )
        .join("\n");
      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      });
      this.emitFile({
        type: "asset",
        fileName: "404.html",
        source: notFoundPage,
      });
    },
  };
}
