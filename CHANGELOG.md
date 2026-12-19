# Changelog

Notable changes to this project. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/).

## [1.0.1] - 2026-12-18

### Changed

- Moved the GitHub Actions workflows to versions that run on Node 24.
- Linked the live site and mentioned the Jobs page in the README.

### Security

- Updated Vite to 8.4.4, fixing a critical dev-server vulnerability (GHSA-p4f5-76q4-ffq7). The published site was not affected.
- Updated minimatch to 11.0.19 (GHSA-3924-r96c-gp9w). It is only used by development tools.

## [1.0.0] - 2026-11-28

First versioned release, covering everything published up to this date.

### Added

- Courses directory of free learning from official university sources, with search and filters.
- Jobs page with job search paths, search links, and local support organizations.
- Shareable URLs for course filters and job searches.
- Pre-rendered pages, link previews, icons, a sitemap, and a 404 page.
- Weekly checks for broken links and content due for review.

### Fixed

- Tablet and phone layouts.
- Color contrast and page headings, to meet WCAG AA.
- Three course links that had moved.

[1.0.1]: https://github.com/pkoin09/free-resources/compare/94c451f...v1.0.1
[1.0.0]: https://github.com/pkoin09/free-resources/tree/94c451f
