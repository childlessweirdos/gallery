import { headers } from "next/headers";
import {
  acceptCorner,
  cornersAreOpen,
  newBannerId,
  noteCornerArrival,
  pieceFromForm,
  recordCorner,
  saveBanner,
  type CornerSubmission,
} from "@/lib/weirdo-submissions";

const PIECE_PERMISSION =
  "Say that the piece may be shown beside the link. That is only for this page, not a license to sell or reuse it.";

function json(body: unknown, status = 200) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(request: Request) {
  await headers();
  if (!cornersAreOpen()) {
    return json({ error: "That note could not be kept." }, 503);
  }

  const contentType = request.headers.get("content-type") || "";
  let body: unknown;
  let piece: Awaited<ReturnType<typeof pieceFromForm>> = null;

  if (contentType.includes("multipart/form-data")) {
    let form: FormData;
    try {
      form = await request.formData();
    } catch {
      return json({ error: "That note could not be read." }, 400);
    }
    body = {
      name: form.get("name"),
      url: form.get("url"),
      line: form.get("line"),
      email: form.get("email"),
      permission: form.get("permission") === "yes",
      company: form.get("company"),
      collection: form.get("collection") === "yes",
      collectionNote: form.get("collectionNote"),
    };
    piece = await pieceFromForm(form.get("banner"));
    if (typeof piece === "string") return json({ error: piece }, 400);
    if (piece && form.get("bannerPermission") !== "yes") return json({ error: PIECE_PERMISSION }, 400);
  } else {
    const text = await request.text();
    if (text.length > 4000) return json({ error: "That note could not be read." }, 400);
    try {
      body = JSON.parse(text) as unknown;
    } catch {
      return json({ error: "That note could not be read." }, 400);
    }
  }

  const entry = acceptCorner(body, Date.now());
  if (typeof entry === "string") return json({ error: entry }, 400);

  try {
    const headerList = await headers();
    const ip = headerList.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
    const allowed = await noteCornerArrival(ip);
    if (!allowed) {
      return json({ error: "The list is busy. Try again in a little while." }, 429);
    }
    const kept = await withPiece(entry, piece);
    await recordCorner(kept);
    return json({ ok: true });
  } catch {
    return json({ error: "That note could not be kept." }, 500);
  }
}

async function withPiece(
  entry: CornerSubmission,
  piece: Awaited<ReturnType<typeof pieceFromForm>>,
) {
  if (!entry.email || !piece || typeof piece === "string") return entry;
  const bannerId = newBannerId();
  await saveBanner(bannerId, piece.bytes);
  return { ...entry, bannerId, bannerType: piece.type };
}
