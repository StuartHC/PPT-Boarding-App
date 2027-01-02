import { crateGate, requireCrateManager } from "@/src/lib/crate-gate";
import { json } from "@/src/lib/guard";
import { applyBatch, listBuildEvents, listMovements, validateBatch } from "@/src/lib/crate-stock";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const auth = await crateGate(request);
  if (!auth.ok) return auth.response;
  try {
    const url = new URL(request.url);
    const movements = await listMovements({
      q: url.searchParams.get("q") || "",
      action: url.searchParams.get("action") || "",
      crate: url.searchParams.get("crate") || "",
      who: url.searchParams.get("who") || "",
    });
    return json({ movements, events: await listBuildEvents() });
  } catch {
    return json({ error: "Could not load" }, 500);
  }
}

export async function POST(request: Request) {
  const auth = await crateGate(request);
  if (!auth.ok) return auth.response;
  try {
    const body = await request.json();
    if (body && typeof body === "object") body.who = auth.label;
    if (body?.action === "COUNT") {
      const denied = requireCrateManager(auth);
      if (denied) return denied;
    }
    const parsed = validateBatch(body);
    if (!parsed.ok) return json({ error: parsed.error }, 400);
    const crates = await applyBatch(parsed.value, auth.label);
    return json({ ok: true, crates, queuedBuild: parsed.value.action === "OUT" });
  } catch (error) {
    const status = typeof error === "object" && error && "status" in error ? Number((error as { status: number }).status) : 0;
    if (status === 400) return json({ error: error instanceof Error ? error.message : "Could not save" }, 400);
    return json({ error: "Could not save" }, 500);
  }
}
