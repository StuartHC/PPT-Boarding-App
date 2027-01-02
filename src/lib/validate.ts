import { json } from "./guard";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const DAY = /^\d{4}-\d{2}-\d{2}$/;

export const CAGES = new Set([
  "J1", "J2", "J3", "J4",
  "M1", "M2", "M3", "M4", "M5", "M6",
  "R2", "R1-1", "R1-2", "R1-3", "R1-4",
  "G1", "G2", "G3", "G4", "G5", "G6",
  "C1", "C2", "C3", "C4", "C5", "C6", "C7", "C8",
]);

const ALERTS = new Set(["nomix", "strangers", "bites", "scratch", "escapes", "fearful", "lead", "cats", "muzzle"]);
const TAGS = new Set(["diarrhoea", "vomit", "eye", "paw", "noteat", "other"]);
const KINDS = new Set(["note", "problem", "check", "done"]);
const STATUSES = new Set(["", "same", "better", "worse"]);

export function uuid(value: unknown): string | null {
  return typeof value === "string" && UUID.test(value) ? value.toLowerCase() : null;
}

export function uuidList(value: unknown, max: number): string[] | null {
  if (!Array.isArray(value) || value.length > max) return null;
  const out: string[] = [];
  for (const item of value) {
    const id = uuid(item);
    if (!id || out.includes(id)) return null;
    out.push(id);
  }
  return out;
}

/** null means the value is not a string of an allowed length. */
export function clip(value: unknown, max: number): string | null {
  if (value == null) return "";
  if (typeof value !== "string" || value.length > max) return null;
  if (/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/.test(value)) return null;
  return value.trim();
}

/** Phone may contain digits, + and spaces, and must include at least 9 digits. */
export function phoneOk(value: string): boolean {
  if (!value || !/^[+\d ]+$/.test(value)) return false;
  return value.replace(/\D/g, "").length >= 9;
}

export function day(value: unknown): string | null {
  if (typeof value !== "string" || !DAY.test(value)) return null;
  const [year, month, date] = value.split("-").map(Number);
  const parsed = new Date(Date.UTC(year, month - 1, date));
  if (parsed.getUTCFullYear() !== year || parsed.getUTCMonth() !== month - 1 || parsed.getUTCDate() !== date) return null;
  if (year < 2000 || year > 2100) return null;
  return value;
}

export function optionalDay(value: unknown): string | null | undefined {
  if (value == null || value === "") return "";
  return day(value);
}

export async function readBody(request: Request): Promise<Record<string, unknown> | Response> {
  const rawLength = request.headers.get("content-length");
  if (rawLength && Number(rawLength) > 80_000) return json({ error: "Too large" }, 413);
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Bad request" }, 400);
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) return json({ error: "Bad request" }, 400);
  return body as Record<string, unknown>;
}

export function alerts(value: unknown): string[] | null {
  if (value == null) return [];
  if (!Array.isArray(value) || value.length > 12) return null;
  const out: string[] = [];
  for (const item of value) {
    if (typeof item !== "string" || !ALERTS.has(item) || out.includes(item)) return null;
    out.push(item);
  }
  return out;
}

export function tags(value: unknown): string[] | null {
  if (value == null) return [];
  if (!Array.isArray(value) || value.length > 8) return null;
  const out: string[] = [];
  for (const item of value) {
    if (typeof item !== "string" || !TAGS.has(item) || out.includes(item)) return null;
    out.push(item);
  }
  return out;
}

export function kindOf(value: unknown): string | null {
  return typeof value === "string" && KINDS.has(value) ? value : null;
}

export function statusOf(value: unknown): string | null {
  if (value == null || value === "") return "";
  return typeof value === "string" && STATUSES.has(value) ? value : null;
}

export function asTime(value: unknown): string {
  const parsed = typeof value === "string" ? Date.parse(value) : NaN;
  const now = Date.now();
  if (!Number.isFinite(parsed) || parsed < now - 86_400_000 * 2 || parsed > now + 3_600_000) {
    return new Date(now).toISOString();
  }
  return new Date(parsed).toISOString();
}

export function nights(start: string, end: string): number {
  const a = Date.parse(start + "T00:00:00Z");
  const b = Date.parse(end + "T00:00:00Z");
  return Math.round((b - a) / 86_400_000);
}

export function catCage(cage: string): boolean {
  return cage.startsWith("C");
}
