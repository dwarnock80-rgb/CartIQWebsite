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
