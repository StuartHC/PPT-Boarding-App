import { sql, withTx } from "./db";
import { madridToday, moveFromDay, segsOverlap as nightsSegsOverlap } from "./overlap";
import { loadOffice, notifyNewBooking } from "./office";
import { stayLocked, writeAudit } from "./audit";
import { canCorrect } from "./guard";
import { dbError, json, type Gate } from "./guard";
import {
  CAGES,
  alerts,
  asTime,
  catCage,
  clip,
  phoneOk,
  day,
  kindOf,
  nights,
  optionalDay,
  statusOf,
  tags,
  uuid,
  uuidList,
} from "./validate";

type Ok = Extract<Gate, { ok: true }>;

function textDay(value: unknown): string {
  if (value == null || value === "") return "";
  if (value instanceof Date) {
    const utcMidnight = value.getUTCHours() === 0 && value.getUTCMinutes() === 0 && value.getUTCSeconds() === 0;
    const year = utcMidnight ? value.getUTCFullYear() : value.getFullYear();
    const month = String((utcMidnight ? value.getUTCMonth() : value.getMonth()) + 1).padStart(2, "0");
    const date = String(utcMidnight ? value.getUTCDate() : value.getDate()).padStart(2, "0");
    return `${year}-${month}-${date}`;
  }
  const match = String(value).match(/^(\d{4}-\d{2}-\d{2})/);
  return match ? match[1] : "";
}

function textTime(value: unknown): string {
  if (value == null || value === "") return "";
  if (value instanceof Date) return value.toISOString();
  const parsed = Date.parse(String(value));
  return Number.isFinite(parsed) ? new Date(parsed).toISOString() : "";
}

function textList(value: unknown): string[] {
  return Array.isArray(value) ? value.map((item) => String(item)) : [];
}

function str(value: unknown): string {
  return value == null ? "" : String(value);
}

function sameIds(a: string[], b: string[]): boolean {
  if (a.length !== b.length) return false;
  const left = [...a].sort();
  const right = [...b].sort();
  return left.every((item, index) => item === right[index]);
}

async function recomputeOverlapFlags(realm: string): Promise<void> {
  const rows = await sql<{ id: string; cage: string; cage_segs: unknown; start_date: string; end_date: string; overlap_open: boolean }>(
    "select id, cage, cage_segs, start_date, end_date, overlap_open from bookings where realm = $1 and cancelled_at is null",
    [realm],
  );
  const stays = rows.map((row) => {
    const start = textDay(row.start_date);
    const end = textDay(row.end_date);
    const raw = typeof row.cage_segs === "string" ? JSON.parse(String(row.cage_segs)) : row.cage_segs;
    return { id: row.id, open: !!row.overlap_open, segs: readSegs(raw, start, end, row.cage) || [{ s: start, e: end, cage: row.cage }] };
  });
  for (const stay of stays) {
    const genuine = stays.some((other) => other.id !== stay.id && segsOverlap(stay.segs, other.segs));
    if (genuine === stay.open) continue;
    await sql("update bookings set overlap_open = $1 where id = $2 and realm = $3", [genuine, stay.id, realm]);
  }
}

export async function loadAll(realm: string, email = "", role = "staff"): Promise<Response> {
  try {
    await recomputeOverlapFlags(realm).catch(() => undefined);
    const [families, pets, bookings, observations, kennelCare, careChecks, handover] = await Promise.all([
      sql("select id, name, first_name, surname, phone, emergency_name, emergency_phone, created_by, created_at, updated_by, updated_at from families where realm = $1 order by lower(name), name", [realm]),
      sql("select id, family_id, species, name, breed, size, food, meds, notes, meds_start, meds_end, alerts, alerts_note, photo, age, weight, vaccine_info, vaccine_expiry, vet_name, vet_phone, created_by, created_at, updated_by, updated_at from pets where realm = $1", [realm]),
      sql(
        "select id, family_id, pet_ids, cage, cage_segs, start_date, end_date, grooming_ids, vet_ids, mix_fams, mix_by, mix_at, size_ok, size_ok_by, size_ok_at, checked_in_at, checked_in_by, checked_out_at, checked_out_by, arrive_time, collect_time, price, deposit, balance, cancelled_at, cancelled_by, cancel_reason, created_by, created_at, updated_by, updated_at from bookings where realm = $1 and (end_date >= ((timezone('Europe/Madrid', now()))::date - 400) or cancelled_at >= ((timezone('Europe/Madrid', now()))::date - 400))",
        [realm],
      ),
      sql(
        "select id, pet_id, at, tags, text, kind, issue_id, status, created_by, created_at, updated_by, updated_at from observations where realm = $1 and at >= ((timezone('Europe/Madrid', now()))::date - 400)",
        [realm],
      ),
      sql("select cage, dirty, dirty_at, dirty_by, cleaned_at, cleaned_by, out_of_service, oos_at, oos_by from kennel_care where realm = $1", [realm]),
      sql("select id, day, item, pet_key, cage, note, done_at, done_by from care_checks where realm = $1 and day >= ((timezone('Europe/Madrid', now()))::date - 60) order by day desc, done_at", [realm]),
      sql("select id, day, at, text, created_by, pet_id, cage, priority, actions, ack_by, ack_at from handover_notes where realm = $1 and day >= ((timezone('Europe/Madrid', now()))::date - 60) order by at desc", [realm]),
    ]);
    return json({
      families: families.map((row) => ({
        id: str(row.id),
        name: str(row.name),
        firstName: str(row.first_name),
        surname: str(row.surname),
        phone: str(row.phone),
        emergencyName: str(row.emergency_name),
        emergencyPhone: str(row.emergency_phone),
        by: str(row.created_by),
        cAt: textTime(row.created_at),
        ub: str(row.updated_by),
        uAt: textTime(row.updated_at),
      })),
      pets: pets.map((row) => ({
        id: str(row.id),
        fam: str(row.family_id),
        species: str(row.species),
        name: str(row.name),
        breed: str(row.breed),
        size: str(row.size),
        food: str(row.food),
        meds: str(row.meds),
        notes: str(row.notes),
        medStart: textDay(row.meds_start),
        medEnd: textDay(row.meds_end),
        alerts: textList(row.alerts),
        alertsNote: str(row.alerts_note),
        photo: str(row.photo),
        age: str(row.age),
        weight: str(row.weight),
        vaccineInfo: str(row.vaccine_info),
        vaccineExpiry: textDay(row.vaccine_expiry),
        vetName: str(row.vet_name),
        vetPhone: str(row.vet_phone),
        by: str(row.created_by),
        cAt: textTime(row.created_at),
        ub: str(row.updated_by),
        uAt: textTime(row.updated_at),
      })),
      bookings: bookings.map((row) => ({
        id: str(row.id),
        fam: str(row.family_id),
        pets: textList(row.pet_ids),
        cage: str(row.cage),
        segs: Array.isArray(row.cage_segs) ? row.cage_segs : [],
        start: textDay(row.start_date),
        end: textDay(row.end_date),
        groom: textList(row.grooming_ids),
        vet: textList(row.vet_ids),
        mix: textList(row.mix_fams),
        mixBy: str(row.mix_by),
        mixAt: textTime(row.mix_at),
        sizeOk: !!row.size_ok,
        szBy: str(row.size_ok_by),
        szAt: textTime(row.size_ok_at),
        inAt: textTime(row.checked_in_at),
        inBy: str(row.checked_in_by),
        outAt: textTime(row.checked_out_at),
        outBy: str(row.checked_out_by),
        arriveTime: str(row.arrive_time),
        collectTime: str(row.collect_time),
        price: Number(row.price) || 0,
        deposit: Number(row.deposit) || 0,
        balance: Number(row.balance) || 0,
        cancelledAt: textTime(row.cancelled_at),
        cancelledBy: str(row.cancelled_by),
        cancelReason: str(row.cancel_reason),
        by: str(row.created_by),
        cAt: textTime(row.created_at),
        ub: str(row.updated_by),
        uAt: textTime(row.updated_at),
      })),
      observations: observations.map((row) => ({
        id: str(row.id),
        dog: str(row.pet_id),
        at: textTime(row.at),
        tags: textList(row.tags),
        text: str(row.text),
        kind: str(row.kind) || "note",
        issue: row.issue_id ? str(row.issue_id) : null,
        status: str(row.status),
        by: str(row.created_by),
        cAt: textTime(row.created_at),
        ub: str(row.updated_by),
        uAt: textTime(row.updated_at),
      })),
      kennelCare: kennelCare.map((row) => ({
        cage: str(row.cage),
        dirty: !!row.dirty,
        dirtyAt: textTime(row.dirty_at),
        dirtyBy: str(row.dirty_by),
        cleanAt: textTime(row.cleaned_at),
        cleanBy: str(row.cleaned_by),
        oos: !!row.out_of_service,
        oosAt: textTime(row.oos_at),
        oosBy: str(row.oos_by),
      })),
      careChecks: careChecks.map((row) => ({
        id: str(row.id),
        day: textDay(row.day),
        item: str(row.item),
        pet: str(row.pet_key),
        cage: str(row.cage),
        note: str(row.note),
        at: textTime(row.done_at),
        by: str(row.done_by),
      })),
      handover: handover.map((row) => ({
        id: str(row.id),
        day: textDay(row.day),
        at: textTime(row.at),
        text: str(row.text),
        by: str(row.created_by),
        pet: row.pet_id ? str(row.pet_id) : "",
        cage: str(row.cage),
        priority: str(row.priority) || "normal",
        actions: str(row.actions),
        ackBy: str(row.ack_by),
        ackAt: textTime(row.ack_at),
      })),
      ...(await loadOffice(realm, email)),
      audit: canCorrect(role)
        ? (await sql("select at, who, action, detail, reason from audit_log where realm = $1 order by at desc limit 40", [realm])).map((row) => ({
            at: textTime(row.at),
            who: str(row.who),
            action: str(row.action),
            detail: str(row.detail),
            reason: str(row.reason),
          }))
        : [],
    });
  } catch (error) {
    return dbError(error, "load");
  }
}

const CARE_ITEMS = new Set(["feed_am", "walk_am", "meds", "clean", "walk_pm", "feed_pm", "secure", "water", "observe", "groom"]);
const CARE_PET = new Set(["feed_am", "walk_am", "meds", "feed_pm", "observe", "groom"]);
const CARE_CAGE = new Set(["clean", "water"]);
const HANDOVER_PRI = new Set(["normal", "important", "urgent"]);
const CLOCK = /^([01]\d|2[0-3]):[0-5]\d$/;

function clock(value: unknown): string | null {
  if (value == null || value === "") return "";
  return typeof value === "string" && CLOCK.test(value) ? value : null;
}

export async function setStayPresence(gate: Ok, body: Record<string, unknown>): Promise<Response> {
  const id = uuid(body.id);
  const action = body.action === "in" || body.action === "out" ? body.action : null;
  if (!id || !action) return json({ error: "Bad request" }, 400);
  try {
    const rows = await sql<{ cage: string; checked_in_at: string | null; checked_out_at: string | null }>(
      "select cage, checked_in_at, checked_out_at from bookings where id = $1 and realm = $2",
      [id, gate.realm],
    );
    if (!rows.length) return json({ error: "That stay was not found" }, 404);
    if (action === "in") {
      if (rows[0].checked_out_at) return json({ error: "Already checked out" }, 400);
      await sql(
        "update bookings set checked_in_at = coalesce(checked_in_at, now()), checked_in_by = case when checked_in_at is null then $1 else checked_in_by end, updated_by = $1, updated_at = now() where id = $2 and realm = $3",
        [gate.label, id, gate.realm],
      );
    } else {
      await sql(
        "update bookings set checked_in_at = coalesce(checked_in_at, now()), checked_in_by = case when checked_in_by = '' then $1 else checked_in_by end, checked_out_at = coalesce(checked_out_at, now()), checked_out_by = case when checked_out_at is null then $1 else checked_out_by end, updated_by = $1, updated_at = now() where id = $2 and realm = $3",
        [gate.label, id, gate.realm],
      );
      const still = await sql(
        "select id from bookings where realm = $1 and cage = $2 and checked_out_at is null and start_date <= (timezone('Europe/Madrid', now()))::date and end_date >= (timezone('Europe/Madrid', now()))::date and id <> $3",
        [gate.realm, rows[0].cage, id],
      );
      if (!still.length) {
        await sql(
          `insert into kennel_care (realm, cage, dirty, dirty_at, dirty_by)
           values ($1, $2, true, now(), $3)
           on conflict (realm, cage) do update set dirty = true, dirty_at = now(), dirty_by = $3`,
          [gate.realm, rows[0].cage, gate.label],
        );
      }
    }
    return json({ id });
  } catch (error) {
    return dbError(error, "save");
  }
}

export async function setStayTimes(gate: Ok, body: Record<string, unknown>): Promise<Response> {
  const id = uuid(body.id);
  const arrive = clock(body.arriveTime);
  const collect = clock(body.collectTime);
  if (!id || arrive == null || collect == null) return json({ error: "Check the times" }, 400);
  try {
    const rows = await sql(
      "update bookings set arrive_time = $1, collect_time = $2, updated_by = $3, updated_at = now() where id = $4 and realm = $5 returning id",
      [arrive, collect, gate.label, id, gate.realm],
    );
    return rows.length ? json({ id }) : json({ error: "That stay was not found" }, 404);
  } catch (error) {
    return dbError(error, "save");
  }
}

export async function setKennelService(gate: Ok, body: Record<string, unknown>): Promise<Response> {
  const cage = typeof body.cage === "string" && CAGES.has(body.cage) ? body.cage : null;
  if (!cage || typeof body.oos !== "boolean") return json({ error: "Bad request" }, 400);
  try {
    await sql(
      `insert into kennel_care (realm, cage, dirty, out_of_service, oos_at, oos_by)
       values ($1, $2, false, $3, now(), $4)
       on conflict (realm, cage) do update set out_of_service = $3, oos_at = now(), oos_by = $4`,
      [gate.realm, cage, body.oos, gate.label],
    );
    return json({ cage });
  } catch (error) {
    return dbError(error, "save");
  }
}

export async function markKennelClean(gate: Ok, body: Record<string, unknown>): Promise<Response> {
  const cage = typeof body.cage === "string" && CAGES.has(body.cage) ? body.cage : null;
  if (!cage) return json({ error: "Bad request" }, 400);
  try {
    await sql(
      `insert into kennel_care (realm, cage, dirty, cleaned_at, cleaned_by)
       values ($1, $2, false, now(), $3)
       on conflict (realm, cage) do update set dirty = false, cleaned_at = now(), cleaned_by = $3`,
      [gate.realm, cage, gate.label],
    );
    return json({ cage });
  } catch (error) {
    return dbError(error, "save");
  }
}

export async function setCareCheck(gate: Ok, body: Record<string, unknown>): Promise<Response> {
  const id = uuid(body.id);
  const dayValue = day(body.day);
  const item = typeof body.item === "string" && CARE_ITEMS.has(body.item) ? body.item : null;
  const petKey = body.pet == null || body.pet === "" ? "" : uuid(body.pet);
  const cage = body.cage == null || body.cage === "" ? "" : typeof body.cage === "string" && CAGES.has(body.cage) ? body.cage : null;
  const note = clip(body.note, 200);
  if (!dayValue || !item || typeof body.on !== "boolean" || petKey == null || cage == null || note == null) {
    return json({ error: "Bad request" }, 400);
  }
  if (CARE_PET.has(item) && !petKey) return json({ error: "Choose the animal" }, 400);
  if (CARE_CAGE.has(item) && !cage) return json({ error: "Choose the kennel" }, 400);
  if (item === "secure" && (petKey || cage)) return json({ error: "Bad request" }, 400);
  try {
    if (petKey) {
      const pets = await sql("select id from pets where id = $1 and realm = $2", [petKey, gate.realm]);
      if (!pets.length) return json({ error: "That pet was not found" }, 404);
    }
    if (body.on) {
      if (item === "meds") {
        const already = await sql(
          "select id from care_checks where realm = $1 and day = $2 and item = 'meds' and pet_key = $3",
          [gate.realm, dayValue, petKey],
        );
        if (already.length) return json({ error: "This dose is already recorded for today" }, 409);
      }
      const rowId = id || crypto.randomUUID();
      await sql(
        `insert into care_checks (id, realm, day, item, pet_key, cage, note, done_at, done_by)
         values ($1, $2, $3, $4, $5, $6, $7, now(), $8)
         on conflict (realm, day, item, pet_key, cage) do nothing`,
        [rowId, gate.realm, dayValue, item, petKey, cage, note, gate.label],
      );
    } else {
      await sql(
        "delete from care_checks where realm = $1 and day = $2 and item = $3 and pet_key = $4 and cage = $5",
        [gate.realm, dayValue, item, petKey, cage],
      );
    }
    return json({ ok: true });
  } catch (error) {
    return dbError(error, "save");
  }
}

export async function addHandover(gate: Ok, body: Record<string, unknown>): Promise<Response> {
  const id = uuid(body.id);
  const dayValue = day(body.day);
  const text = clip(body.text, 800);
  const actions = clip(body.actions, 400);
  const priority = typeof body.priority === "string" && HANDOVER_PRI.has(body.priority) ? body.priority : "normal";
  const petId = body.pet == null || body.pet === "" ? null : uuid(body.pet);
  const cage = body.cage == null || body.cage === "" ? "" : typeof body.cage === "string" && CAGES.has(body.cage) ? body.cage : null;
  if (!id || !dayValue || text == null || !text || actions == null || petId === null && body.pet || cage == null) {
    return json({ error: "Write a note" }, 400);
  }
  try {
    if (petId) {
      const pets = await sql("select id from pets where id = $1 and realm = $2", [petId, gate.realm]);
      if (!pets.length) return json({ error: "That pet was not found" }, 404);
    }
    await sql(
      `insert into handover_notes (id, realm, day, at, text, created_by, pet_id, cage, priority, actions)
       values ($1, $2, $3, now(), $4, $5, $6, $7, $8, $9)`,
      [id, gate.realm, dayValue, text, gate.label, petId, cage, priority, actions],
    );
    return json({ id }, 201);
  } catch (error) {
    return dbError(error, "save");
  }
}

export async function ackHandover(gate: Ok, body: Record<string, unknown>): Promise<Response> {
  const id = uuid(body.id);
  if (!id) return json({ error: "Bad request" }, 400);
  try {
    const rows = await sql<{ created_by: string; ack_by: string }>(
      "select created_by, ack_by from handover_notes where id = $1 and realm = $2",
      [id, gate.realm],
    );
    if (!rows.length) return json({ error: "That note was not found" }, 404);
    if (rows[0].ack_by) return json({ id });
    if (rows[0].created_by && rows[0].created_by === gate.label) {
      return json({ error: "Another staff member needs to acknowledge this note" }, 400);
    }
    await sql(
      "update handover_notes set ack_by = $1, ack_at = now() where id = $2 and realm = $3 and ack_by = ''",
      [gate.label, id, gate.realm],
    );
    return json({ id });
  } catch (error) {
    return dbError(error, "save");
  }
}

export async function setPetPhoto(gate: Ok, body: Record<string, unknown>): Promise<Response> {
  const id = uuid(body.id);
  const photo = typeof body.photo === "string" ? body.photo : null;
  if (!id || photo == null) return json({ error: "Bad request" }, 400);
  if (photo && (!/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(photo) || photo.length > 120_000)) {
    return json({ error: "That photo is too large" }, 400);
  }
  try {
    const rows = await sql(
      "update pets set photo = $1, updated_by = $2, updated_at = now() where id = $3 and realm = $4 returning id",
      [photo, gate.label, id, gate.realm],
    );
    return rows.length ? json({ id }) : json({ error: "That pet was not found" }, 404);
  } catch (error) {
    return dbError(error, "save");
  }
}

async function familyInRealm(id: string, realm: string): Promise<boolean> {
  const rows = await sql("select id from families where id = $1 and realm = $2", [id, realm]);
  return rows.length === 1;
}

function familyExtras(body: Record<string, unknown>) {
  const emergencyName = clip(body.emergencyName, 80);
  const emergencyPhone = clip(body.emergencyPhone, 40);
  if (emergencyName == null || emergencyPhone == null) return null;
  return { emergencyName, emergencyPhone };
}

function familyNames(body: Record<string, unknown>) {
  const firstName = clip(body.firstName, 40);
  const surname = clip(body.surname, 40);
  const given = clip(body.name, 80);
  if (firstName == null || surname == null || given == null) return null;
  if (!firstName || !surname) return null;
  return { firstName, surname, name: `${firstName} ${surname}` };
}

export async function createFamily(gate: Ok, body: Record<string, unknown>): Promise<Response> {
  const id = uuid(body.id);
  const names = familyNames(body);
  const phone = clip(body.phone, 40);
  const extra = familyExtras(body);
  if (!id || !names || phone == null || !phoneOk(phone) || !extra) return json({ error: "Check the name and phone" }, 400);
  try {
    const rows = await sql(
      "insert into families (id, realm, name, first_name, surname, phone, emergency_name, emergency_phone, created_by) values ($1, $2, $3, $4, $5, $6, $7, $8, $9) returning id",
      [id, gate.realm, names.name, names.firstName, names.surname, phone, extra.emergencyName, extra.emergencyPhone, gate.label],
    );
    return rows.length ? json({ id: rows[0].id }, 201) : json({ error: "Could not save" }, 500);
  } catch (error) {
    return dbError(error, "save");
  }
}

export async function updateFamily(gate: Ok, body: Record<string, unknown>): Promise<Response> {
  const id = uuid(body.id);
  const names = familyNames(body);
  const phone = clip(body.phone, 40);
  const extra = familyExtras(body);
  if (!id || !names || phone == null || !phoneOk(phone) || !extra) return json({ error: "Check the name and phone" }, 400);
  try {
    const rows = await sql(
      "update families set name = $1, first_name = $2, surname = $3, phone = $4, emergency_name = $5, emergency_phone = $6, updated_by = $7, updated_at = now() where id = $8 and realm = $9 returning id",
      [names.name, names.firstName, names.surname, phone, extra.emergencyName, extra.emergencyPhone, gate.label, id, gate.realm],
    );
    return rows.length ? json({ id }) : json({ error: "That client was not found" }, 404);
  } catch (error) {
    return dbError(error, "save");
  }
}

export async function removeFamily(gate: Ok, body: Record<string, unknown>): Promise<Response> {
  const id = uuid(body.id);
  if (!id) return json({ error: "Bad request" }, 400);
  if (!canCorrect(gate.role)) return json({ error: "Only a manager or admin can delete a client" }, 403);
  try {
    const rows = await sql<{ name: string }>("delete from families where id = $1 and realm = $2 returning name", [id, gate.realm]);
    if (rows.length) await writeAudit(gate, "client-delete", rows[0].name || id);
    return rows.length ? new Response(null, { status: 204, headers: { "cache-control": "private, no-store" } }) : json({ error: "That client was not found" }, 404);
  } catch (error) {
    return dbError(error, "save");
  }
}

function petFields(body: Record<string, unknown>, species: "dog" | "cat") {
  const name = clip(body.name, 80);
  const breed = clip(body.breed, 80);
  const food = clip(body.food, 200);
  const meds = clip(body.meds, 200);
  const notes = clip(body.notes, 1000);
  const alertsNote = clip(body.alertsNote, 300);
  const medStart = optionalDay(body.medStart);
  const medEnd = optionalDay(body.medEnd);
  const petAlerts = alerts(body.alerts);
  if (name == null || !name || breed == null || food == null || meds == null || notes == null || alertsNote == null) return null;
  if (medStart == null || medEnd == null || petAlerts == null) return null;
  if (medStart && medEnd && medEnd < medStart) return null;
  const size = species === "cat" ? "C" : body.size;
  if (species === "dog" && !["P", "M", "G", "XG"].includes(String(size))) return null;
  const cleanAlerts = species === "cat" ? petAlerts.filter((item) => item !== "nomix") : petAlerts;
  const age = clip(body.age, 40);
  const weight = clip(body.weight, 40);
  const vaccineInfo = clip(body.vaccineInfo, 300);
  const vaccineExpiry = optionalDay(body.vaccineExpiry);
  const vetName = clip(body.vetName, 80);
  const vetPhone = clip(body.vetPhone, 40);
  if (age == null || weight == null || vaccineInfo == null || vaccineExpiry == null || vetName == null || vetPhone == null) return null;
  return {
    name,
    breed,
    size: String(size),
    food,
    meds,
    notes,
    alertsNote,
    medStart: medStart || null,
    medEnd: medEnd || null,
    alerts: cleanAlerts,
    age,
    weight,
    vaccineInfo,
    vaccineExpiry: vaccineExpiry || null,
    vetName,
    vetPhone,
  };
}

export async function createPet(gate: Ok, body: Record<string, unknown>): Promise<Response> {
  const id = uuid(body.id);
  const familyId = uuid(body.fam);
  const species = body.species === "dog" || body.species === "cat" ? body.species : null;
  if (!id || !familyId || !species) return json({ error: "Bad request" }, 400);
  const fields = petFields(body, species);
  if (!fields) return json({ error: "Check the pet" }, 400);
  try {
    if (!(await familyInRealm(familyId, gate.realm))) return json({ error: "That client was not found" }, 404);
    const rows = await sql(
      `insert into pets (id, realm, family_id, species, name, breed, size, food, meds, notes, meds_start, meds_end, alerts, alerts_note, age, weight, vaccine_info, vaccine_expiry, vet_name, vet_phone, created_by)
       values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13::text[],$14,$15,$16,$17,$18,$19,$20,$21) returning id`,
      [id, gate.realm, familyId, species, fields.name, fields.breed, fields.size, fields.food, fields.meds, fields.notes, fields.medStart, fields.medEnd, fields.alerts, fields.alertsNote, fields.age, fields.weight, fields.vaccineInfo, fields.vaccineExpiry, fields.vetName, fields.vetPhone, gate.label],
    );
    return rows.length ? json({ id }, 201) : json({ error: "Could not save" }, 500);
  } catch (error) {
    return dbError(error, "save");
  }
}

export async function removePet(gate: Ok, body: Record<string, unknown>): Promise<Response> {
  const id = uuid(body.id);
  if (!id) return json({ error: "Bad request" }, 400);
  try {
    const used = await sql(
      "select id from bookings where realm = $1 and $2 = any(pet_ids) and cancelled_at is null limit 1",
      [gate.realm, id],
    );
    if (used.length) return json({ error: "That pet is on a stay" }, 409);
    const rows = await sql("delete from pets where id = $1 and realm = $2 returning id", [id, gate.realm]);
    if (rows.length) await writeAudit(gate, "pet-remove", id);
    return rows.length ? new Response(null, { status: 204, headers: { "cache-control": "private, no-store" } }) : json({ error: "That pet was not found" }, 404);
  } catch (error) {
    return dbError(error, "save");
  }
}

export async function updatePet(gate: Ok, body: Record<string, unknown>): Promise<Response> {
  const id = uuid(body.id);
  if (!id) return json({ error: "Bad request" }, 400);
  try {
    const existing = await sql<{ species: string }>("select species from pets where id = $1 and realm = $2", [id, gate.realm]);
    if (!existing.length) return json({ error: "That pet was not found" }, 404);
    const species = existing[0].species === "cat" ? "cat" : "dog";
    const fields = petFields(body, species);
    if (!fields) return json({ error: "Check the pet" }, 400);
    const before = await sql<{ food: string; meds: string; notes: string; alerts: string[] | null; alerts_note: string }>(
      "select food, meds, notes, alerts, alerts_note from pets where id = $1 and realm = $2",
      [id, gate.realm],
    );
    const rows = await sql(
      `update pets set name=$1, breed=$2, size=$3, food=$4, meds=$5, notes=$6, meds_start=$7, meds_end=$8, alerts=$9::text[], alerts_note=$10,
        age=$11, weight=$12, vaccine_info=$13, vaccine_expiry=$14, vet_name=$15, vet_phone=$16, updated_by=$17, updated_at=now()
       where id=$18 and realm=$19 returning id`,
      [fields.name, fields.breed, fields.size, fields.food, fields.meds, fields.notes, fields.medStart, fields.medEnd, fields.alerts, fields.alertsNote, fields.age, fields.weight, fields.vaccineInfo, fields.vaccineExpiry, fields.vetName, fields.vetPhone, gate.label, id, gate.realm],
    );
    if (rows.length && before[0]) {
      const prev = before[0];
      const alertsChanged = JSON.stringify(prev.alerts || []) !== JSON.stringify(fields.alerts) || str(prev.alerts_note) !== fields.alertsNote;
      if (str(prev.food) !== fields.food || str(prev.meds) !== fields.meds || str(prev.notes) !== fields.notes || alertsChanged) {
        await writeAudit(gate, "pet-care", `${fields.name}: food, medication, notes or alerts`);
      }
    }
    return rows.length ? json({ id }) : json({ error: "That pet was not found" }, 404);
  } catch (error) {
    return dbError(error, "save");
  }
}

async function stayBlocked(
  realm: string,
  cage: string,
  start: string,
  end: string,
  familyId: string,
  petIds: string[],
  mix: string[],
  exclude: string | null,
): Promise<string | null> {
  const down = await sql<{ out_of_service: boolean }>(
    "select out_of_service from kennel_care where realm = $1 and cage = $2",
    [realm, cage],
  );
  if (down[0]?.out_of_service) return "That kennel is out of service";
  const busy = await sql<{ id: string; family_id: string; mix_fams: string[] | null; cage: string; cage_segs: unknown; start_date: string; end_date: string }>(
    `select id, family_id, mix_fams, cage, cage_segs, start_date, end_date from bookings
     where realm = $1 and start_date < $2::date and end_date > $3::date
       and cancelled_at is null
       and ($4::uuid is null or id <> $4::uuid)`,
    [realm, end, start, exclude],
  );
  const want = [{ s: start, e: end, cage }];
  for (const row of busy) {
    const startDay = textDay(row.start_date);
    const endDay = textDay(row.end_date);
    const rawSegs = typeof row.cage_segs === "string" ? JSON.parse(row.cage_segs) : row.cage_segs;
    const theirsSegs = readSegs(rawSegs, startDay, endDay, row.cage) || [{ s: startDay, e: endDay, cage: row.cage }];
    if (!segsOverlap(want, theirsSegs)) continue;
    if (row.family_id === familyId) continue;
    const theirs = textList(row.mix_fams);
    if (mix.includes(row.family_id) || theirs.includes(familyId)) continue;
    return "That kennel is already booked those nights";
  }
  if (petIds.length) {
    const clash = await sql(
      `select id from bookings
       where realm = $1 and pet_ids && $2::uuid[] and start_date < $3::date and end_date > $4::date
         and cancelled_at is null
         and ($5::uuid is null or id <> $5::uuid)
       limit 1`,
      [realm, petIds, end, start, exclude],
    );
    if (clash.length) return "One of these pets already has a stay on those dates";
  }
  return null;
}

async function petsOfFamily(ids: string[], familyId: string, realm: string): Promise<{ id: string; species: string }[]> {
  if (!ids.length) return [];
  return sql<{ id: string; species: string }>(
    "select id, species from pets where realm = $1 and family_id = $2 and id = any($3::uuid[])",
    [realm, familyId, ids],
  );
}

function subset(list: string[], allowed: string[]): boolean {
  const have = new Set(allowed);
  return list.every((id) => have.has(id));
}

export async function createBooking(gate: Ok, body: Record<string, unknown>): Promise<Response> {
  const id = uuid(body.id);
  const familyId = uuid(body.fam);
  const petIds = uuidList(body.pets, 6);
  const cage = typeof body.cage === "string" && CAGES.has(body.cage) ? body.cage : null;
  const start = day(body.start);
  const end = day(body.end);
  const groom = uuidList(body.groom, 6);
  const vet = uuidList(body.vet, 6);
  const mix = uuidList(body.mix, 12);
  if (!id || !familyId || !petIds || petIds.length < 1 || !cage || !start || !end || !groom || !vet || !mix) {
    return json({ error: "Check the stay" }, 400);
  }
  if (typeof body.sizeOk !== "boolean") return json({ error: "Check the stay" }, 400);
  const span = nights(start, end);
  if (span < 1 || span > 400) return json({ error: "Check the dates" }, 400);
  const cats = catCage(cage);
  if (cats && groom.length) return json({ error: "Cats are not booked for grooming" }, 400);
  try {
    if (!(await familyInRealm(familyId, gate.realm))) return json({ error: "That client was not found" }, 404);
    const pets = await petsOfFamily(petIds, familyId, gate.realm);
    if (pets.length !== petIds.length) return json({ error: "Those pets are not on this client" }, 400);
    if (pets.some((pet) => (pet.species === "cat") !== cats)) return json({ error: "That kennel does not take these animals" }, 400);
    if (!subset(groom, petIds) || !subset(vet, petIds)) return json({ error: "Check the extras" }, 400);
    const others = mix.filter((item) => item !== familyId);
    const blocked = await stayBlocked(gate.realm, cage, start, end, familyId, petIds, others, null);
    if (blocked) return json({ error: blocked }, 409);
    if (others.length) {
      const found = await sql("select id from families where realm = $1 and id = any($2::uuid[])", [gate.realm, others]);
      if (found.length !== others.length) return json({ error: "Check who shares the kennel" }, 400);
    }
    const sizeOk = body.sizeOk && !cats && !cage.startsWith("R1-");
    const rows = await sql(
      `insert into bookings (id, realm, family_id, pet_ids, cage, start_date, end_date, grooming_ids, vet_ids, mix_fams, mix_by, mix_at, size_ok, size_ok_by, size_ok_at, created_by)
       values ($1,$2,$3,$4::uuid[],$5,$6,$7,$8::uuid[],$9::uuid[],$10::uuid[],$11,$12,$13,$14,$15,$16) returning id`,
      [
        id, gate.realm, familyId, petIds, cage, start, end, groom, vet, others,
        others.length ? gate.label : "",
        others.length ? new Date().toISOString() : null,
        sizeOk,
        sizeOk ? gate.label : "",
        sizeOk ? new Date().toISOString() : null,
        gate.label,
      ],
    );
    if (rows.length) {
      await notifyNewBooking(gate.realm, `${start} to ${end}`);
      await writeAudit(gate, "booking-create", `${cage} ${start} to ${end}`);
    }
    return rows.length ? json({ id }, 201) : json({ error: "Could not save" }, 500);
  } catch (error) {
    return dbError(error, "save");
  }
}

export async function updateBooking(gate: Ok, body: Record<string, unknown>): Promise<Response> {
  const id = uuid(body.id);
  const cage = typeof body.cage === "string" && CAGES.has(body.cage) ? body.cage : null;
  const start = day(body.start);
  const end = day(body.end);
  const groom = uuidList(body.groom, 6);
  const vet = uuidList(body.vet, 6);
  const mix = uuidList(body.mix, 12);
  if (!id || !cage || !start || !end || !groom || !vet || !mix || typeof body.sizeOk !== "boolean") {
    return json({ error: "Check the stay" }, 400);
  }
  const span = nights(start, end);
  if (span < 1 || span > 400) return json({ error: "Check the dates" }, 400);
  try {
    const existing = await sql<{
      family_id: string;
      pet_ids: string[];
      mix_fams: string[] | null;
      mix_by: string;
      mix_at: string | null;
      size_ok: boolean;
      size_ok_by: string;
      size_ok_at: string | null;
    }>(
      "select family_id, pet_ids, mix_fams, mix_by, mix_at, size_ok, size_ok_by, size_ok_at from bookings where id = $1 and realm = $2",
      [id, gate.realm],
    );
    if (!existing.length) return json({ error: "That stay was not found" }, 404);
    const locked = await stayLocked(gate.realm, id);
    const reason = clip(body.reason, 200) || "";
    if (locked && !canCorrect(gate.role)) return json({ error: "Completed stays are read-only" }, 403);
    if (locked && !reason) return json({ error: "Write a reason for this correction" }, 400);
    const row = existing[0];
    const petIds = textList(row.pet_ids);
    const cats = catCage(cage);
    if (cats && groom.length) return json({ error: "Cats are not booked for grooming" }, 400);
    if (!subset(groom, petIds) || !subset(vet, petIds)) return json({ error: "Check the extras" }, 400);
    const pets = await petsOfFamily(petIds, row.family_id, gate.realm);
    if (pets.some((pet) => (pet.species === "cat") !== cats)) return json({ error: "That kennel does not take these animals" }, 400);
    const others = mix.filter((item) => item !== row.family_id);
    if (others.length) {
      const found = await sql("select id from families where realm = $1 and id = any($2::uuid[])", [gate.realm, others]);
      if (found.length !== others.length) return json({ error: "Check who shares the kennel" }, 400);
    }
    const blocked = await stayBlocked(gate.realm, cage, start, end, row.family_id, petIds, others, id);
    if (blocked) return json({ error: blocked }, 409);
    const previousMix = textList(row.mix_fams);
    const mixSame = sameIds(previousMix, others);
    const sizeOk = body.sizeOk && !cats && !cage.startsWith("R1-");
    const sizeSame = !!row.size_ok === sizeOk;
    const rows = await sql(
      `update bookings set cage=$1, start_date=$2, end_date=$3, grooming_ids=$4::uuid[], vet_ids=$5::uuid[],
        mix_fams=$6::uuid[], mix_by=$7, mix_at=$8, size_ok=$9, size_ok_by=$10, size_ok_at=$11, updated_by=$12, updated_at=now(),
        cage_segs=case when cage=$1 and start_date=$2::date and end_date=$3::date then cage_segs else '[]'::jsonb end
       where id=$13 and realm=$14 returning id`,
      [
        cage, start, end, groom, vet, others,
        others.length ? (mixSame ? row.mix_by || gate.label : gate.label) : "",
        others.length ? (mixSame ? row.mix_at : new Date().toISOString()) : null,
        sizeOk,
        sizeOk ? (sizeSame ? row.size_ok_by || gate.label : gate.label) : "",
        sizeOk ? (sizeSame ? row.size_ok_at : new Date().toISOString()) : null,
        gate.label, id, gate.realm,
      ],
    );
    if (rows.length) await writeAudit(gate, locked ? "booking-correct" : "booking-update", `${cage} ${start} to ${end}`, reason);
    return rows.length ? json({ id }) : json({ error: "That stay was not found" }, 404);
  } catch (error) {
    return dbError(error, "save");
  }
}

type Seg = { s: string; e: string; cage: string };

function readSegs(raw: unknown, start: string, end: string, cage: string): Seg[] | null {
  if (raw == null || (Array.isArray(raw) && raw.length === 0)) return [{ s: start, e: end, cage }];
  if (!Array.isArray(raw) || raw.length > 40) return null;
  const segs: Seg[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object") return null;
    const row = item as Record<string, unknown>;
    const s = day(row.s);
    const e = day(row.e);
    const kennel = typeof row.cage === "string" && CAGES.has(row.cage) ? row.cage : null;
    if (!s || !e || !kennel || e <= s) return null;
    segs.push({ s, e, cage: kennel });
  }
  segs.sort((a, b) => (a.s < b.s ? -1 : 1));
  if (segs[0].s !== start || segs[segs.length - 1].e !== end) return null;
  for (let i = 1; i < segs.length; i++) if (segs[i].s !== segs[i - 1].e) return null;
  return segs;
}

function splitSegs(segs: Seg[], from: string, to: string, cage: string): Seg[] {
  const out: Seg[] = [];
  for (const seg of segs) {
    if (seg.e <= from || seg.s >= to) {
      out.push(seg);
      continue;
    }
    if (seg.s < from) out.push({ s: seg.s, e: from, cage: seg.cage });
    out.push({ s: seg.s < from ? from : seg.s, e: seg.e > to ? to : seg.e, cage });
    if (seg.e > to) out.push({ s: to, e: seg.e, cage: seg.cage });
  }
  const merged: Seg[] = [];
  for (const seg of out) {
    const last = merged[merged.length - 1];
    if (last && last.cage === seg.cage && last.e === seg.s) last.e = seg.e;
    else merged.push({ ...seg });
  }
  return merged;
}

function segsOverlap(a: Seg[], b: Seg[]): boolean {
  return nightsSegsOverlap(a, b, madridToday());
}

export async function moveKennel(gate: Ok, body: Record<string, unknown>): Promise<Response> {
  const id = uuid(body.id);
  if (!id) return json({ error: "Bad request" }, 400);
  try {
    const rows = await sql<{ cage: string; cage_segs: unknown; start_date: string; end_date: string; pet_ids: string[]; family_id: string }>(
      "select cage, cage_segs, start_date, end_date, pet_ids, family_id from bookings where id = $1 and realm = $2 and cancelled_at is null",
      [id, gate.realm],
    );
    if (!rows.length) return json({ error: "That stay was not found" }, 404);
    const locked = await stayLocked(gate.realm, id);
    const reason = clip(body.reason, 200) || "";
    if (locked && !canCorrect(gate.role)) return json({ error: "Completed stays are read-only" }, 403);
    if (locked && !reason) return json({ error: "Write a reason for this correction" }, 400);
    const start = textDay(rows[0].start_date);
    const end = textDay(rows[0].end_date);
    const rawSegs = typeof rows[0].cage_segs === "string" ? JSON.parse(rows[0].cage_segs) : rows[0].cage_segs;
    const current = readSegs(rawSegs, start, end, rows[0].cage);
    if (!current) return json({ error: "Check the stay" }, 400);
    let next: Seg[] | null = null;
    if (Array.isArray(body.segs)) next = readSegs(body.segs, start, end, rows[0].cage);
    else {
      const cage = typeof body.cage === "string" && CAGES.has(body.cage) ? body.cage : null;
      const asked = body.from == null || body.from === "" ? start : day(body.from);
      const from = asked ? moveFromDay(start, asked, madridToday()) : null;
      const to = body.to == null || body.to === "" ? end : day(body.to);
      if (!cage || !from || !to || from < start || to > end || to <= from) return json({ error: "Check the kennel and dates" }, 400);
      next = splitSegs(current, from, to, cage);
    }
    if (!next) return json({ error: "Check the kennel and dates" }, 400);
    const petIds = textList(rows[0].pet_ids);
    for (const seg of next) {
      const cats = catCage(seg.cage);
      const pets = await petsOfFamily(petIds, rows[0].family_id, gate.realm);
      if (pets.some((pet) => (pet.species === "cat") !== cats)) return json({ error: "That kennel does not take these animals" }, 400);
      const down = await sql<{ out_of_service: boolean }>("select out_of_service from kennel_care where realm = $1 and cage = $2", [gate.realm, seg.cage]);
      if (down[0]?.out_of_service) return json({ error: "That kennel is out of service" }, 409);
    }
    const others = await sql<{ id: string; cage: string; cage_segs: unknown; start_date: string; end_date: string }>(
      "select id, cage, cage_segs, start_date, end_date from bookings where realm = $1 and cancelled_at is null and id <> $2 and start_date < $3::date and end_date > $4::date",
      [gate.realm, id, end, start],
    );
    const overlap = others.some((row) => {
      const theirs = readSegs(typeof row.cage_segs === "string" ? JSON.parse(row.cage_segs) : row.cage_segs, textDay(row.start_date), textDay(row.end_date), row.cage);
      return !!theirs && segsOverlap(next, theirs);
    });
    if (overlap && body.overlapOk !== true) return json({ error: "overlap", overlap: true }, 409);
    const primary = next[0].cage;
    await sql(
      "update bookings set cage = $1, cage_segs = $2::jsonb, updated_by = $3, updated_at = now() where id = $4 and realm = $5",
      [primary, JSON.stringify(next), gate.label, id, gate.realm],
    );
    const fromCage = current.map((seg) => `${seg.cage} ${seg.s}–${seg.e}`).join(", ");
    const toCage = next.map((seg) => `${seg.cage} ${seg.s}–${seg.e}`).join(", ");
    await writeAudit(gate, "kennel-move", `${fromCage} → ${toCage} · overlap ${overlap ? "yes" : "no"}`, reason);
    return json({ id, cage: primary, segs: next, overlap });
  } catch (error) {
    return dbError(error, "save");
  }
}

export async function saveKennelPlan(gate: Ok, body: Record<string, unknown>): Promise<Response> {
  const moves = Array.isArray(body.moves) ? body.moves : null;
  if (!moves || !moves.length || moves.length > 40) return json({ error: "Check the kennel moves" }, 400);
  try {
    const prepared: { id: string; next: Seg[]; stamp: string; from: string; reason: string }[] = [];
    for (const item of moves) {
      if (!item || typeof item !== "object") return json({ error: "Check the kennel moves" }, 400);
      const row = item as Record<string, unknown>;
      const id = uuid(row.id);
      if (!id) return json({ error: "Check the kennel moves" }, 400);
      const found = await sql<{ cage: string; cage_segs: unknown; start_date: string; end_date: string; pet_ids: string[]; family_id: string; updated_at: string | null }>(
        "select cage, cage_segs, start_date, end_date, pet_ids, family_id, updated_at from bookings where id = $1 and realm = $2 and cancelled_at is null",
        [id, gate.realm],
      );
      if (!found.length) return json({ error: "That stay was not found" }, 404);
      const locked = await stayLocked(gate.realm, id);
      const reason = clip(row.reason, 200) || "";
      if (locked && !canCorrect(gate.role)) return json({ error: "Completed stays are read-only" }, 403);
      if (locked && !reason) return json({ error: "Write a reason for this correction" }, 400);
      const stamp = textTime(found[0].updated_at);
      const sent = typeof row.updatedAt === "string" ? row.updatedAt : "";
      if (stamp !== sent) return json({ error: "Something changed while you were planning. Reload and try again." }, 409);
      const start = textDay(found[0].start_date);
      const end = textDay(found[0].end_date);
      const next = readSegs(row.segs, start, end, found[0].cage);
      if (!next) return json({ error: "Check the kennel and dates" }, 400);
      const petIds = textList(found[0].pet_ids);
      for (const seg of next) {
        const cats = catCage(seg.cage);
        const pets = await petsOfFamily(petIds, found[0].family_id, gate.realm);
        if (pets.some((pet) => (pet.species === "cat") !== cats)) return json({ error: "That kennel does not take these animals" }, 400);
        const down = await sql<{ out_of_service: boolean }>("select out_of_service from kennel_care where realm = $1 and cage = $2", [gate.realm, seg.cage]);
        if (down[0]?.out_of_service) return json({ error: "That kennel is out of service" }, 409);
      }
      const current = readSegs(typeof found[0].cage_segs === "string" ? JSON.parse(found[0].cage_segs) : found[0].cage_segs, start, end, found[0].cage);
      prepared.push({
        id,
        next,
        stamp,
        reason,
        from: (current || []).map((seg) => `${seg.cage} ${seg.s}–${seg.e}`).join(", "),
      });
    }
    await withTx(async (query) => {
      for (const move of prepared) {
        const rows = await query<{ updated_at: string | null }>(
          "select updated_at from bookings where id = $1 and realm = $2 and cancelled_at is null for update",
          [move.id, gate.realm],
        );
        if (!rows.length || textTime(rows[0].updated_at) !== move.stamp) throw new Error("stale-plan");
        await query(
          "update bookings set cage = $1, cage_segs = $2::jsonb, updated_by = $3, updated_at = now() where id = $4 and realm = $5",
          [move.next[0].cage, JSON.stringify(move.next), gate.label, move.id, gate.realm],
        );
      }
      const live = await query<{ id: string; cage: string; cage_segs: unknown; start_date: string; end_date: string }>(
        "select id, cage, cage_segs, start_date, end_date from bookings where realm = $1 and cancelled_at is null",
        [gate.realm],
      );
      const parsed = live.map((row) => ({
        id: row.id,
        segs: readSegs(typeof row.cage_segs === "string" ? JSON.parse(String(row.cage_segs)) : row.cage_segs, textDay(row.start_date), textDay(row.end_date), row.cage),
      }));
      for (let i = 0; i < parsed.length; i++) {
        for (let j = i + 1; j < parsed.length; j++) {
          if (parsed[i].segs && parsed[j].segs && segsOverlap(parsed[i].segs!, parsed[j].segs!)) throw new Error("plan-overlap");
        }
      }
    });
    for (const move of prepared) {
      await writeAudit(gate, "kennel-move", `${move.from} → ${move.next.map((seg) => `${seg.cage} ${seg.s}–${seg.e}`).join(", ")} · overlap no`, move.reason);
    }
    return json({ ok: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    if (message === "stale-plan") return json({ error: "Something changed while you were planning. Reload and try again." }, 409);
    if (message === "plan-overlap") return json({ error: "These kennel moves still overlap. Move one dog before saving." }, 409);
    return dbError(error, "save");
  }
}

export async function removeBooking(gate: Ok, body: Record<string, unknown>): Promise<Response> {
  const id = uuid(body.id);
  if (!id) return json({ error: "Bad request" }, 400);
  try {
    const reason = clip(body.reason, 200) || "";
    const locked = await stayLocked(gate.realm, id);
    if (locked && !canCorrect(gate.role)) return json({ error: "Completed stays are read-only" }, 403);
    if (locked && !reason) return json({ error: "Write a reason for this correction" }, 400);
    const rows = await sql(
      "update bookings set cancelled_at = coalesce(cancelled_at, now()), cancelled_by = case when cancelled_at is null then $1 else cancelled_by end, cancel_reason = case when cancel_reason = '' then $2 else cancel_reason end, updated_by = $1, updated_at = now() where id = $3 and realm = $4 returning id",
      [gate.label, reason, id, gate.realm],
    );
    if (rows.length) await writeAudit(gate, "booking-cancel", id, reason);
    return rows.length ? new Response(null, { status: 204, headers: { "cache-control": "private, no-store" } }) : json({ error: "That stay was not found" }, 404);
  } catch (error) {
    return dbError(error, "save");
  }
}

export async function createObservation(gate: Ok, body: Record<string, unknown>): Promise<Response> {
  const id = uuid(body.id);
  const petId = uuid(body.dog);
  const text = clip(body.text, 300);
  const obsTags = tags(body.tags);
  const kind = kindOf(body.kind);
  const status = statusOf(body.status);
  const issue = body.issue == null || body.issue === "" ? null : uuid(body.issue);
  if (!id || !petId || text == null || !obsTags || !kind || status == null) return json({ error: "Check the note" }, 400);
  if ((kind === "check" || kind === "done") && !issue) return json({ error: "Check the note" }, 400);
  if ((kind === "note" || kind === "problem") && issue) return json({ error: "Check the note" }, 400);
  if (kind !== "check" && status) return json({ error: "Check the note" }, 400);
  if (!text && !obsTags.length && kind !== "check" && kind !== "done") return json({ error: "Check the note" }, 400);
  try {
    const pets = await sql("select id from pets where id = $1 and realm = $2", [petId, gate.realm]);
    if (!pets.length) return json({ error: "That pet was not found" }, 404);
    if (issue) {
      const parent = await sql(
        "select id from observations where id = $1 and realm = $2 and pet_id = $3 and kind = 'problem'",
        [issue, gate.realm, petId],
      );
      if (!parent.length) return json({ error: "That note was not found" }, 404);
    }
    const rows = await sql(
      `insert into observations (id, realm, pet_id, at, tags, text, kind, issue_id, status, created_by)
       values ($1,$2,$3,$4,$5::text[],$6,$7,$8,$9,$10) returning id`,
      [id, gate.realm, petId, asTime(body.at), obsTags, text, kind, issue, kind === "check" ? status : "", gate.label],
    );
    return rows.length ? json({ id }, 201) : json({ error: "Could not save" }, 500);
  } catch (error) {
    return dbError(error, "save");
  }
}

export async function removeObservation(gate: Ok, body: Record<string, unknown>): Promise<Response> {
  const id = uuid(body.id);
  if (!id) return json({ error: "Bad request" }, 400);
  try {
    const rows = await sql(
      "delete from observations where realm = $1 and (id = $2 or issue_id = $2) returning id",
      [gate.realm, id],
    );
    return rows.length ? new Response(null, { status: 204, headers: { "cache-control": "private, no-store" } }) : json({ error: "That note was not found" }, 404);
  } catch (error) {
    return dbError(error, "save");
  }
}
