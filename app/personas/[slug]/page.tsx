import { Suspense } from "react";
import { StoryPage } from "@/components/storyblok/story";

export default function PersonaPage({
  params,
}: PageProps<"/personas/[slug]">) {
  return (
    <Suspense
      fallback={
        <main className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
          <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
            Loading
          </p>
        </main>
      }
    >
      <PersonaStory params={params} />
    </Suspense>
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
