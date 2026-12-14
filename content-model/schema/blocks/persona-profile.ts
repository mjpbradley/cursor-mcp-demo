import { defineBlock, defineField } from "@storyblok/schema";

export const personaProfileBlock = defineBlock({
  name: "persona_profile",
  display_name: "Persona Profile",
  is_root: false,
  is_nestable: true,
  fields: [
    defineField("header", { type: "text", required: true }),
    defineField("description", { type: "text", required: true }),
    defineField("image", {
      type: "asset",
      required: true,
      filetypes: ["images"],
    }),
    defineField("cta", {
      type: "multilink",
      required: true,
      restrict_content_types: true,
      component_whitelist: ["persona"],
      link_scope: "personas/",
      email_link_type: false,
      asset_link_type: false,
      show_anchor: false,
    }),
  ],
});
