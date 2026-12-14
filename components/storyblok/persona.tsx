import { StoryblokRichText, type StoryblokBlockComponentProps } from "@storyblok/react";
import type { Block } from "@/content-model/schema/schema";
import { StoryblokAsset } from "@/components/storyblok/asset";

type PersonaProps = StoryblokBlockComponentProps<Block<"persona">>;

export function Persona({ block, editable }: PersonaProps) {
  return (
    <article
      {...editable}
      className="mx-auto grid w-full max-w-5xl items-start gap-8 px-4 pt-6 pb-10 sm:px-6 sm:pt-8 sm:pb-16 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)] lg:px-8"
    >
      <StoryblokAsset
        asset={block.image}
        priority
        sizes="(min-width: 64rem) 24rem, 100vw"
        frameClassName="relative aspect-square w-full overflow-hidden rounded-lg border border-border"
      />
      <div className="flex min-w-0 flex-col gap-6">
        <h1 className="font-mono text-3xl leading-tight font-semibold tracking-tight text-foreground">
          {block.title}
        </h1>
        <div className="max-w-[65ch] font-sans text-base leading-7 text-foreground [&_a]:text-accent [&_a]:underline [&_a]:decoration-accent/40 [&_a]:underline-offset-4 [&_blockquote]:my-6 [&_blockquote]:border-l-2 [&_blockquote]:border-accent [&_blockquote]:pl-4 [&_blockquote]:text-muted-foreground [&_h2]:mt-10 [&_h2]:mb-4 [&_h2]:font-mono [&_h2]:text-2xl [&_h2]:font-medium [&_h3]:mt-8 [&_h3]:mb-3 [&_h3]:font-mono [&_h3]:text-xl [&_h3]:font-medium [&_ol]:my-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:my-4 [&_p]:first:mt-0 [&_p]:last:mb-0 [&_ul]:my-4 [&_ul]:list-disc [&_ul]:pl-6">
          <StoryblokRichText document={block.body} />
        </div>
      </div>
    </article>
  );
}
