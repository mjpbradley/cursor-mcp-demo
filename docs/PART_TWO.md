# Content model schemas

Getting to grips with new content models and how to implement them into your code is critical, specfically this tutorial is designed to get you starting on how to use Schemas. (https://github.com/storyblok/monoblok/tree/main/packages/schema)

## File Structure;

Lets start with a bit of house keeping; because after all, knowing where everything is, is half the battle.

1) Create a directory `content-model` and add a file `schema.ts` - this is where we are going to build and import schema definitions. 

This snippet is setting out blocks within the literal shape of the Schema. `blocks` object is mandatory. 

```ts
import {
  defineSchema,
  type BlockContent,
  type Schema as InferSchema,
} from "@storyblok/schema";

export const schema = defineSchema({
  blocks: {
    ... // We'll import our block defs here
  },
});

export type Schema = InferSchema<typeof schema>;

type Blocks = Schema["blocks"];

// Resolves typed block names for each block e.g. Block<"hero"> 
export type Block<TName extends Blocks["name"]> = BlockContent<
Extract<Blocks, { name: TName }>,
  Blocks,
>;
```

2) Defining our content blocks;

Knowing that in reality of your production code will be larger than one or two blocks, much like your components lets keep our block definitions in there own subdirectory, `./content-model/blocks/`. 

In this directory we are going to define per component block, so create a new file `hero.ts` 

Here we are going to be defining two things; 
##### 1) The Storyblok configuration
##### 2) The content fields 

```ts
import { defineBlock, defineField } from "@storyblok/schema";

export const heroBlock = defineBlock({
  // Storyblok configuration
  name: "hero", // Technical name 
  display_name: "hero", // The Visible name for SB - set this to keep the Visual Editor neat.
  is_root: false, // marked ture if this a root block / content-type ( e.g. Page)
  is_nestable: true, // Can this sit inside Bloks? 

  // Field Defs
  fields: [
    defineField("hero_text", { type: "text", required: true, max_length: 100 }),
    
    defineField("nested", {
      type: "bloks",
      allow: [nestedBlok],
    }),
  ],
});
```
The field definitions are defined using 

```ts 
  defineField(name, definition)
``` 
(ref: https://www.storyblok.com/docs/libraries/js/schema#definefield )

In our example here, the definition we are setting the type and and options for that specific field. These options can be found here ( https://www.storyblok.com/docs/api/management/components/the-component-schema-field-object#_top )

We are also restricting a bloks field to a specific blok for a nested blocks using `allow`. This is specifc to this function, but allows use to build more complext block definitions stright from the code. 

Finally we can import our block definition in our `schema.ts` file;

```ts
export const schema = defineSchema({
  blocks: {
    heroBlock
  },
});

```


## Update the visual editor;

| Note ensure you have installed and logged into the Storyblok CLI (https://www.storyblok.com/docs/tooling/cli) and the delivery token in the `.env`

The Storyblok space and Visual Editor only update after you push the schema:

```bash
npx storyblok schema push content-model/schema/schema.ts --space "$SB_SPACE_ID" --dry-run
npx storyblok schema push content-model/schema/schema.ts --space "$SB_SPACE_ID"
```

`--dry-run` prints the diff against your space without applying changes. Removing, renaming, or changing the type of an existing field is a breaking change, so the CLI scaffolds a migration file unless you pass 

`--no-migrations`. If a push goes wrong, run `npx storyblok schema rollback` to revert the last push. 
