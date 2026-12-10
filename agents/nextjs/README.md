# Next.js

Read this when implementing or changing Next.js code. Then open only the bundled guide for the task. Do not paste those guides into the repo, and do not prefer the public site or older Next.js knowledge over the installed docs.

## Conventions

- **Next.js:** `16.5.x` (App Router, TypeScript, Turbopack).
- **React Compiler:** Disabled. `reactCompiler` is not enabled.
- **Caching:** `cacheComponents` is enabled in `next.config.ts`.
- **Styling:** Tailwind CSS v4. Entry is `@import "tailwindcss";` in `app/globals.css`. Visual rules live in [DESIGN.md](../../DESIGN.md).
- **Linting:** ESLint with `eslint-config-next`.
- **Docs:** Prefer `node_modules/next/dist/docs/` (this file's repo). Heed deprecation notices.

## Open next

| Task | Bundled doc |
| --- | --- |
| Routes, layouts, pages | `node_modules/next/dist/docs/app/getting-started/layouts-and-pages.md` |
| Server and Client Components | `node_modules/next/dist/docs/app/getting-started/server-and-client-components.md` |
| Data fetching | `node_modules/next/dist/docs/app/getting-started/fetching-data.md` |
| Caching and `cacheComponents` | `node_modules/next/dist/docs/app/getting-started/caching.md` |
| Revalidation | `node_modules/next/dist/docs/app/getting-started/revalidating.md` |
| Tailwind and CSS | `node_modules/next/dist/docs/app/getting-started/css.md` |
| Fonts (`next/font`) | `node_modules/next/dist/docs/app/getting-started/fonts.md` |

Open [docs-map.md](docs-map.md) only when the file you need is not in this table. The index of every bundled guide is `node_modules/next/dist/docs/`.
