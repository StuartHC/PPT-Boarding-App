import { createHmac, timingSafeEqual } from "node:crypto";
import type { BuildJob, BuildPhoto } from "./crate-stock";

const WEBHOOK_TIMEOUT_MS = 8000;
const HEADER_KEY = /^[\x21-\x7E]+$/;
const PUBLIC_APP_ORIGIN = "https://pet-boarding.apps.grok.bot";
const PHOTO_LINK_TTL_SEC = 1800;
const PHOTO_LINK_MAX_AHEAD_SEC = 3600;

export type WhatsAppResult = { notified: boolean; reason: string };

function runtimeEnv(name: string): string {
  return process.env[name] ?? "";
}

export function webhookUrl(raw: string): string | null {
  const trimmed = raw.trim();
  if (trimmed === "") return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

export function webhookKey(raw: string): string | null {
  const cleaned = raw.replace(/[\r\n]/g, "").trim().replace(/^bearer\s+/i, "").trim();
  if (cleaned === "" || !HEADER_KEY.test(cleaned)) return null;
  return cleaned;
}

function isLocalOrInternalHost(hostname: string): boolean {
  const host = hostname.trim().toLowerCase().replace(/^\[|\]$/g, "");
  if (!host || host === "localhost" || host === "127.0.0.1" || host === "::1" || host.endsWith(".local")) return true;
  if (/^10\./.test(host) || /^192\.168\./.test(host) || /^172\.(1[6-9]|2\d|3[0-1])\./.test(host)) return true;
  return false;
}

export function publicAppOrigin(request: Request): string {
  const configured = runtimeEnv("APP_URL").trim();
  if (configured) {
    try {
      const parsed = new URL(configured);
      if ((parsed.protocol === "http:" || parsed.protocol === "https:") && !isLocalOrInternalHost(parsed.hostname)) return parsed.origin;
    } catch {
      // Fall through.
    }
  }
  try {
    const requestUrl = new URL(request.url);
    if (!isLocalOrInternalHost(requestUrl.hostname)) return requestUrl.origin;
  } catch {
    // Fall through.
  }
  return PUBLIC_APP_ORIGIN;
}

export function signPhotoDownload(buildId: number, exp: number, key: string): string {
  return createHmac("sha256", key).update(`crate-photo:${buildId}:${exp}`).digest("hex");
}

export function photoDownloadUrl(origin: string, buildId: number, key: string, nowSec = Math.floor(Date.now() / 1000)): string {
  const exp = nowSec + PHOTO_LINK_TTL_SEC;
  const sig = signPhotoDownload(buildId, exp, key);
  return `${origin}/api/crate/builds/${buildId}/photo?exp=${exp}&sig=${sig}`;
}

export function signedPhotoAllowed(buildId: number, expRaw: string | null, sigRaw: string | null): boolean {
  if (!expRaw || !sigRaw || !/^\d+$/.test(expRaw)) return false;
  const exp = Number(expRaw);
  if (!Number.isInteger(exp)) return false;
  const now = Math.floor(Date.now() / 1000);
  if (exp < now || exp > now + PHOTO_LINK_MAX_AHEAD_SEC) return false;
  const key = webhookKey(runtimeEnv("WHATSAPP_WEBHOOK_KEY"));
  if (!key) return false;
  const expected = signPhotoDownload(buildId, exp, key);
  if (!/^[0-9a-f]{64}$/i.test(sigRaw) || sigRaw.length !== expected.length) return false;
  const given = Buffer.from(sigRaw, "hex");
  const want = Buffer.from(expected, "hex");
  if (given.length !== want.length || given.length === 0) return false;
  return timingSafeEqual(given, want);
}

export async function notifyCrateBuilt(job: BuildJob, photo: BuildPhoto, request: Request): Promise<WhatsAppResult> {
  if (!photo.bytes.length) return { notified: false, reason: "missing_photo" };
  const rawUrl = runtimeEnv("WHATSAPP_WEBHOOK_URL");
  const rawKey = runtimeEnv("WHATSAPP_WEBHOOK_KEY");
  if (rawUrl.trim() === "") return { notified: false, reason: "missing_url" };
  const url = webhookUrl(rawUrl);
  if (!url) return { notified: false, reason: "invalid_url" };
  const key = webhookKey(rawKey);
  if (!key) return { notified: false, reason: rawKey.trim() === "" ? "missing_key" : "invalid_key" };
  const payload = {
    event: "crate_built",
    buildId: String(job.id),
    items: job.items.map((item) => ({ crateName: item.crateName, code: item.code, qty: item.qty, remaining: item.remaining })),
    clientName: job.clientName,
    dogName: job.dogName,
    jobType: job.jobType,
    awbNumber: job.awbNumber,
    readyBy: job.readyBy,
    notes: job.notes,
    shipmentRef: job.shipmentRef,
    requestedBy: job.requestedBy,
    requestedByEmail: job.requestedByEmail,
    builtBy: job.builtBy,
    builtAt: job.builtAt,
    photoContentType: photo.contentType,
    photoDownloadUrl: photoDownloadUrl(publicAppOrigin(request), job.id, key),
  };
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), WEBHOOK_TIMEOUT_MS);
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${key}` },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    if (!response.ok) return { notified: false, reason: `http_${response.status}` };
    return { notified: true, reason: "sent" };
  } catch (error) {
    const aborted = error instanceof Error && error.name === "AbortError";
    return { notified: false, reason: aborted ? "timeout" : "network_error" };
  } finally {
    clearTimeout(timer);
  }
}
