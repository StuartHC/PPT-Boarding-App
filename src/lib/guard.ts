import { requireIdentity } from "../../cursor/identity.js";

export type Realm = "production" | "preview";

export type Gate =
  | { ok: true; label: string; realm: Realm }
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

export async function gate(request: Request): Promise<Gate> {
  const blocked = sameSite(request);
  if (blocked) return { ok: false, response: blocked };
  const identity = await requireIdentity(request);
  if (identity instanceof Response) {
    const headers = new Headers(identity.headers);
    headers.set("cache-control", "private, no-store");
    return {
      ok: false,
      response: new Response(identity.body, { status: identity.status, headers }),
    };
  }
  const stage = "stage" in identity && identity.stage === "preview" ? "preview" : "production";
  return { ok: true, label: actorLabel(identity), realm: stage };
}

export function dbError(error: unknown, action: "load" | "save"): Response {
  const code = typeof error === "object" && error && "code" in error ? String((error as { code: unknown }).code) : "";
  if (code === "23505") return json({ error: "Already saved" }, 409);
  if (code === "23503" || code === "23514") return json({ error: "That record is missing" }, 400);
  console.error(action === "load" ? "database read failed" : "database write failed", code || "unknown");
  return json({ error: action === "load" ? "Could not load" : "Could not save" }, 500);
}
