# Free Learning Resources

A styled, accessible, and easy-to-share directory of free learning from official university sources. It is designed for free hosting on GitHub Pages and distinguishes genuinely free materials from courses where learning is free but certificates or graded features may cost extra.

It also has a Jobs page with job search paths and local support organizations.

**Live site:** <https://pkoin09.github.io/free-resources/>

## Run locally

You need Node.js 22 or later (matches the deploy workflow) and pnpm.

```bash
pnpm install
pnpm dev
```

Create a production build with `pnpm build`. The generated site is written to `dist/`.

## Maintain the content

All listings live in `src/data/`:

- `courses.json` holds `reviewedOn` and `entries` (university collections and individual courses). The subject dropdown is generated from the `subjects` arrays.
- `jobs.json` holds `reviewedOn`, the six job search `categories` with their `sources`, and the `localSupport` organizations.

Each course listing should:

- link directly to an official university source;
- describe free access precisely (`Completely free`, `Free learning`, `Free to audit`, or a clearly labeled mixed catalog);
- state separately whether a certificate is available or costs extra;
- set `platform` when delivery is through a third party such as `edX` or `Coursera` (direct MIT OCW, Open Yale, OpenLearn, and Harvard Online links are recognized automatically);
- use `kind: "portal"` for university-wide catalogs and `kind: "course"` for individual courses.

Keep the institution and platform separate. For example, a HarvardX course hosted on edX should use `institution: "Harvard University"` and `platform: "edX"`, and should appear only once in the catalog.

When a job source note depends on a date (a paused program, an intake that reopens), add `"recheckBy": "YYYY-MM-DD"` to that source.

After re-checking a file's links and terms, update its `reviewedOn`. The pages show that date to visitors.

### Automatic checks

- `pnpm test` validates both files: required fields, `https://` links, no duplicates.
- Every Monday, the **Content checks** workflow opens (or comments on) a GitHub issue when links are dead, a file's `reviewedOn` is older than 180 days, or a `recheckBy` date has passed. Run `pnpm check:content` to see the date report locally.

## Deploy to GitHub Pages

1. Create a GitHub repository and push this project to its default branch.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **GitHub Actions** as the source.
4. The included workflow will build and deploy the site after each push to `main`. It can also be run manually from the Actions tab.

Vite uses a relative production base, so the site works for both user/organization pages and repository pages without hard-coding the repository name.

## Accessibility

The site uses semantic landmarks, keyboard-visible focus styles, skip links, labeled controls, live result counts, and reduced-motion support. Please preserve these behaviors when changing the design.

## License

Directory code and original copy may be reused under the MIT License. University names and course materials belong to their respective institutions.

## Project map

```text
index.html, courses/index.html, jobs/index.html   One HTML entry per page
src/
  entries/                    One tiny script per page (mounts that page)
  app/renderPage.jsx          Shared React mount; loads tokens and global styles
  components/                 Site header, footer, wordmark, page layout, links
  pages/                      Home, Courses, and Jobs page assembly and state
  features/courses/           Catalog filtering and course UI components
  features/jobs/              Search-URL builder and jobs UI components
  data/                       courses.json, jobs.json, and their shape/freshness checks
  lib/                        Small shared helpers (date formatting)
  styles/
    tokens.css                Colors, spacing, and typography tokens
    global.css                Base, accessibility, header/footer, shared sections
    pages/                    home.css, courses.css, jobs.css (page-only rules)
  lib/useSearchParamsState.js Filters/search kept in the URL (shareable views)
  test/setup.js               Test matchers
public/                       Favicon, Apple touch icon, link-preview image
scripts/
  vite-site-plugin.js         Site URL, link-preview tags, sitemap, 404 page
  prerender.js                Writes server-rendered HTML into each built page
  check-content.js            Weekly review-date check
```

## Project ownership

- `src/entries/` holds one file per HTML page; it only calls `renderPage` with that page.
- `src/pages/` assembles each page, its copy, and its state.
- `src/components/` contains UI shared across pages, including the header, footer, and page layout.
- `src/data/` holds the site's content as JSON, plus the checks that keep it valid and fresh.
- `src/features/<name>/` owns a page domain's components and logic. Keep logic in plain functions (e.g. `filterCourses`, `buildJobSearches`) so it can be tested without the UI.
- `src/styles/global.css` holds rules used by more than one page; anything used by one page goes in `styles/pages/<page>.css`, imported by that page.
- Colors and repeated values go in `tokens.css` as custom properties.

Add folders only when real code has a clear owner there.

## Code style and checks

```bash
pnpm format   # Prettier
pnpm lint     # ESLint (React hooks rules)
pnpm test     # Vitest unit and page interaction tests
pnpm check    # all of the above plus a production build
```

The deploy workflow runs lint and tests before building. Tests include axe accessibility checks on every page; color contrast needs a real browser, so re-check it when changing colors (small text needs 4.5:1, so use `--orange-text` rather than `--orange` for small orange labels).

`pnpm build` pre-renders every page to static HTML (content is visible before JavaScript loads), and React hydrates it in the browser. `pnpm dev` renders client-side only.

If the site moves to a new URL, change `SITE_URL` in `scripts/vite-site-plugin.js`.
