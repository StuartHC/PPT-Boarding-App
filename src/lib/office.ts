import * as webpush from "web-push";
import { sql } from "./db";
import { dbError, json, type Gate } from "./guard";
import { CAGES, clip, day, uuid } from "./validate";
import { stayLocked, writeAudit } from "./audit";
import { canCorrect } from "./guard";

type Ok = Extract<Gate, { ok: true }>;

function str(value: unknown): string {
  return value == null ? "" : String(value);
}

function money(value: unknown): number | null {
  const n = typeof value === "number" ? value : typeof value === "string" && value.trim() !== "" ? Number(value) : NaN;
  if (!Number.isFinite(n) || n < 0 || n > 100000) return null;
  return Math.round(n * 100) / 100;
}

export async function loadOffice(realm: string, email: string) {
  const [waiting, incidents, prefs, reads] = await Promise.all([
    sql("select id, name, phone, pet_name, species, start_date, end_date, notes, status, created_by, created_at from waiting_list where realm = $1 order by created_at desc", [realm]),
    sql("select id, pet_id, cage, text, created_by, created_at from incidents where realm = $1 order by created_at desc limit 80", [realm]),
    sql<{ notify_bookings: boolean }>("select notify_bookings from staff_prefs where realm = $1 and email = $2", [realm, email]),
    sql<{ notice_key: string }>("select notice_key from notice_reads where realm = $1 and email = $2", [realm, email]),
  ]);
  return {
    waiting: waiting.map((row) => ({
      id: str(row.id),
      name: str(row.name),
      phone: str(row.phone),
      pet: str(row.pet_name),
      species: str(row.species) || "dog",
      start: row.start_date ? String(row.start_date).slice(0, 10) : "",
      end: row.end_date ? String(row.end_date).slice(0, 10) : "",
      notes: str(row.notes),
      status: str(row.status) || "waiting",
      by: str(row.created_by),
    })),
    incidents: incidents.map((row) => ({
      id: str(row.id),
      pet: row.pet_id ? str(row.pet_id) : "",
      cage: str(row.cage),
      text: str(row.text),
      by: str(row.created_by),
      at: row.created_at ? new Date(String(row.created_at)).toISOString() : "",
    })),
    notifyBookings: prefs[0] ? !!prefs[0].notify_bookings : true,
    noticeReads: reads.map((row) => row.notice_key),
  };
}

export async function setStayMoney(gate: Ok, body: Record<string, unknown>): Promise<Response> {
  const id = uuid(body.id);
  const price = money(body.price);
  const deposit = money(body.deposit);
  const balance = money(body.balance);
  if (!id || price == null || deposit == null || balance == null) return json({ error: "Check the amounts" }, 400);
  try {
    const locked = await stayLocked(gate.realm, id);
    const reason = clip(body.reason, 200) || "";
    if (locked && !canCorrect(gate.role)) return json({ error: "Completed stays are read-only" }, 403);
    if (locked && !reason) return json({ error: "Write a reason for this correction" }, 400);
    const rows = await sql(
      "update bookings set price = $1, deposit = $2, balance = $3, updated_by = $4, updated_at = now() where id = $5 and realm = $6 returning id",
      [price, deposit, balance, gate.label, id, gate.realm],
    );
    if (rows.length) await writeAudit(gate, "booking-money", id, reason);
    return rows.length ? json({ id }) : json({ error: "That stay was not found" }, 404);
  } catch (error) {
    return dbError(error, "save");
  }
}

export async function addWaiting(gate: Ok, body: Record<string, unknown>): Promise<Response> {
  const id = uuid(body.id) || crypto.randomUUID();
  const name = clip(body.name, 80);
  const phone = clip(body.phone, 40);
  const pet = clip(body.pet, 80);
  const notes = clip(body.notes, 300);
  const species = body.species === "cat" ? "cat" : "dog";
  const start = body.start ? day(body.start) : "";
  const end = body.end ? day(body.end) : "";
  if (!name || phone == null || pet == null || notes == null || start == null || end == null) return json({ error: "Check the waiting list" }, 400);
  try {
    await sql(
      `insert into waiting_list (id, realm, name, phone, pet_name, species, start_date, end_date, notes, created_by)
       values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)`,
      [id, gate.realm, name, phone, pet, species, start || null, end || null, notes, gate.label],
    );
    return json({ id }, 201);
  } catch (error) {
    return dbError(error, "save");
  }
}

export async function setWaitingStatus(gate: Ok, body: Record<string, unknown>): Promise<Response> {
  const id = uuid(body.id);
  const status = body.status === "booked" || body.status === "closed" || body.status === "waiting" ? body.status : null;
  if (!id || !status) return json({ error: "Bad request" }, 400);
  try {
    const rows = await sql("update waiting_list set status = $1 where id = $2 and realm = $3 returning id", [status, id, gate.realm]);
    return rows.length ? json({ id }) : json({ error: "That waiting entry was not found" }, 404);
  } catch (error) {
    return dbError(error, "save");
  }
}

export async function addIncident(gate: Ok, body: Record<string, unknown>): Promise<Response> {
  const id = uuid(body.id) || crypto.randomUUID();
  const text = clip(body.text, 500);
  const pet = body.pet ? uuid(body.pet) : null;
  const cage = body.cage == null || body.cage === "" ? "" : typeof body.cage === "string" && CAGES.has(body.cage) ? body.cage : null;
  if (!text || cage == null || (body.pet && !pet)) return json({ error: "Write what happened" }, 400);
  try {
    await sql(
      "insert into incidents (id, realm, pet_id, cage, text, created_by) values ($1,$2,$3,$4,$5,$6)",
      [id, gate.realm, pet, cage, text, gate.label],
    );
    return json({ id }, 201);
  } catch (error) {
    return dbError(error, "save");
  }
}

export async function setNotifyPref(gate: Ok, body: Record<string, unknown>): Promise<Response> {
  if (typeof body.on !== "boolean" || !gate.email) return json({ error: "Bad request" }, 400);
  try {
    await sql(
      `insert into staff_prefs (realm, email, notify_bookings) values ($1,$2,$3)
       on conflict (realm, email) do update set notify_bookings = $3`,
      [gate.realm, gate.email, body.on],
    );
    return json({ ok: true });
  } catch (error) {
    return dbError(error, "save");
  }
}

export async function markNoticeRead(gate: Ok, body: Record<string, unknown>): Promise<Response> {
  const key = clip(body.key, 120);
  if (!key || !gate.email) return json({ error: "Bad request" }, 400);
  try {
    await sql(
      `insert into notice_reads (realm, email, notice_key) values ($1,$2,$3)
       on conflict (realm, email, notice_key) do nothing`,
      [gate.realm, gate.email, key],
    );
    return json({ ok: true });
  } catch (error) {
    return dbError(error, "save");
  }
}

async function vapidKeys(): Promise<{ publicKey: string; privateKey: string }> {
  const rows = await sql<{ key: string; value: string }>("select key, value from app_secrets where key in ('vapid_public', 'vapid_private')");
  const found = Object.fromEntries(rows.map((row) => [row.key, row.value]));
  if (found.vapid_public && found.vapid_private) return { publicKey: found.vapid_public, privateKey: found.vapid_private };
  const made = webpush.generateVAPIDKeys();
  await sql("insert into app_secrets (key, value) values ('vapid_public', $1) on conflict (key) do nothing", [made.publicKey]);
  await sql("insert into app_secrets (key, value) values ('vapid_private', $1) on conflict (key) do nothing", [made.privateKey]);
  const again = await sql<{ key: string; value: string }>("select key, value from app_secrets where key in ('vapid_public', 'vapid_private')");
  const saved = Object.fromEntries(again.map((row) => [row.key, row.value]));
  return { publicKey: saved.vapid_public, privateKey: saved.vapid_private };
}

export async function pushPublicKey(): Promise<Response> {
  try {
    const keys = await vapidKeys();
    return json({ key: keys.publicKey });
  } catch (error) {
    return dbError(error, "load");
  }
}

function pushEndpointOk(endpoint: string): boolean {
  let url: URL;
  try {
    url = new URL(endpoint);
  } catch {
    return false;
  }
  if (url.protocol !== "https:" || url.username || url.password || (url.port && url.port !== "443")) return false;
  const host = url.hostname.toLowerCase();
  return host === "fcm.googleapis.com"
    || host === "android.googleapis.com"
    || host === "updates.push.services.mozilla.com"
    || host === "web.push.apple.com"
    || host.endsWith(".push.apple.com")
    || host.endsWith(".notify.windows.com");
}

export async function savePushSub(gate: Ok, body: Record<string, unknown>): Promise<Response> {
  const endpoint = clip(body.endpoint, 500);
  const p256dh = clip(body.p256dh, 200);
  const auth = clip(body.auth, 200);
  if (!endpoint || !p256dh || !auth || !gate.email || !pushEndpointOk(endpoint)) return json({ error: "Bad request" }, 400);
  try {
    await sql(
      `insert into push_subs (realm, email, endpoint, p256dh, auth) values ($1,$2,$3,$4,$5)
       on conflict (realm, endpoint) do update set email = $2, p256dh = $4, auth = $5`,
      [gate.realm, gate.email, endpoint, p256dh, auth],
    );
    return json({ ok: true });
  } catch (error) {
    return dbError(error, "save");
  }
}

export async function notifyNewBooking(realm: string, text: string): Promise<void> {
  try {
    const keys = await vapidKeys();
    webpush.setVapidDetails("mailto:boarding@premierpettravel.com", keys.publicKey, keys.privateKey);
    const subs = await sql<{ email: string; endpoint: string; p256dh: string; auth: string }>(
      `select s.email, s.endpoint, s.p256dh, s.auth from push_subs s
       left join staff_prefs p on p.realm = s.realm and p.email = s.email
       where s.realm = $1 and coalesce(p.notify_bookings, true) = true`,
      [realm],
    );
    await Promise.all(subs.filter((sub) => pushEndpointOk(sub.endpoint)).map((sub) =>
      webpush.sendNotification(
        { endpoint: sub.endpoint, keys: { p256dh: sub.p256dh, auth: sub.auth } },
        JSON.stringify({ title: "New booking", body: text }),
      ).catch(() => undefined),
    ));
  } catch {
    /* a missed push must not undo the booking */
  }
}
