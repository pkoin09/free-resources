import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
// Fonts are bundled with the site (no Google Fonts request): DM Sans for
// text, and Fraunces italic (variable, with optical sizing) for accents.
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/600.css";
import "@fontsource/dm-sans/700.css";
import "@fontsource-variable/fraunces/opsz-italic.css";
import "../styles/tokens.css";
import "../styles/global.css";

// Mounts one page into #root. Each HTML entry has its own small entry module
// (src/entries/*.jsx), so a page only bundles its own components and styles.
// Production builds ship pre-rendered HTML (scripts/prerender.js), which is
// hydrated; the dev server starts empty and renders from scratch.
export function renderPage(Page) {
  const root = document.getElementById("root");
  const page = (
    <StrictMode>
      <Page />
    </StrictMode>
  );
  if (root.hasChildNodes()) hydrateRoot(root, page);
  else createRoot(root).render(page);
}
