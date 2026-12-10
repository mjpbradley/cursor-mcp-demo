import type { StoryblokBlockComponentProps } from "@storyblok/react";
import type { Block } from "@/.storyblok/schema/schema";
import { StoryblokBlock } from "@/lib/storyblok/components";

type HomeProps = StoryblokBlockComponentProps<Block<"home">>;

export function Home({ block, editable }: HomeProps) {
  return (
    <main
      {...editable}
      className="mx-auto flex w-full max-w-5xl flex-col gap-12 px-4 py-10 sm:px-6 sm:py-16 lg:px-8"
    >
      {block.body?.map((nested) => (
        <StoryblokBlock key={nested._uid} block={nested} />
      ))}
    </main>
  );
}
