# Authoring XBook

XBook is a Markdown-first documentation site. The original GitBook files are the source of truth, not the generated MDX files.

## Create and edit pages

- Open and edit existing Markdown files in your preferred editor or directly in GitHub.
- Create a page using `npm run docs:new -- section/page-name "Page title"`, or create a Markdown file yourself.
- For a section landing page, use `section/README.md`. Nested directories become navigation folders.
- To explicitly control page order, edit the existing `SUMMARY.md` list. New Markdown pages not listed there are automatically appended to their folder.
- A page title can be set using YAML frontmatter (`title: "Page title"`) or the first level-one heading. Optional `description` frontmatter is supported.
- Use standard Markdown headings, tables, lists, links, fenced code and images.

## Images and downloads

Keep images and downloadable files in `.gitbook/assets/`. Use relative Markdown links from your source page. Existing GitBook assets and their exact filenames are kept; for new files prefer short, lowercase names without spaces. Avoid linking to generated `public/xbook-assets/` directly.

## Preview and validate

```bash
npm ci
npm run docs:prepare
npm run dev
npm test
npm run typecheck
npm run build
```

The dev server is at http://localhost:3000. Run the prepare command again after changing Markdown or adding assets (restart dev if new routes do not appear). For a production export matching GitHub Pages, run `NEXT_PUBLIC_BASE_PATH=/xti4n npm run build`. The export is in `out/`.

The `content/docs/` and `public/xbook-assets/` directories are generated and intentionally ignored. Do not edit them. The build will fail if a listed document or referenced local image is missing.

## Publish

Create a branch or edit via GitHub, validate it, and merge into `main`. The GitHub Actions Pages workflow deploys the resulting static export. Before the first deployment, enable GitHub Actions as the Pages source in the repository settings. The publishing pipeline does not require a runtime server or database.

Existing GitBook-specific metadata and source syntax are retained in the original files; Fumadocs renders converted equivalents, so exact visual styling may differ from GitBook. Only the existing repository content is migrated; review any new articles before publishing.
