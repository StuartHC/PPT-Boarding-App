import { gate, json } from "@/src/lib/guard";
import { ackHandover, addHandover, markKennelClean, setCareCheck, setKennelService, setPetPhoto, setStayPresence, setStayTimes } from "@/src/lib/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function readOps(request: Request): Promise<Record<string, unknown> | Response> {
  const rawLength = request.headers.get("content-length");
  if (rawLength && Number(rawLength) > 160_000) return json({ error: "Too large" }, 413);
  try {
    const body = await request.json();
    if (!body || typeof body !== "object" || Array.isArray(body)) return json({ error: "Bad request" }, 400);
    return body as Record<string, unknown>;
  } catch {
    return json({ error: "Bad request" }, 400);
  }
}

export async function POST(request: Request) {
  const opened = await gate(request);
  if (!opened.ok) return opened.response;
  const body = await readOps(request);
  if (body instanceof Response) return body;
  const action = typeof body.action === "string" ? body.action : "";
  if (action === "in" || action === "out") return setStayPresence(opened, { ...body, action });
  if (action === "times") return setStayTimes(opened, body);
  if (action === "clean") return markKennelClean(opened, body);
  if (action === "service") return setKennelService(opened, body);
  if (action === "check") return setCareCheck(opened, body);
  if (action === "handover") return addHandover(opened, body);
  if (action === "ack") return ackHandover(opened, body);
  if (action === "photo") return setPetPhoto(opened, body);
  return json({ error: "Bad request" }, 400);
}
