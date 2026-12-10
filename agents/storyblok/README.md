# Storyblok

Read this when implementing Storyblok in the Next.js app. Then open only the Storyblok guide named for the task. Leave those guides in their own docs.

## Schema

Every block the app renders has a schema defined in code with `@storyblok/schema`, in the same change as its React component. That schema is the content model. A change to a block’s fields, nesting, or content type is a change to that schema.

Follow [@storyblok/schema](https://www.storyblok.com/docs/libraries/js/schema) and [schema push](https://www.storyblok.com/docs/tooling/cli/schema/push). The technical name on the schema is the name registered for the React component.

## Visual Editor

In development, the Visual Editor is always set up. Follow [Manage the Visual Editor](https://www.storyblok.com/docs/concepts/visual-editor) and the installed React SDK reference at `node_modules/@storyblok/react/dist/docs/reference.md` (`@storyblok/react` 8.x). Public copy: [@storyblok/react](https://www.storyblok.com/docs/libraries/js/react-sdk).

For this App Router app, live editing uses `StoryblokPreview` from `@storyblok/react/rsc`, fed by draft content. Serve the preview over HTTPS, as the Visual Editor guide requires.

## Editable blocks

Every block is editable in the Visual Editor. Skip this only when the task explicitly says that block must not be editable.

A component rendered with `StoryblokBlock` spreads the `editable` prop on its root element. A component rendered outside `StoryblokBlock` uses `storyblokEditable()` from `@storyblok/react` on its root element. Both are specified in the React SDK reference above.

## Live space

Call the Storyblok MCP and follow the docs that server returns. Keep space names, space ids, regions, and story or block ids out of this folder.

## Open next

- **Next.js data, routes, and caching:** [../nextjs/README.md](../nextjs/README.md).
- **Visual design:** [DESIGN.md](../../DESIGN.md).
