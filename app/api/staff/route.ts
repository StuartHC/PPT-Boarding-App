import { gate, json, sameSite } from "@/src/lib/guard";
import { sql } from "@/src/lib/db";
import { makeCookie, passwordOk, setPassword } from "@/src/lib/session";
import { clip } from "@/src/lib/validate";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMAIL = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;

async function bodyOf(request: Request) {
  const blocked = sameSite(request);
  if (blocked) return { ok: false as const, response: blocked };
  try {
    const body = await request.json();
    if (!body || typeof body !== "object" || Array.isArray(body)) return { ok: false as const, response: json({ error: "Bad request" }, 400) };
    return { ok: true as const, body: body as Record<string, unknown> };
  } catch {
    return { ok: false as const, response: json({ error: "Bad request" }, 400) };
  }
}

export async function POST(request: Request) {
  const ready = await bodyOf(request);
  if (!ready.ok) return ready.response;
  const action = typeof ready.body.action === "string" ? ready.body.action : "";
  if (action === "clear") {
    const opened = await gate(request, false);
    if (!opened.ok) return opened.response;
    const headers = new Headers({ "cache-control": "private, no-store", "content-type": "application/json" });
    headers.append("set-cookie", await makeCookie("", request));
    return new Response(JSON.stringify({ ok: true }), { status: 200, headers });
  }
  if (action === "pick") {
    const opened = await gate(request, false);
    if (!opened.ok) return opened.response;
    const email = typeof ready.body.email === "string" ? ready.body.email.trim().toLowerCase() : "";
    const rows = await sql<{ name: string }>("select name from staff where email = $1 and active = true", [email]);
    if (!rows.length) return json({ error: "That person is not on the staff list" }, 400);
    const headers = new Headers({ "cache-control": "private, no-store", "content-type": "application/json" });
    headers.append("set-cookie", await makeCookie(email, request));
    return new Response(JSON.stringify({ label: rows[0].name, email, admin: email === "stuart@premierpettravel.com" }), { status: 200, headers });
  }
  const opened = await gate(request);
  if (!opened.ok) return opened.response;
  if (!opened.admin) return json({ error: "Only Stuart can change staff" }, 403);
  if (action === "add") {
    const email = typeof ready.body.email === "string" ? ready.body.email.trim().toLowerCase() : "";
    const name = clip(ready.body.name, 80);
    if (!EMAIL.test(email) || !name) return json({ error: "Check the name and email" }, 400);
    await sql(
      "insert into staff (email, name, active) values ($1, $2, true) on conflict (email) do update set name = $2, active = true",
      [email, name],
    );
    return json({ ok: true });
  }
  if (action === "remove") {
    const email = typeof ready.body.email === "string" ? ready.body.email.trim().toLowerCase() : "";
    if (!email || email === "stuart@premierpettravel.com") return json({ error: "Stuart stays on the list" }, 400);
    await sql("update staff set active = false where email = $1", [email]);
    return json({ ok: true });
  }
  if (action === "password") {
    const current = typeof ready.body.current === "string" ? ready.body.current : "";
    const next = typeof ready.body.next === "string" ? ready.body.next : "";
    if (next.length < 6 || next.length > 80) return json({ error: "Use at least 6 characters" }, 400);
    if (!(await passwordOk(current))) return json({ error: "Wrong password" }, 401);
    await setPassword(next);
    const headers = new Headers({ "cache-control": "private, no-store", "content-type": "application/json" });
    headers.append("set-cookie", await makeCookie(opened.email, request));
    return new Response(JSON.stringify({ ok: true }), { status: 200, headers });
  }
  return json({ error: "Bad request" }, 400);
}
