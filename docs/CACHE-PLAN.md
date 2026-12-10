# Storyblok and Vercel cache rules

`cacheComponents` and `partialPrefetching` are already on in [next.config.ts](next.config.ts). There is no Storyblok client yet, and the space has no published `home` story. This work adds the cache rules and the smallest routes that apply them. It does not build page UI beyond rendering the fetched story, and it does not create Storyblok content.

Vercel’s edge cache is the cache that serves HTML. A published read hits Storyblok only when Next has no fresh entry: at build, on the ISR interval, or after a publish webhook. Visitors never wait on Storyblok’s CDN.

```mermaid
flowchart LR
  visitor[Visitor] --> edge[VercelEdge]
  edge -->|fresh entry| html[CachedPage]
  edge -->|build interval or webhook| nextCache[useCacheEntry]
  nextCache -->|miss or background refresh| storyblok[StoryblokDeliveryAPI]
```

## Fetch rules

One published client in `lib/storyblok.ts`, region EU (`https://api.storyblok.com/v2/cdn`).

- `version=published` and the public delivery token (`STORYBLOK_DELIVERY_TOKEN`). Draft and preview stay off this path so they cannot enter the edge cache.
- The request URL is stable: story slug, `version`, and `token` only. No `cv` parameter and no `cdn/spaces/me` call. A live cache version either adds a Storyblok round trip to every page or changes the Next cache key, so the edge entry never stays warm.
- The `fetch` inside the cached function uses `cache: 'no-store'`. Next’s fetch cache does not keep a second copy. The `'use cache'` return value is the only stored result, so a cache hit never leaves Vercel.
- On a miss or background refresh, that single `fetch` may still be answered by Storyblok’s CDN. That hop happens off the visitor’s request when the edge entry is fresh.

## Lifetimes

Add one custom profile in [next.config.ts](next.config.ts). Personas use the built-in `max` profile.

- **Personas** (`cacheLife('max')`): revalidate every 30 days, expire after 1 year. `generateStaticParams` prerenders every story under `personas/` at build, so those URLs are static HTML on the Vercel edge. A persona published later is generated on first visit, then stored the same way.
- **Home** (`cacheLife('home')`): `stale` 5 minutes, `revalidate` 1 hour, `expire` 1 day. The page is prerendered and served from the edge; after an hour the next request is still served immediately while Next refreshes in the background.

Tags, set inside the cached function with `cacheTag`:

- Persona story: `persona` and `persona:<slug>`
- Persona list used by `generateStaticParams`: `personas`
- Home story: `home`

## Routes

- [app/personas/[slug]/page.tsx](app/personas/[slug]/page.tsx): list slugs in `generateStaticParams`, load `personas/<slug>` through the persona cached function, and render inside the static shell. No `cookies()`, `headers()`, or uncached fetch on the page.
- [app/page.tsx](app/page.tsx): replace the template with a cached read of the `home` story using the `home` profile. The page 404s until a published `home` story exists; this change does not create that story.

## Publish webhook

`app/api/revalidate/route.ts` checks the Storyblok webhook secret (`STORYBLOK_WEBHOOK_SECRET`), then calls `revalidateTag(tag, 'max')`.

- `full_slug === 'home'` refreshes `home`.
- `personas/<slug>` refreshes `persona:<slug>` and `personas`.

`max` keeps serving the current edge page while one background read fetches Storyblok. The webhook does not run on the page request. Token names go in `.env.example` only.
