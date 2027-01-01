import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { sql } from "./db";

const COOKIE = "ppt_session";
const MAX_AGE = 60 * 60 * 24 * 30;

export type Session = { staff: string; exp: number; epoch: string; pinOk: boolean; pinEpoch: number };

function b64(value: string): string {
  return Buffer.from(value).toString("base64url");
}

async function secret(key: string): Promise<string> {
  const rows = await sql<{ value: string }>("select value from app_secrets where key = $1", [key]);
  return rows[0]?.value || "";
}

async function sessionKey(): Promise<string> {
  const existing = await secret("session_key");
  if (existing) return existing;
  const made = randomBytes(32).toString("hex");
  await sql("insert into app_secrets (key, value) values ('session_key', $1) on conflict (key) do nothing", [made]);
  return (await secret("session_key")) || made;
}

export function hashPassword(password: string, salt: string): string {
  return scryptSync(password, salt, 32).toString("hex");
}

export async function passwordOk(password: string): Promise<boolean> {
  const salt = await secret("password_salt");
  const hash = await secret("password_hash");
  if (!salt || !hash || !password) return false;
  const got = Buffer.from(hashPassword(password, salt), "hex");
  const want = Buffer.from(hash, "hex");
  return got.length === want.length && timingSafeEqual(got, want);
}

export async function setPassword(password: string): Promise<void> {
  const salt = randomBytes(16).toString("hex");
  const hash = hashPassword(password, salt);
  await sql("insert into app_secrets (key, value) values ('password_salt', $1) on conflict (key) do update set value = $1", [salt]);
  await sql("insert into app_secrets (key, value) values ('password_hash', $1) on conflict (key) do update set value = $1", [hash]);
  const epoch = String(Number((await secret("session_epoch")) || "1") + 1);
  await sql("insert into app_secrets (key, value) values ('session_epoch', $1) on conflict (key) do update set value = $1", [epoch]);
}

function sign(body: string, key: string): string {
  return createHmac("sha256", key).update(body).digest("base64url");
}

export async function makeCookie(staff: string, request: Request, pinOk = false, pinEpoch = 0): Promise<string> {
  const epoch = (await secret("session_epoch")) || "1";
  const exp = Math.floor(Date.now() / 1000) + MAX_AGE;
  const body = `${exp}|${epoch}|${staff || "-"}|${pinOk ? "1" : "0"}|${pinEpoch}`;
  const token = `${b64(body)}.${sign(body, await sessionKey())}`;
  const secure = new URL(request.url).protocol === "https:" || request.headers.get("x-forwarded-proto") === "https";
  return `${COOKIE}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${MAX_AGE}${secure ? "; Secure" : ""}`;
}

export function clearCookie(request: Request): string {
  const secure = new URL(request.url).protocol === "https:" || request.headers.get("x-forwarded-proto") === "https";
  return `${COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secure ? "; Secure" : ""}`;
}

function readCookie(request: Request): string {
  const raw = request.headers.get("cookie") || "";
  const part = raw.split(";").map((item) => item.trim()).find((item) => item.startsWith(COOKIE + "="));
  return part ? part.slice(COOKIE.length + 1) : "";
}

export async function readSession(request: Request): Promise<Session | null> {
  const token = readCookie(request);
  const dot = token.lastIndexOf(".");
  if (dot < 1) return null;
  let body = "";
  try {
    body = Buffer.from(token.slice(0, dot), "base64url").toString("utf8");
  } catch {
    return null;
  }
  const sig = token.slice(dot + 1);
  const expect = sign(body, await sessionKey());
  const a = Buffer.from(sig);
  const b = Buffer.from(expect);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  const [expText, epoch, staff, pin, pinEpochText] = body.split("|");
  const exp = Number(expText);
  if (!Number.isFinite(exp) || exp < Math.floor(Date.now() / 1000)) return null;
  const current = (await secret("session_epoch")) || "1";
  if (epoch !== current) return null;
  const pinEpoch = Number(pinEpochText);
  return { staff: staff === "-" ? "" : staff, exp, epoch, pinOk: pin === "1", pinEpoch: Number.isFinite(pinEpoch) ? pinEpoch : 0 };
}

export function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for") || "";
  return (forwarded.split(",")[0] || request.headers.get("x-real-ip") || "local").trim().slice(0, 80);
}

export async function tooManyAttempts(ip: string): Promise<boolean> {
  await sql("delete from login_attempts where at < now() - interval '15 minutes'");
  const rows = await sql<{ n: string }>("select count(*)::text as n from login_attempts where ip = $1 and at > now() - interval '15 minutes'", [ip]);
  const all = await sql<{ n: string }>("select count(*)::text as n from login_attempts where at > now() - interval '15 minutes'");
  return Number(rows[0]?.n || 0) >= 8 || Number(all[0]?.n || 0) >= 40;
}

export async function noteAttempt(ip: string): Promise<void> {
  await sql("insert into login_attempts (ip) values ($1)", [ip]);
}
