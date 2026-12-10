import { defineBlock, defineField } from "@storyblok/schema";

export const personaBlock = defineBlock({
  name: "persona",
  display_name: "Persona",
  is_root: true,
  is_nestable: false,
  fields: [
    defineField("title", { type: "text", required: true }),
    defineField("image", {
      type: "asset",
      required: true,
      filetypes: ["images"],
    }),
    defineField("body", { type: "richtext", required: true }),
  ],
});
