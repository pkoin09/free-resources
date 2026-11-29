import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import sitePlugin from "./scripts/vite-site-plugin.js";

export default defineConfig(({ command, isSsrBuild }) => ({
  plugins: isSsrBuild ? [react()] : [react(), sitePlugin()],
  // Relative asset URLs so the build works under a GitHub Pages subpath.
  base: command === "build" ? "./" : "/",
  build: isSsrBuild
    ? // Build-time renderer for scripts/prerender.js (not deployed).
      { outDir: ".ssr", emptyOutDir: true }
    : {
        rollupOptions: {
          // One HTML entry per page; each loads its own script from src/entries/.
          input: {
            home: "index.html",
            courses: "courses/index.html",
            jobs: "jobs/index.html",
          },
        },
      },
  test: {
    setupFiles: ["src/test/setup.js"],
  },
}));
