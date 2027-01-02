import { crateGate } from "@/src/lib/crate-gate";
import { json } from "@/src/lib/guard";
import { listBuildJobs } from "@/src/lib/crate-stock";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const auth = await crateGate(request);
  if (!auth.ok) return auth.response;
  try {
    return json(await listBuildJobs());
  } catch {
    return json({ error: "Could not load" }, 500);
  }
}
