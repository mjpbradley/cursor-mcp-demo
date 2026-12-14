import type { StoryblokBlockComponentProps } from "@storyblok/react";
import type { Block } from "@/content-model/schema/schema";
import { StoryblokAsset } from "@/components/storyblok/asset";
import { StoryblokBlock } from "@/lib/storyblok/components";


type HeroProps = StoryblokBlockComponentProps<Block<"hero">>;

export function Hero({ block, editable }: HeroProps) {
  const profiles = block.persona_profiles ?? [];

  return (
    <section {...editable} className="relative min-h-dvh w-full">
      <StoryblokAsset
        asset={block.image}
        priority
        sizes="100vw"
        variant="background"
      />
      <div className="relative z-10 grid min-h-dvh w-full content-start gap-8 px-4 py-10 sm:px-6 sm:py-12 lg:grid-cols-[minmax(0,26rem)_1fr] lg:px-8">
        <div className="flex max-w-[65ch] flex-col gap-3 self-start lg:col-start-2 lg:row-start-1 lg:justify-self-end lg:text-right">
          <h1 className="font-mono text-4xl leading-tight font-semibold tracking-tight text-white">
            {block.hero_text}
          </h1>
          <p className="font-sans text-base leading-relaxed text-white">
            {block.description}
          </p>
        </div>
        {profiles.length > 0 ? (
          <div className="flex flex-col gap-4 lg:col-start-1 lg:row-start-1">
            {profiles.map((profile) => (
              <StoryblokBlock key={profile._uid} block={profile} />
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
