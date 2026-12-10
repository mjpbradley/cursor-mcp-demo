import { Suspense } from "react";
import { cacheLife, io } from "next/cache";
import { draftMode } from "next/headers";
import { StoryblokPreview } from "@storyblok/react/rsc";
import { renderStory } from "@/lib/storyblok/actions";
import { getStory } from "@/lib/storyblok/api";
import { StoryblokBlock } from "@/lib/storyblok/components";

export function StoryPage({ slug }: { slug: string }) {
  if (process.env.NODE_ENV === "development") {
    return (
      <Suspense>
        <DraftStory slug={slug} />
      </Suspense>
    );
  }
  return <PublishedStory slug={slug} />;
}

async function DraftStory({ slug }: { slug: string }) {
  // The API client reads Date.now() before fetch. This path is uncached, so
  // that clock has to wait until the request.
  await io();
  const story = await getStory(slug, "draft");
  return <StoryblokPreview story={story} renderContent={renderStory} />;
}

async function PublishedStory({ slug }: { slug: string }) {
  "use cache";
  cacheLife("hours");
  const story = await getStory(slug, "published");
  return <StoryblokBlock block={story.content} />;
}
