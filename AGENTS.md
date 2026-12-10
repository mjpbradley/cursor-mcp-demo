<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project Defaults & Conventions

- **Next.js:** `16.5.x` (App Router, TypeScript, Turbopack).
- **React Compiler:** Disabled by default (`reactCompiler` is not enabled).
- **Styling:** Tailwind CSS v4 (`@import "tailwindcss";` in `app/globals.css`).
- **Linting:** ESLint with `eslint-config-next`.
- **Design System:** Follow [`DESIGN.md`](./DESIGN.md) for color tokens, typography, spacing/margin rules, and rich text styling.

## Next.js Documentation References

Always prefer the bundled version-matched docs in `node_modules/next/dist/docs/` before consulting external docs:

- **Local docs index:** `node_modules/next/dist/docs/`
- **App Router:** https://nextjs.org/docs/app
- **Routing & Layouts:** https://nextjs.org/docs/app/getting-started/layouts-and-pages
- **Server & Client Components:** https://nextjs.org/docs/app/getting-started/server-and-client-components
- **Data Fetching & Caching (`cacheComponents`):** https://nextjs.org/docs/app/getting-started/fetching-data
- **Styling with Tailwind CSS:** https://nextjs.org/docs/app/getting-started/css
- **Fonts (`next/font`):** https://nextjs.org/docs/app/getting-started/fonts
- **ESLint Configuration:** https://nextjs.org/docs/app/api-reference/config/eslint
- **TypeScript Configuration:** https://nextjs.org/docs/app/api-reference/config/typescript

