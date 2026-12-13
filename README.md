# CartIQ website

Marketing site and free grocery calculators for [CartIQ](https://cartiq.tech/).

The frontend is a React/Vite static application. Production uses Hostinger Headless PocketBase on the same origin; database files, records, credentials and backups are intentionally not stored in this repository.

## Local development

Requires Node.js 22.

```bash
npm ci
npm run dev
```

The development server runs on `http://localhost:3000`.

## Checks and production build

```bash
npm test
npm run lint
npm run build
```

The static production output is written to `dist/apps/web`.

## Deployment

Deploy the contents of `dist/apps/web` as a static site. On Hostinger, the managed PocketBase backend owns `/api` and `/_`; frontend routes must not use those paths.

The default production URL is [https://cartiq.tech/](https://cartiq.tech/).

## Blog CMS (Git-based)

Article records live in `apps/web/content/articles.json`. Edit them through GitHub or locally. The repository's existing write permissions are the authorisation boundary; there is no public admin login, new database, or client-side editing API. Do not commit private draft material to this public repository.

Each record has a unique slug, category, priority, title, SEO title/description, excerpt, author, Markdown body, reviewed date, related slugs and status (`draft` or `published`). Drafts are omitted from generated public pages; public articles cannot link to draft or missing articles. Supported Markdown includes paragraphs, H2/H3, bold, links, lists and pipe tables. Raw HTML is escaped. Add or edit content, run `npm test`, then `npm run build`. Vite dev serves blog pages directly; production output contains real HTML at `/blog/` and `/blog/<slug>/`, plus a generated sitemap and llms.txt. Article pages use standard navigation links so no JavaScript is required to read them.

Deploy **all** of `dist/apps/web`, including the generated blog directory and sitemap. Verify live article URLs, canonical trailing slashes, and the existing waiting-list form after deployment. Remove any obsolete generated article directories on the static host when unpublishing, without deleting PocketBase data or its managed routes. No backend or subscriber migration is necessary.
