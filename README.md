# Print X Next.js Template

This is a Next.js App Router wrapper around the completed Print X static clone.

The cloned Webflow output is preserved in `site/`. The catch-all route handler in `app/[[...slug]]/route.ts` serves the HTML pages and assets through Next.js while keeping the original page structure intact.

## Run Locally

```sh
npm install
npm run dev
```

Open:

```text
http://127.0.0.1:4173/
```

## Build

```sh
npm run build
npm run start
```

## Structure

- `site/` contains the cloned Print X HTML/CSS/JS and local assets.
- `app/[[...slug]]/route.ts` maps every route to the matching file in `site/`.
- `next.config.mjs` keeps Webflow-style trailing slash routes working.

Ecommerce and forms are visual/static only. No backend checkout, payment, inventory, or CMS is included.
