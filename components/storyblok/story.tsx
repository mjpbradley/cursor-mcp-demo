import { Suspense } from "react";
import { cacheLife, io } from "next/cache";
import { StoryblokPreview } from "@storyblok/react/rsc";
import { renderStory } from "@/lib/storyblok/actions";
import { getStory } from "@/lib/storyblok/api";
import { StoryblokBlock } from "@/lib/storyblok/components";

export function StoryPage({ slug }: { slug: string }) {
  if (process.env.SB_VERSION === "draft") {
    return (
      <Suspense>
        <DraftStory slug={slug} />
      </Suspense>
    );
  }
  return (
  <Suspense>
    <PublishedStory slug={slug} />
  </Suspense>
  );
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
  cacheLife("seconds");
  const story = await getStory(slug, "published");
  return <StoryblokBlock block={story.content} />;
}
