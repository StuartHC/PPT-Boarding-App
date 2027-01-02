import { gate, json } from "@/src/lib/guard";
import { ackHandover, addHandover, markKennelClean, moveKennel, saveKennelPlan, setCareCheck, setKennelService, setPetPhoto, setStayPresence, setStayTimes } from "@/src/lib/store";
import { addIncident, addWaiting, markNoticeRead, pushPublicKey, savePushSub, setNotifyPref, setStayMoney, setWaitingStatus } from "@/src/lib/office";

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
  if (action === "money") return setStayMoney(opened, body);
  if (action === "kennelmove") return moveKennel(opened, body);
  if (action === "kennelsave") return saveKennelPlan(opened, body);
  if (action === "wait") return addWaiting(opened, body);
  if (action === "waitstatus") return setWaitingStatus(opened, body);
  if (action === "incident") return addIncident(opened, body);
  if (action === "notifypref") return setNotifyPref(opened, body);
  if (action === "noticeread") return markNoticeRead(opened, body);
  if (action === "pushkey") return pushPublicKey();
  if (action === "pushsub") return savePushSub(opened, body);
  return json({ error: "Bad request" }, 400);
}
