import { get } from "@vercel/blob";
import { hasDreamsAccess } from "@/lib/dreams-auth";

// Streams a dream picture from the private store, only to someone who has
// entered the code.
export async function GET(
  _req: Request,
  { params }: { params: Promise<{ name: string }> }
) {
  if (!(await hasDreamsAccess())) {
    return new Response("Not found", { status: 404 });
  }

  const { name } = await params;
  if (!/^[a-z0-9-]+\.(webp|jpe?g|png)$/i.test(name)) {
    return new Response("Not found", { status: 404 });
  }

  const result = await get(`dreams/${name}`, { access: "private" });
  if (!result || result.statusCode !== 200) {
    return new Response("Not found", { status: 404 });
  }

  return new Response(result.stream, {
    headers: {
      "Content-Type": result.blob.contentType ?? "image/webp",
      "Cache-Control": "private, max-age=3600",
    },
  });
}
