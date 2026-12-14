import type { StoryblokBlockComponentProps } from "@storyblok/react";
import type { Block } from "@/content-model/schema/schema";
import { StoryblokBlock } from "@/lib/storyblok/components";

type HomeProps = StoryblokBlockComponentProps<Block<"home">>;

export function Home({ block, editable }: HomeProps) {
  return (
    <main
      {...editable}
      className="w-full"
    >
      {block.body?.map((nested) => (
        <StoryblokBlock key={nested._uid} block={nested} />
      ))}
    </main>
  );
}
