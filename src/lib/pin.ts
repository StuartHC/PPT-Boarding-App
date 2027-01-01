import { randomBytes, timingSafeEqual } from "node:crypto";
import { sql } from "./db";
import { hashPassword } from "./session";

const PIN = /^\d{4,6}$/;

export function pinOkFormat(pin: string): boolean {
  return PIN.test(pin);
}

export function hashPin(pin: string, salt: string): string {
  return hashPassword(pin, salt);
}

export async function pinMatches(email: string, pin: string): Promise<boolean> {
  const rows = await sql<{ pin_salt: string; pin_hash: string }>("select pin_salt, pin_hash from staff where email = $1 and active = true", [email]);
  const salt = rows[0]?.pin_salt || "";
  const hash = rows[0]?.pin_hash || "";
  if (!salt || !hash || !pinOkFormat(pin)) return false;
  const got = Buffer.from(hashPin(pin, salt), "hex");
  const want = Buffer.from(hash, "hex");
  return got.length === want.length && timingSafeEqual(got, want);
}

export async function savePin(email: string, pin: string): Promise<number> {
  const salt = randomBytes(16).toString("hex");
  const hash = hashPin(pin, salt);
  const rows = await sql<{ pin_epoch: number }>(
    "update staff set pin_salt = $1, pin_hash = $2, pin_epoch = pin_epoch + 1 where email = $3 returning pin_epoch",
    [salt, hash, email],
  );
  return Number(rows[0]?.pin_epoch || 1);
}

export async function pinLocked(email: string): Promise<boolean> {
  await sql("delete from pin_attempts where at < now() - interval '15 minutes'");
  const rows = await sql<{ n: string }>("select count(*)::text as n from pin_attempts where email = $1 and at > now() - interval '15 minutes'", [email]);
  return Number(rows[0]?.n || 0) >= 5;
}

export async function notePinAttempt(email: string): Promise<void> {
  await sql("insert into pin_attempts (email, ip) values ($1, '')", [email]);
}
