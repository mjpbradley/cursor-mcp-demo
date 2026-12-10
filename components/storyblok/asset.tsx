import Image from "next/image";
import type { Block } from "@/.storyblok/schema/schema";

type StoryblokAsset = Block<"hero">["image"];

export function StoryblokAsset({
  asset,
  sizes,
  priority = false,
}: {
  asset: StoryblokAsset;
  sizes: string;
  priority?: boolean;
}) {
  const src = assetSource(asset.filename);
  if (!src) return null;

  return (
    <div className="relative aspect-[16/9] overflow-hidden rounded-lg border border-border">
      <Image
        src={src}
        alt={asset.alt ?? ""}
        fill
        preload={priority}
        sizes={sizes}
        className="object-cover"
      />
    </div>
  );
}

function assetSource(filename: string) {
  if (!filename) return null;
  if (filename.startsWith("//")) return `https:${filename}`;
  return filename;
}
