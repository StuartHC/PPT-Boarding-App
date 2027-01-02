import { crateGate } from "@/src/lib/crate-gate";
import { json } from "@/src/lib/guard";
import { setBuildStatus } from "@/src/lib/crate-stock";

export const dynamic = "force-dynamic";

export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  const auth = await crateGate(request);
  if (!auth.ok) return auth.response;
  try {
    const id = Number((await context.params).id);
    const body = await request.json();
    const next = body?.status === "dispatched" ? "dispatched" : body?.status === "building" ? "building" : null;
    if (!next) return json({ error: "Invalid status" }, 400);
    return json({ ok: true, job: await setBuildStatus(id, next, auth.label) });
  } catch (error) {
    const status = typeof error === "object" && error && "status" in error ? Number((error as { status: number }).status) : 0;
    if (status === 400 || status === 404 || status === 409) return json({ error: error instanceof Error ? error.message : "Could not save" }, status);
    return json({ error: "Could not save" }, 500);
  }
}
