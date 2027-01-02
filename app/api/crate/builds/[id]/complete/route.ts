import { crateGate } from "@/src/lib/crate-gate";
import { json } from "@/src/lib/guard";
import { completeBuildJob, getBuildPhoto } from "@/src/lib/crate-stock";
import { notifyCrateBuilt } from "@/src/lib/crate-whatsapp";

export const dynamic = "force-dynamic";

export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  const auth = await crateGate(request);
  if (!auth.ok) return auth.response;
  try {
    const id = Number((await context.params).id);
    if (!Number.isInteger(id) || id <= 0) return json({ error: "Invalid build job" }, 400);
    const form = await request.formData();
    const file = form.get("photo");
    if (!(file instanceof File) || file.size === 0) return json({ error: "A photo of the built crate is required." }, 400);
    if (file.size > 2 * 1024 * 1024) return json({ error: "Photo must be 2 MB or smaller" }, 400);
    const builtAtRaw = String(form.get("builtAt") || "");
    const job = await completeBuildJob(id, auth.label, builtAtRaw ? new Date(builtAtRaw) : new Date(), Buffer.from(await file.arrayBuffer()));
    const saved = await getBuildPhoto(id);
    const notice = saved ? await notifyCrateBuilt(job, saved, request) : { notified: false, reason: "missing_photo" };
    return json({ ok: true, job, emailNotified: notice.notified, emailReason: notice.reason });
  } catch (error) {
    const status = typeof error === "object" && error && "status" in error ? Number((error as { status: number }).status) : 0;
    if (status === 400 || status === 409) return json({ error: error instanceof Error ? error.message : "Could not save" }, status);
    return json({ error: "Could not save" }, 500);
  }
}
