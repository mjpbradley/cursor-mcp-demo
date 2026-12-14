import Link from "next/link";
import type { StoryblokBlockComponentProps } from "@storyblok/react";
import type { Block } from "@/content-model/schema/schema";
import { StoryblokAsset } from "@/components/storyblok/asset";

type PersonaProfileProps = StoryblokBlockComponentProps<Block<"persona_profile">>;

export function PersonaProfile({ block, editable }: PersonaProfileProps) {
  const href = storyblokHref(block.cta);

  return (
    <article
      {...editable}
      className="flex items-start gap-4 rounded-lg border border-border p-4 backdrop-blur-md"
    >
      <StoryblokAsset
        asset={block.image}
        sizes="6rem"
        frameClassName="relative aspect-square w-24 shrink-0 overflow-hidden rounded-lg border border-border"
      />
      <div className="flex min-w-0 flex-1 flex-col gap-2 text-white">
        <h2 className="font-mono text-2xl leading-snug font-medium tracking-tight">
          {block.header}
        </h2>
        <p className="font-sans text-base leading-relaxed">
          {block.description}
        </p>
        {href ? (
          <Link
            href={href}
            className="font-mono text-sm text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {linkLabel(block.cta.cached_url)}
          </Link>
        ) : null}
      </div>
    </article>
  );
}

function storyblokHref(link: Block<"persona_profile">["cta"]) {
  if (link.linktype === "url") return link.url || null;
  const path = link.cached_url || link.url;
  if (!path) return null;
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return `/${path.replace(/^\//, "")}`;
}

function linkLabel(cachedUrl: string) {
  const slug = cachedUrl.split("/").filter(Boolean).at(-1);
  if (!slug) return "View persona";
  return slug.replaceAll("-", " ");
}
