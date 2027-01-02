import { crateGate, requireCrateManager } from "@/src/lib/crate-gate";
import { json } from "@/src/lib/guard";
import { addIncoming, listIncoming, receiveIncoming, reorderRows } from "@/src/lib/crate-stock";
import { csvEscape } from "@/src/lib/crate-export";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const auth = await crateGate(request);
  if (!auth.ok) return auth.response;
  const rows = await reorderRows();
  const incoming = await listIncoming();
  if (new URL(request.url).searchParams.get("format") === "csv") {
    const lines = [
      ["CRATE", "CODE", "AVAILABLE", "PHYSICAL", "RESERVED", "INCOMING", "WEEKLY OUT", "SUGGESTED", "WORKING"].join(","),
      ...rows.map((row) => [row.name, row.code, row.available, row.physical, row.reserved, row.incoming, row.weeklyOut.toFixed(2), row.suggested, row.working].map(csvEscape).join(",")),
    ];
    return new Response(lines.join("\n"), {
      headers: { "content-type": "text/csv; charset=utf-8", "content-disposition": "attachment; filename=\"ppt-reorder.csv\"", "cache-control": "private, no-store" },
    });
  }
  return json({ rows, incoming });
}

export async function POST(request: Request) {
  const auth = await crateGate(request);
  if (!auth.ok) return auth.response;
  const denied = requireCrateManager(auth);
  if (denied) return denied;
  try {
    const body = await request.json();
    if (body?.receiveId) await receiveIncoming(Number(body.receiveId), auth.label);
    else await addIncoming(body, auth.label);
    return json({ ok: true, incoming: await listIncoming(), rows: await reorderRows() });
  } catch (error) {
    const status = typeof error === "object" && error && "status" in error ? Number((error as { status: number }).status) : 0;
    if (status === 400 || status === 404) return json({ error: error instanceof Error ? error.message : "Could not save" }, status);
    return json({ error: "Could not save" }, 500);
  }
}
