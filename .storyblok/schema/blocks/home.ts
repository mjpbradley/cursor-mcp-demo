import { defineBlock, defineField } from "@storyblok/schema";
import { heroBlock } from "./hero";

export const homeBlock = defineBlock({
  name: "home",
  display_name: "Home",
  is_root: true,
  is_nestable: false,
  fields: [defineField("body", { type: "bloks", allow: [heroBlock] })],
});
