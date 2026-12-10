# Storyblok

Read this when implementing Storyblok in the Next.js app. Then open only the Storyblok guide named for the task. Leave those guides in their own docs.

## Schema

Every block the app renders has a schema defined in code with `@storyblok/schema`, in the same change as its React component. That schema is the content model. A change to a block’s fields, nesting, or content type is a change to that schema.

Follow [@storyblok/schema](https://www.storyblok.com/docs/libraries/js/schema) and [schema push](https://www.storyblok.com/docs/tooling/cli/schema/push). The technical name on the schema is the name registered for the React component.

## Visual Editor

In development, the Visual Editor is always set up. Follow [Manage the Visual Editor](https://www.storyblok.com/docs/concepts/visual-editor) and the installed React SDK reference at `node_modules/@storyblok/react/dist/docs/reference.md` (`@storyblok/react` 8.x). Public copy: [@storyblok/react](https://www.storyblok.com/docs/libraries/js/react-sdk).

For this App Router app, live editing uses `StoryblokPreview` from `@storyblok/react/rsc`, fed by draft content.

## Local preview

Local development is its own preview environment at `https://localhost:3000/`. `npm run dev` starts it with `next dev --experimental-https`. Open that URL once and accept the certificate before opening a story in the Visual Editor.

The Preview Bridge for this environment is the one `StoryblokPreview` loads from `@storyblok/preview-bridge` while the page is inside the Visual Editor. Configure that bridge through the `bridgeOptions` prop. Do not add the bridge script by hand. The Next.js steps are [Visual Preview in Next.js](https://www.storyblok.com/docs/quickstarts/nextjs/visual-preview).

`next.config.ts` allows the Visual Editor origin `app.storyblok.com` to reach this dev server.

Keep this localhost URL as a preview environment on the space, alongside the default preview URL. When a task needs the live setting, call the Storyblok MCP and follow the docs that server returns.

## Editable blocks

Every block is editable in the Visual Editor. Skip this only when the task explicitly says that block must not be editable.

A component rendered with `StoryblokBlock` spreads the `editable` prop on its root element. A component rendered outside `StoryblokBlock` uses `storyblokEditable()` from `@storyblok/react` on its root element. Both are specified in the React SDK reference above.

## Live space

Call the Storyblok MCP and follow the docs that server returns. Keep space names, space ids, regions, and story or block ids out of this folder.

## Open next

- **Next.js data, routes, and caching:** [../nextjs/README.md](../nextjs/README.md).
- **Visual design:** [DESIGN.md](../../DESIGN.md).
