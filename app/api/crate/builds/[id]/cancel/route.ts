import { crateGate } from "@/src/lib/crate-gate";
import { json } from "@/src/lib/guard";
import { cancelBuildJob } from "@/src/lib/crate-stock";

export const dynamic = "force-dynamic";

export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  const auth = await crateGate(request);
  if (!auth.ok) return auth.response;
  try {
    const id = Number((await context.params).id);
    return json({ ok: true, job: await cancelBuildJob(id, auth.label) });
  } catch (error) {
    const status = typeof error === "object" && error && "status" in error ? Number((error as { status: number }).status) : 0;
    if (status === 404 || status === 409) return json({ error: error instanceof Error ? error.message : "Could not save" }, status);
    return json({ error: "Could not save" }, 500);
  }
}
