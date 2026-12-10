import type { StoryblokBlockComponentProps } from "@storyblok/react";
import type { Block } from "@/.storyblok/schema/schema";
import { StoryblokAsset } from "@/components/storyblok/asset";
import { StoryblokBlock } from "@/lib/storyblok/components";

type HeroProps = StoryblokBlockComponentProps<Block<"hero">>;

export function Hero({ block, editable }: HeroProps) {
  return (
    <section {...editable} className="flex flex-col gap-8">
      <h1 className="font-mono text-4xl leading-tight font-semibold tracking-tight">
        {block.hero_text}
      </h1>
      <StoryblokAsset
        asset={block.image}
        priority
        sizes="(min-width: 64rem) 64rem, 100vw"
      />
      {block.persona_profiles && block.persona_profiles.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2">
          {block.persona_profiles.map((profile) => (
            <StoryblokBlock key={profile._uid} block={profile} />
          ))}
        </div>
      ) : null}
    </section>
  );
}
