import {
  defineSchema,
  type BlockContent,
  type Schema as InferSchema,
} from "@storyblok/schema";
import { heroBlock } from "./blocks/hero";
import { homeBlock } from "./blocks/home";
import { personaBlock } from "./blocks/persona";
import { personaProfileBlock } from "./blocks/persona-profile";

export const schema = defineSchema({
  blocks: {
    heroBlock,
    homeBlock,
    personaBlock,
    personaProfileBlock,
  },
});

export type Schema = InferSchema<typeof schema>;

type Blocks = Schema["blocks"];
type FieldPlugins = Schema["fieldPlugins"];

export type Block<TName extends Blocks["name"]> = BlockContent<
  Extract<Blocks, { name: TName }>,
  Blocks,
  FieldPlugins
>;
