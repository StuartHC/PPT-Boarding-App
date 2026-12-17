import { sql } from "./db";
import { dbError, json, type Gate } from "./guard";
import {
  CAGES,
  alerts,
  asTime,
  catCage,
  clip,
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
    const year = value.getUTCFullYear();
    const month = String(value.getUTCMonth() + 1).padStart(2, "0");
    const date = String(value.getUTCDate()).padStart(2, "0");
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

export async function loadAll(realm: string): Promise<Response> {
  try {
    const [families, pets, bookings, observations] = await Promise.all([
      sql("select id, name, phone, created_by, created_at, updated_by, updated_at from families where realm = $1 order by lower(name), name", [realm]),
      sql("select id, family_id, species, name, breed, size, food, meds, notes, meds_start, meds_end, alerts, alerts_note, created_by, created_at, updated_by, updated_at from pets where realm = $1", [realm]),
      sql(
        "select id, family_id, pet_ids, cage, start_date, end_date, grooming_ids, vet_ids, mix_fams, mix_by, mix_at, size_ok, size_ok_by, size_ok_at, created_by, created_at, updated_by, updated_at from bookings where realm = $1 and end_date >= ((timezone('Europe/Madrid', now()))::date - 400)",
        [realm],
      ),
      sql(
        "select id, pet_id, at, tags, text, kind, issue_id, status, created_by, created_at, updated_by, updated_at from observations where realm = $1 and at >= ((timezone('Europe/Madrid', now()))::date - 400)",
        [realm],
      ),
    ]);
    return json({
      families: families.map((row) => ({
        id: str(row.id),
        name: str(row.name),
        phone: str(row.phone),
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
    });
  } catch (error) {
    return dbError(error, "load");
  }
}

async function familyInRealm(id: string, realm: string): Promise<boolean> {
  const rows = await sql("select id from families where id = $1 and realm = $2", [id, realm]);
  return rows.length === 1;
}

export async function createFamily(gate: Ok, body: Record<string, unknown>): Promise<Response> {
  const id = uuid(body.id);
  const name = clip(body.name, 80);
  const phone = clip(body.phone, 40);
  if (!id || name == null || !name || phone == null) return json({ error: "Check the name and phone" }, 400);
  try {
    const rows = await sql(
      "insert into families (id, realm, name, phone, created_by) values ($1, $2, $3, $4, $5) returning id",
      [id, gate.realm, name, phone, gate.label],
    );
    return rows.length ? json({ id: rows[0].id }, 201) : json({ error: "Could not save" }, 500);
  } catch (error) {
    return dbError(error, "save");
  }
}

export async function updateFamily(gate: Ok, body: Record<string, unknown>): Promise<Response> {
  const id = uuid(body.id);
  const name = clip(body.name, 80);
  const phone = clip(body.phone, 40);
  if (!id || name == null || !name || phone == null) return json({ error: "Check the name and phone" }, 400);
  try {
    const rows = await sql(
      "update families set name = $1, phone = $2, updated_by = $3, updated_at = now() where id = $4 and realm = $5 returning id",
      [name, phone, gate.label, id, gate.realm],
    );
    return rows.length ? json({ id }) : json({ error: "That client was not found" }, 404);
  } catch (error) {
    return dbError(error, "save");
  }
}

export async function removeFamily(gate: Ok, body: Record<string, unknown>): Promise<Response> {
  const id = uuid(body.id);
  if (!id) return json({ error: "Bad request" }, 400);
  try {
    const rows = await sql("delete from families where id = $1 and realm = $2 returning id", [id, gate.realm]);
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
      `insert into pets (id, realm, family_id, species, name, breed, size, food, meds, notes, meds_start, meds_end, alerts, alerts_note, created_by)
       values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13::text[],$14,$15) returning id`,
      [id, gate.realm, familyId, species, fields.name, fields.breed, fields.size, fields.food, fields.meds, fields.notes, fields.medStart, fields.medEnd, fields.alerts, fields.alertsNote, gate.label],
    );
    return rows.length ? json({ id }, 201) : json({ error: "Could not save" }, 500);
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
    const rows = await sql(
      `update pets set name=$1, breed=$2, size=$3, food=$4, meds=$5, notes=$6, meds_start=$7, meds_end=$8, alerts=$9::text[], alerts_note=$10, updated_by=$11, updated_at=now()
       where id=$12 and realm=$13 returning id`,
      [fields.name, fields.breed, fields.size, fields.food, fields.meds, fields.notes, fields.medStart, fields.medEnd, fields.alerts, fields.alertsNote, gate.label, id, gate.realm],
    );
    return rows.length ? json({ id }) : json({ error: "That pet was not found" }, 404);
  } catch (error) {
    return dbError(error, "save");
  }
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
    const previousMix = textList(row.mix_fams);
    const mixSame = sameIds(previousMix, others);
    const sizeOk = body.sizeOk && !cats && !cage.startsWith("R1-");
    const sizeSame = !!row.size_ok === sizeOk;
    const rows = await sql(
      `update bookings set cage=$1, start_date=$2, end_date=$3, grooming_ids=$4::uuid[], vet_ids=$5::uuid[],
        mix_fams=$6::uuid[], mix_by=$7, mix_at=$8, size_ok=$9, size_ok_by=$10, size_ok_at=$11, updated_by=$12, updated_at=now()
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
    return rows.length ? json({ id }) : json({ error: "That stay was not found" }, 404);
  } catch (error) {
    return dbError(error, "save");
  }
}

export async function removeBooking(gate: Ok, body: Record<string, unknown>): Promise<Response> {
  const id = uuid(body.id);
  if (!id) return json({ error: "Bad request" }, 400);
  try {
    const rows = await sql("delete from bookings where id = $1 and realm = $2 returning id", [id, gate.realm]);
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
