# Authoring XBook

XBook is a static Astro + Starlight knowledge base. The active source is **src/content/docs/**. The root GitBook-era files (`README.md`, `SUMMARY.md`, `homelab-config/`, `homelab-projects/`) are retained unchanged as a historical archive. Do not edit the archive for new publication work.

## Create and edit pages

- Create or edit a Markdown file in `src/content/docs/infrastructure/` or `src/content/docs/lab-notes/` in your editor, or use the page's **Edit page** link on GitHub.
- Create a new page with `npm run docs:new -- infrastructure/network-services/my-page "Page title"`.
- Directories become navigation groups automatically. Add an `index.md` inside a directory for an overview page. Use standard Markdown and YAML frontmatter containing `title`; optional `description` and `sidebar.order` control metadata and ordering.
- The homepage uses `src/content/docs/index.mdx`. Add an entirely new top-level area to the sidebar in `astro.config.mjs`.

## Images and attachments

Original assets remain in `.gitbook/assets/`. Place new images or downloads there and reference them as `/xti4n/xbook-assets/my-image.png` in Markdown. Use descriptive filenames without spaces for new files. The build copies assets into `public/xbook-assets/` and checks that the exported bytes match the originals.

Existing articles retain their prior routes as redirects. When moving or renaming a published page, add its old and new paths to `scripts/legacy-routes.json`.

## Preview and publish

```bash
npm ci
npm run dev
npm test
npm run typecheck
npm run build
```

The development URL is printed by Astro; the site is served at the `/xti4n/` base path. The export is in `dist/`. Merge verified changes into `main` to trigger GitHub Actions and update the existing Pages website.

The export verifies local links, compatibility redirects, the Pagefind index, and all original asset bytes. Content is public by default; do not put private assessments, secrets, or confidential evidence in this repository.
