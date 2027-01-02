import { writeAudit } from "@/src/lib/audit";
import { gate, json } from "@/src/lib/guard";
import { previewImport, readAutoState, readSummary, runAutoImport, runImport, summaryText } from "@/src/lib/import-old";
import { readBody } from "@/src/lib/validate";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function adminReady(opened: Extract<Awaited<ReturnType<typeof gate>>, { ok: true }>) {
  return opened.admin && opened.pinOk;
}

export async function GET(request: Request) {
  const opened = await gate(request);
  if (!opened.ok) return opened.response;
  if (!adminReady(opened)) return json({ error: "Only an admin with a PIN can open the import" }, 403);
  await runAutoImport();
  return json({ summary: await readSummary(), auto: await readAutoState() });
}

export async function POST(request: Request) {
  const opened = await gate(request);
  if (!opened.ok) return opened.response;
  if (!adminReady(opened)) return json({ error: "Only an admin with a PIN can open the import" }, 403);
  const body = await readBody(request);
  if (body instanceof Response) return body;
  const action = typeof body.action === "string" ? body.action : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body.password === "string" ? body.password : "";
  if (!email || !password || email.length > 120 || password.length > 200) return json({ error: "Enter the old app email and password" }, 400);
  try {
    if (action === "preview") return json({ summary: await previewImport(opened.realm, email, password) });
    if (action === "import") {
      const summary = await runImport(opened.realm, opened.label, email, password);
      await writeAudit(opened, "import-old-app", summaryText(summary));
      return json({ summary });
    }
    return json({ error: "Bad request" }, 400);
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    if (message === "signin-failed") return json({ error: "Could not sign in to the old app" }, 401);
    return json({ error: "Could not read the old app" }, 502);
  }
}
