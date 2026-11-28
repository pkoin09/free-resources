import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../styles/tokens.css";
import "../styles/global.css";

// Mounts one page into #root. Each HTML entry has its own small entry module
// (src/entries/*.jsx), so a page only bundles its own components and styles.
export function renderPage(Page) {
  createRoot(document.getElementById("root")).render(
    <StrictMode>
      <Page />
    </StrictMode>,
  );
}
