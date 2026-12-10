"use server";

import type { StoryblokBlockProps } from "@storyblok/react";
import { StoryblokBlock } from "@/lib/storyblok/components";

export async function renderStory(story: {
  content?: StoryblokBlockProps["block"];
}) {
  return <StoryblokBlock block={story.content} />;
}
