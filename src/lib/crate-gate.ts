import { gate, json, type Gate } from "./guard";
import { crateManager } from "./crate-constants";
import { setCrateRealm } from "./crate-stock";

export async function crateGate(request: Request): Promise<Gate> {
  const auth = await gate(request);
  if (auth.ok) setCrateRealm(auth.realm);
  return auth;
}

export function requireCrateManager(auth: Extract<Gate, { ok: true }>): Response | null {
  if (!auth.pinOk) return json({ error: "Enter your PIN" }, 403);
  if (!crateManager(auth.label, auth.role)) return json({ error: "Managers only" }, 403);
  return null;
}
