import { createApiClient } from "@storyblok/api-client";
import { notFound } from "next/navigation";
import type { Schema } from "@/content-model/schema/schema";

function storyblokApi() {
  const accessToken = process.env.SB_PREVIEW_TOKEN;
  if (!accessToken) {
    throw new Error("Token Error");
  }
  // `cv: "manual"` keeps the published query at `version=published`. Auto `cv`
  // would append a changing content version and bust the Next.js cache entry.
  return createApiClient({
    accessToken,
    cache: { cv: "manual" },
  }).withTypes<Schema>();
}

export async function getStory(slug: string, version: "draft" | "published") {
  const { data, error } = await storyblokApi().stories.get(slug, {
    query: { version },
  });

  if (error?.response.status === 404) notFound();
  if (error || !data) {
    throw error ?? new Error(`Storyblok returned no story for ${slug}.`);
  }

  return data.story;
}
