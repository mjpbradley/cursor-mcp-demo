<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Read next

Next.js 16.5 App Router, TypeScript, Turbopack, Tailwind CSS v4. React Compiler is off. `cacheComponents` is enabled.

Open the matching file and stop there. Read a deeper file only when that page names it.

- **Next.js implementation:** [agents/nextjs/README.md](agents/nextjs/README.md), then the bundled docs it names. Do not rely on older Next.js knowledge.
- **UI:** [DESIGN.md](DESIGN.md).
- **Storyblok implementation:** [agents/storyblok/README.md](agents/storyblok/README.md). For the live space, call the Storyblok MCP and follow the docs that server returns.
