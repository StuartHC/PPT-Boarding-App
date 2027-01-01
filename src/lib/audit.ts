import { sql } from "./db";
import type { Gate } from "./guard";

type Ok = Extract<Gate, { ok: true }>;

export async function writeAudit(gate: Ok, action: string, detail: string, reason = ""): Promise<void> {
  try {
    await sql(
      "insert into audit_log (id, realm, who, action, detail, reason) values ($1, $2, $3, $4, $5, $6)",
      [crypto.randomUUID(), gate.realm, gate.label, action.slice(0, 40), detail.slice(0, 300), reason.slice(0, 200)],
    );
  } catch {
    /* an audit write must not undo the change that already saved */
  }
}

export async function stayLocked(realm: string, id: string): Promise<boolean> {
  const rows = await sql<{ end_date: string; checked_out_at: string | null }>(
    "select end_date, checked_out_at from bookings where id = $1 and realm = $2",
    [id, realm],
  );
  if (!rows.length) return false;
  const raw = rows[0].end_date as unknown;
  const end = raw instanceof Date
    ? `${raw.getUTCFullYear()}-${String(raw.getUTCMonth() + 1).padStart(2, "0")}-${String(raw.getUTCDate()).padStart(2, "0")}`
    : String(raw).slice(0, 10);
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "Europe/Madrid" });
  return !!rows[0].checked_out_at || end < today;
}
