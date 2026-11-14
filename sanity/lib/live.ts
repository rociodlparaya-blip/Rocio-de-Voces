import { createClient } from "next-sanity";
import { defineLive, type StrictDefinedFetchType } from "next-sanity/live";
import { apiVersion, dataset, projectId } from "../env";

const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true,
  perspective: "published",
});

// The site only ever shows published content; the token stays on the server.
export const { sanityFetch, SanityLive } = defineLive({
  client,
  serverToken: process.env.SANITY_API_READ_TOKEN,
  browserToken: false,
  strict: true,
});

// The one shared cache boundary. sanityFetch tags each entry with the content it read,
// and <SanityLive /> expires exactly those tags when Rocío publishes.
export const cachedSanity: StrictDefinedFetchType = async (options) => {
  "use cache";
  return sanityFetch(options);
};

/** Published content, no editing overlays. */
export async function fetchContent<T>(query: string, params: Record<string, unknown> = {}): Promise<T> {
  const { data } = await cachedSanity({ query, params, perspective: "published", stega: false });
  return data as T;
}
