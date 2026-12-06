import { get } from "@vercel/blob";

// The dreams live in a private Vercel Blob store, not in this repo, because
// the repo is public. To change them, re-upload dreams/dreams.json (and any
// pictures under dreams/) to the store.
export type Dream = { title: string; image: string };
export type DreamsContent = { subtitle?: string; dreams: Dream[] };

export async function getDreams(): Promise<DreamsContent> {
  const result = await get("dreams/dreams.json", { access: "private" });
  if (!result || result.statusCode !== 200) return { dreams: [] };
  return (await new Response(result.stream).json()) as DreamsContent;
}
