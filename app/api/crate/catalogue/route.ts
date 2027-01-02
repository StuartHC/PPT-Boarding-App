import { crateGate, requireCrateManager } from "@/src/lib/crate-gate";
import { json } from "@/src/lib/guard";
import { listCrates, upsertCrate } from "@/src/lib/crate-stock";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const auth = await crateGate(request);
  if (!auth.ok) return auth.response;
  return json({ crates: await listCrates() });
}

export async function POST(request: Request) {
  const auth = await crateGate(request);
  if (!auth.ok) return auth.response;
  const denied = requireCrateManager(auth);
  if (denied) return denied;
  try {
    return json({ ok: true, crates: await upsertCrate(await request.json()) });
  } catch (error) {
    const status = typeof error === "object" && error && "status" in error ? Number((error as { status: number }).status) : 0;
    if (status === 400) return json({ error: error instanceof Error ? error.message : "Could not save" }, 400);
    const code = typeof error === "object" && error && "code" in error ? String((error as { code: unknown }).code) : "";
    if (code === "23505") return json({ error: "That model code is already used" }, 409);
    return json({ error: "Could not save" }, 500);
  }
}
