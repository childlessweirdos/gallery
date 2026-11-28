import { cookies } from "next/headers";
import { readBanner } from "@/lib/weirdo-submissions";
import { sessionValid, studioCookie } from "@/lib/studio-gate";

export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  const jar = await cookies();
  if (!sessionValid(jar.get(studioCookie.name)?.value)) {
    return new Response(null, { status: 404 });
  }
  const { id } = await context.params;
  const banner = await readBanner(id);
  if (!banner) return new Response(null, { status: 404 });
  return new Response(new Uint8Array(banner.bytes), {
    headers: {
      "Content-Type": banner.type,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
