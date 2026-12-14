import Image from "next/image";
import type { Block } from "@/content-model/schema/schema";

type StoryblokAsset = Block<"hero">["image"];

const framedClassName =
  "relative aspect-[16/9] overflow-hidden rounded-lg border border-border";

export function StoryblokAsset({
  asset,
  sizes,
  priority = false,
  variant = "framed",
  frameClassName,
}: {
  asset: StoryblokAsset;
  sizes: string;
  priority?: boolean;
  variant?: "framed" | "background";
  frameClassName?: string;
}) {
  const src = assetSource(asset.filename);
  if (!src) return null;

  return (
    <div className={frameClass(variant, frameClassName)}>
      <Image
        src={src}
        alt={asset.alt ?? ""}
        fill
        preload={priority}
        fetchPriority={priority ? "high" : "auto"}
        sizes={sizes}
        className="object-cover"
      />
    </div>
  );
}

function frameClass(
  variant: "framed" | "background",
  frameClassName: string | undefined,
) {
  switch (variant) {
    case "background":
      return "absolute inset-0";
    case "framed":
      return frameClassName ?? framedClassName;
    default: {
      const unreachable: never = variant;
      return unreachable;
    }
  }
}

function assetSource(filename: string) {
  if (!filename) return null;
  if (filename.startsWith("//")) return `https:${filename}`;
  return filename;
}
