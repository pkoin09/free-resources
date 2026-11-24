# Free Learning Resources

A styled, accessible, and easy-to-share directory of free learning from official university sources. It is designed for free hosting on GitHub Pages and distinguishes genuinely free materials from courses where learning is free but certificates or graded features may cost extra.

## Run locally

You need Node.js 20 or later.

```bash
pnpm install
pnpm dev
```

Create a production build with `pnpm build`. The generated site is written to `dist/`.

## Maintain the catalog

All listings live in `src/data/courses.json`. Add or edit an object there; the subject dropdown is generated automatically from the `subjects` arrays.

Each listing should:

- link directly to an official university source;
- describe free access precisely (`Completely free`, `Free learning`, `Free to audit`, or a clearly labeled mixed catalog);
- state separately whether a certificate is available or costs extra;
- set `platform` when delivery is through a third party such as `edX` or `Coursera` (direct MIT OCW, Open Yale, OpenLearn, and Harvard Online links are recognized automatically);
- use `kind: "portal"` for university-wide catalogs and `kind: "course"` for individual courses.

Keep the institution and platform separate. For example, a HarvardX course hosted on edX should use `institution: "Harvard University"` and `platform: "edX"`, and should appear only once in the catalog.

Check links and access terms periodically because course platforms change their pricing and enrollment rules.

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
src/
  app/App.jsx                 Page selection and page metadata
  components/                 Shared header, footer, and page layout
  data/courses.json           University and course catalog
  features/courses/           Catalog logic and course card components
  features/jobs/              Job search behavior
  pages/                      Home, Courses, and Jobs page assembly
  styles/                     Tokens, shared rules, and page styles
    tokens.css               Colors and typography tokens
    global.css               Shared rules and existing Home/Courses styles
    pages/jobs.css           Jobs page styles
```

## Project ownership

- `src/pages/` assembles each page and its sections.
- `src/components/` contains UI shared across pages, including the site header, footer, and page layout.
- `src/features/<name>/` owns a page domain's components, data, and behavior.
- `src/styles/` owns shared design foundations and page-specific styles.
- `src/data/` contains site-wide data shared by multiple domains; domain-specific data belongs in its feature folder.
- `src/app/` selects the page from the current URL and applies page metadata.

Add folders only when real code has a clear owner there. Keep page copy, data, ordering, and interactions stable during the structural migration.
