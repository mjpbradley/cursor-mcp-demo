import { defineStoryblokBlocks } from "@storyblok/react";
import { Hero } from "@/components/storyblok/hero";
import { Home } from "@/components/storyblok/home";
import { Persona } from "@/components/storyblok/persona";
import { PersonaProfile } from "@/components/storyblok/persona-profile";

export const { StoryblokBlock } = defineStoryblokBlocks(() => ({
  components: {
    home: Home,
    hero: Hero,
    persona: Persona,
    persona_profile: PersonaProfile,
  }
}));
