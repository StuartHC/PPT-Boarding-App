import QRCode from "qrcode";
import { crateGate } from "@/src/lib/crate-gate";
import { json } from "@/src/lib/guard";
import { listCrates } from "@/src/lib/crate-stock";
import { publicAppOrigin } from "@/src/lib/crate-whatsapp";

export const dynamic = "force-dynamic";

export async function GET(request: Request, context: { params: Promise<{ id: string }> }) {
  const auth = await crateGate(request);
  if (!auth.ok) return auth.response;
  const id = Number((await context.params).id);
  const crate = (await listCrates()).find((item) => item.id === id);
  if (!crate) return json({ error: "Crate not found" }, 404);
  const key = crate.modelCode || String(crate.id);
  const png = await QRCode.toBuffer(`${publicAppOrigin(request)}/?crate=${encodeURIComponent(key)}`, { type: "png", width: 320, margin: 1 });
  return new Response(new Uint8Array(png), {
    headers: { "content-type": "image/png", "cache-control": "private, no-store", "x-content-type-options": "nosniff" },
  });
}
