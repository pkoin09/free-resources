import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ command }) => ({
  plugins: [react()],
  // Relative asset URLs so the build works under a GitHub Pages subpath.
  base: command === "build" ? "./" : "/",
  build: {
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
