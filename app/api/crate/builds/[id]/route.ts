import { crateGate, requireCrateManager } from "@/src/lib/crate-gate";
import { json } from "@/src/lib/guard";
import { deleteBuiltJob } from "@/src/lib/crate-stock";

export const dynamic = "force-dynamic";

export async function DELETE(request: Request, context: { params: Promise<{ id: string }> }) {
  const auth = await crateGate(request);
  if (!auth.ok) return auth.response;
  const denied = requireCrateManager(auth);
  if (denied) return denied;
  const id = Number((await context.params).id);
  const ok = await deleteBuiltJob(id);
  if (!ok) return json({ error: "That built record is missing" }, 404);
  return json({ ok: true });
}
