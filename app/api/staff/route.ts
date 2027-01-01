import { gate, json, sameSite } from "@/src/lib/guard";
import { writeAudit } from "@/src/lib/audit";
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
    const roleRows = await sql<{ role: string }>("select role from staff where email = $1", [email]);
    const role = email === "stuart@premierpettravel.com" ? "admin" : roleRows[0]?.role === "manager" || roleRows[0]?.role === "admin" ? roleRows[0].role : "staff";
    return new Response(JSON.stringify({ label: rows[0].name, email, admin: role === "admin", role }), { status: 200, headers });
  }
  const opened = await gate(request);
  if (!opened.ok) return opened.response;
  if (!opened.admin) return json({ error: "Only Stuart can change staff" }, 403);
  if (action === "add") {
    const email = typeof ready.body.email === "string" ? ready.body.email.trim().toLowerCase() : "";
    const name = clip(ready.body.name, 80);
    if (!EMAIL.test(email) || !name) return json({ error: "Check the name and email" }, 400);
    const role = ready.body.role === "manager" || ready.body.role === "admin" ? ready.body.role : "staff";
    await sql(
      "insert into staff (email, name, active, role) values ($1, $2, true, $3) on conflict (email) do update set name = $2, active = true, role = case when staff.email = 'stuart@premierpettravel.com' then 'admin' else $3 end",
      [email, name, role],
    );
    await writeAudit(opened, "staff-add", `${name} · ${role}`);
    return json({ ok: true });
  }
  if (action === "role") {
    const email = typeof ready.body.email === "string" ? ready.body.email.trim().toLowerCase() : "";
    const role = ready.body.role === "manager" || ready.body.role === "staff" || ready.body.role === "admin" ? ready.body.role : "";
    if (!email || !role || email === "stuart@premierpettravel.com") return json({ error: "Stuart stays admin" }, 400);
    await sql("update staff set role = $1 where email = $2", [role, email]);
    await writeAudit(opened, "staff-role", `${email} · ${role}`);
    return json({ ok: true });
  }
  if (action === "remove") {
    const email = typeof ready.body.email === "string" ? ready.body.email.trim().toLowerCase() : "";
    if (!email || email === "stuart@premierpettravel.com") return json({ error: "Stuart stays on the list" }, 400);
    await sql("update staff set active = false where email = $1", [email]);
    await writeAudit(opened, "staff-remove", email);
    return json({ ok: true });
  }
  if (action === "password") {
    const current = typeof ready.body.current === "string" ? ready.body.current : "";
    const next = typeof ready.body.next === "string" ? ready.body.next : "";
    if (next.length < 6 || next.length > 80) return json({ error: "Use at least 6 characters" }, 400);
    if (!(await passwordOk(current))) return json({ error: "Wrong password" }, 401);
    await setPassword(next);
    await writeAudit(opened, "password", "Staff password changed");
    const headers = new Headers({ "cache-control": "private, no-store", "content-type": "application/json" });
    headers.append("set-cookie", await makeCookie(opened.email, request));
    return new Response(JSON.stringify({ ok: true }), { status: 200, headers });
  }
  return json({ error: "Bad request" }, 400);
}
