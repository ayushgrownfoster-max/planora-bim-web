import type { QueryParams } from "next-sanity";
import { client } from "./client";

/**
 * Fetches fresh published content directly from Sanity's API (bypassing CDN and Next.js fetch cache)
 * so newly published blog posts appear immediately on /blog and /blog/[slug].
 */
export async function sanityServerFetch<const QueryString extends string>({
  query,
  params = {},
}: {
  query: QueryString;
  params?: QueryParams;
}) {
  return client
    .withConfig({
      useCdn: false,
      perspective: "published",
      stega: false,
    })
    .fetch(query, params, {
      cache: "no-store",
    });
}
