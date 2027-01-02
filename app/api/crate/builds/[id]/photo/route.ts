import { crateGate } from "@/src/lib/crate-gate";
import { json } from "@/src/lib/guard";
import { getBuildPhoto } from "@/src/lib/crate-stock";
import { signedPhotoAllowed } from "@/src/lib/crate-whatsapp";

export const dynamic = "force-dynamic";

export async function GET(request: Request, context: { params: Promise<{ id: string }> }) {
  const id = Number((await context.params).id);
  if (!Number.isInteger(id) || id <= 0) return json({ error: "Invalid build job" }, 400);
  const url = new URL(request.url);
  const exp = url.searchParams.get("exp");
  const sig = url.searchParams.get("sig");
  if (exp || sig) {
    if (!signedPhotoAllowed(id, exp, sig)) return json({ error: "unauthorized" }, 401);
  } else {
    const auth = await crateGate(request);
    if (!auth.ok) return auth.response;
  }
  const photo = await getBuildPhoto(id);
  if (!photo) return json({ error: "Photo not found" }, 404);
  return new Response(new Uint8Array(photo.bytes), {
    headers: {
      "content-type": photo.contentType,
      "x-content-type-options": "nosniff",
      "cache-control": "private, no-store",
      "content-disposition": "inline",
    },
  });
}
