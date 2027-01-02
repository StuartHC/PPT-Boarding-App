import { sql } from "./db";
import { readSession } from "./session";

export type Realm = "production" | "preview";

export type Gate =
  | { ok: true; label: string; email: string; realm: Realm; admin: boolean; adminProfile: boolean; role: "admin" | "manager" | "staff"; pinOk: boolean; pinSetup: boolean; pinEpoch: number }
  | { ok: false; response: Response };

const PRIVATE = { "cache-control": "private, no-store" };

export function json(body: unknown, status = 200): Response {
  return Response.json(body, { status, headers: PRIVATE });
}

/** Same-origin writes. The host already drops cross-site cookies; this refuses the rest. */
export function sameSite(request: Request): Response | null {
  if (request.method === "GET" || request.method === "HEAD") return null;
  const site = request.headers.get("sec-fetch-site");
  if (site === "same-origin" || site === "none") return null;
  if (!site) {
    const origin = request.headers.get("origin");
    if (origin && origin !== "null") return null;
  }
  return json({ error: "forbidden" }, 403);
}

export function actorLabel(identity: { name?: string; email?: string }): string {
  const rawName = (identity.name || "").replace(/[\u0000-\u001f<>]/g, "").trim();
  if (rawName && !rawName.includes("@")) return rawName.slice(0, 80);
  const email = (identity.email || "").trim();
  const at = email.indexOf("@");
  const prefix = (at > 0 ? email.slice(0, at) : email).replace(/[\u0000-\u001f<>]/g, "").trim();
  return (prefix || "staff").slice(0, 80);
}

export async function gate(request: Request, needStaff = true): Promise<Gate> {
  const blocked = sameSite(request);
  if (blocked) return { ok: false, response: blocked };
  const session = await readSession(request);
  if (!session) return { ok: false, response: json({ error: "unauthorized" }, 401) };
  if (needStaff && !session.staff) return { ok: false, response: json({ error: "Choose who you are" }, 403) };
  const email = session.staff;
  let label = "";
  if (email) {
    const rows = await sql<{ name: string; role: string; pin_hash: string; pin_epoch: number }>("select name, role, pin_hash, pin_epoch from staff where email = $1 and active = true", [email]);
    if (!rows.length) return { ok: false, response: json({ error: "Choose who you are" }, 403) };
    label = rows[0].name;
    const assigned = email === "stuart@premierpettravel.com" ? "admin" : rows[0].role === "manager" ? "manager" : rows[0].role === "admin" ? "admin" : "staff";
    const elevated = assigned === "admin" || assigned === "manager";
    const pinOk = !elevated || (session.pinOk && session.pinEpoch === Number(rows[0].pin_epoch));
    const role = pinOk ? assigned : "staff";
    return { ok: true, label, email, realm: "production", admin: role === "admin", adminProfile: assigned === "admin", role, pinOk, pinSetup: elevated && !rows[0].pin_hash, pinEpoch: Number(rows[0].pin_epoch) || 1 };
  }
  return { ok: true, label, email, realm: "production", admin: false, adminProfile: false, role: "staff", pinOk: false, pinSetup: false, pinEpoch: 0 };
}

export function canCorrect(role: string): boolean {
  return role === "admin" || role === "manager";
}

export function dbError(error: unknown, action: "load" | "save"): Response {
  const code = typeof error === "object" && error && "code" in error ? String((error as { code: unknown }).code) : "";
  if (code === "23505") return json({ error: "Already saved" }, 409);
  if (code === "23503" || code === "23514") return json({ error: "That record is missing" }, 400);
  console.error(action === "load" ? "database read failed" : "database write failed", code || "unknown");
  return json({ error: action === "load" ? "Could not load" : "Could not save" }, 500);
}
