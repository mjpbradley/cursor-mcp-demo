import { defineBlock, defineField } from "@storyblok/schema";
import { personaProfileBlock } from "./persona-profile";

export const heroBlock = defineBlock({
  name: "hero",
  display_name: "Hero",
  is_root: false,
  is_nestable: true,
  fields: [
    defineField("hero_text", { type: "text", required: true, max_length: 100 }),
    defineField("description", { type: "text", required: true }),
    defineField("image", {
      type: "asset",
      required: true,
      filetypes: ["images"],
    }),
    defineField("persona_profiles", {
      type: "bloks",
      allow: [personaProfileBlock],
    }),
  ],
});
