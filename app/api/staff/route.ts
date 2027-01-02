import { gate, json, sameSite } from "@/src/lib/guard";
import { writeAudit } from "@/src/lib/audit";
import { sql } from "@/src/lib/db";
import { makeCookie, passwordOk, setPassword } from "@/src/lib/session";
import { notePinAttempt, pinLocked, pinMatches, pinOkFormat, savePin } from "@/src/lib/pin";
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
    const rows = await sql<{ name: string; role: string; pin_hash: string; pin_epoch: number }>("select name, role, pin_hash, pin_epoch from staff where email = $1 and active = true", [email]);
    if (!rows.length) return json({ error: "That person is not on the staff list" }, 400);
    const role = email === "stuart@premierpettravel.com" ? "admin" : rows[0].role === "manager" || rows[0].role === "admin" ? rows[0].role : "staff";
    let pinOk = false;
    if (role !== "staff") {
      if (!rows[0].pin_hash) return json({ error: "This profile needs a PIN set by an admin" }, 403);
      const pin = typeof ready.body.pin === "string" ? ready.body.pin : "";
      if (await pinLocked(email)) return json({ error: "Too many attempts" }, 429);
      if (!(await pinMatches(email, pin))) {
        await notePinAttempt(email);
        return json({ error: "Wrong PIN" }, 401);
      }
      pinOk = true;
    }
    const headers = new Headers({ "cache-control": "private, no-store", "content-type": "application/json" });
    headers.append("set-cookie", await makeCookie(email, request, pinOk, Number(rows[0].pin_epoch) || 1));
    return new Response(JSON.stringify({ label: rows[0].name, email, admin: role === "admin", role }), { status: 200, headers });
  }
  const opened = await gate(request);
  if (!opened.ok) return opened.response;
  if (action === "setpin") {
    const pin = typeof ready.body.pin === "string" ? ready.body.pin : "";
    if (!pinOkFormat(pin)) return json({ error: "Use a PIN of 4 to 6 digits" }, 400);
    const target = typeof ready.body.email === "string" && ready.body.email ? ready.body.email.trim().toLowerCase() : opened.email;
    const rows = await sql<{ role: string; pin_hash: string }>("select role, pin_hash from staff where email = $1 and active = true", [target]);
    if (!rows.length) return json({ error: "That person is not on the staff list" }, 400);
    const role = target === "stuart@premierpettravel.com" ? "admin" : rows[0].role === "manager" || rows[0].role === "admin" ? rows[0].role : "staff";
    if (role === "staff") return json({ error: "Kennel staff do not use a PIN" }, 400);
    const ownBootstrap = target === opened.email && !rows[0].pin_hash;
    if (!ownBootstrap && !opened.admin) return json({ error: "Only an admin can set a PIN" }, 403);
    const pinEpoch = await savePin(target, pin);
    await writeAudit(opened, rows[0].pin_hash ? "pin-reset" : "pin-set", target);
    const headers = new Headers({ "cache-control": "private, no-store", "content-type": "application/json" });
    if (target === opened.email) headers.append("set-cookie", await makeCookie(opened.email, request, true, pinEpoch));
    return new Response(JSON.stringify({ ok: true }), { status: 200, headers });
  }
  if (!opened.admin && opened.role !== "manager") return json({ error: "Managers only" }, 403);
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
    await sql("update staff set role = $1, pin_epoch = case when $1 = 'staff' then pin_epoch else pin_epoch + 1 end where email = $2", [role, email]);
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
    headers.append("set-cookie", await makeCookie(opened.email, request, opened.pinOk, opened.pinEpoch));
    return new Response(JSON.stringify({ ok: true }), { status: 200, headers });
  }
  return json({ error: "Bad request" }, 400);
}
