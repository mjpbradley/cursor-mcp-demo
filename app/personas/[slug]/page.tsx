import Link from "next/link";
import { Suspense } from "react";
import { StoryPage } from "@/components/storyblok/story";

const personaCanvas =
  "min-h-dvh bg-background text-foreground scheme-dark [--background:rgb(9_9_11)] [--foreground:rgb(244_244_245)] [--surface:rgb(17_17_19)] [--border:rgb(39_39_42)] [--muted-foreground:rgb(161_161_170)] [--accent:rgb(34_211_238)] [--accent-hover:rgb(103_232_249)]";

export default function PersonaPage({
  params,
}: PageProps<"/personas/[slug]">) {
  return (
    <main className={personaCanvas}>
      <div className="mx-auto w-full max-w-5xl px-4 pt-6 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center rounded-lg border border-border bg-surface px-3 py-1.5 font-mono text-sm text-foreground transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Home
        </Link>
      </div>
      <Suspense>
        <PersonaStory params={params} />
      </Suspense>
    </main>
  );
}

async function PersonaStory({
  params,
}: {
  params: PageProps<"/personas/[slug]">["params"];
}) {
  const { slug } = await params;
  return <StoryPage slug={`personas/${slug}`} />;
}
