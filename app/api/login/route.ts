import { json, sameSite } from "@/src/lib/guard";
import { clientIp, makeCookie, noteAttempt, passwordOk, tooManyAttempts } from "@/src/lib/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const blocked = sameSite(request);
  if (blocked) return blocked;
  const ip = clientIp(request);
  if (await tooManyAttempts(ip)) return json({ error: "Too many attempts" }, 429);
  let password = "";
  try {
    const body = await request.json();
    password = body && typeof body.password === "string" ? body.password : "";
  } catch {
    return json({ error: "Bad request" }, 400);
  }
  if (!(await passwordOk(password))) {
    await noteAttempt(ip);
    return json({ error: "Wrong password" }, 401);
  }
  const headers = new Headers({ "cache-control": "private, no-store", "content-type": "application/json" });
  headers.append("set-cookie", await makeCookie("", request));
  return new Response(JSON.stringify({ ok: true }), { status: 200, headers });
}
