import { sql, withTx } from "./db";
import { CAGES } from "./validate";

type Query = <T = Record<string, unknown>>(text: string, params?: unknown[]) => Promise<T[]>;

const OLD_URL = (process.env.OLD_BOARDING_URL?.trim() || "https://sohwtowpyybkieinezgw.supabase.co").replace(/\/$/, "");
const OLD_KEY = process.env.OLD_BOARDING_KEY?.trim() || "sb_publishable_JszoYyIvp5cCiblRzElzSg_uwyU-BHK";
const AUTO_KEY = "old-app-auto";
const ALERTS = new Set(["nomix", "strangers", "bites", "scratch", "escapes", "fearful", "lead", "cats", "muzzle"]);
const TAGS = new Set(["diarrhoea", "vomit", "eye", "paw", "noteat", "other"]);
const KINDS = new Set(["note", "problem", "check", "done"]);
const STATUSES = new Set(["", "same", "better", "worse"]);
const SIZES = new Set(["P", "M", "G", "XG", "C"]);
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const DAY = /^\d{4}-\d{2}-\d{2}$/;

export type ImportSummary = {
  clientsNew: number;
  clientsMatched: number;
  petsNew: number;
  petsMatched: number;
  bookingsNew: number;
  bookingsMatched: number;
  notesNew: number;
  notesMatched: number;
  conflicts: number;
  overlapsOld: number;
  overlapsProduction: number;
  sameFamilyShares: number;
  unmappedKennels: number;
  invalid: number;
  examples: {
    clientsNew: string[];
    clientsMatched: string[];
    conflicts: string[];
    overlaps: string[];
    unmapped: string[];
    invalid: string[];
  };
  snapshotId?: string;
  imported?: boolean;
};

type OldDump = {
  families: Record<string, unknown>[];
  pets: Record<string, unknown>[];
  bookings: Record<string, unknown>[];
  observations: Record<string, unknown>[];
};

type FamilyRow = { id: string; name: string; first_name: string; surname: string; phone: string; emergency_name: string; emergency_phone: string; source_id: string };
type PetRow = { id: string; family_id: string; species: string; name: string; breed: string; size: string; food: string; meds: string; notes: string; meds_start: string; meds_end: string; alerts: string[]; alerts_note: string; source_id: string };
type BookingRow = { id: string; family_id: string; pet_ids: string[]; cage: string; start_date: string; end_date: string; source_id: string; cancelled_at: string };
type ObsRow = { id: string; pet_id: string; source_id: string };

function text(value: unknown): string {
  return value == null ? "" : String(value).trim();
}

function dayOf(value: unknown): string {
  const raw = text(value).slice(0, 10);
  if (!DAY.test(raw)) return "";
  const [year, month, date] = raw.split("-").map(Number);
  const parsed = new Date(Date.UTC(year, month - 1, date));
  if (parsed.getUTCFullYear() !== year || parsed.getUTCMonth() !== month - 1 || parsed.getUTCDate() !== date) return "";
  return raw;
}

function uuidOf(value: unknown): string {
  const raw = text(value).toLowerCase();
  return UUID.test(raw) ? raw : "";
}

function normName(value: string): string {
  return value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function digits(value: string): string {
  return value.replace(/\D/g, "");
}

function splitName(name: string): { firstName: string; surname: string } {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length < 2) return { firstName: parts[0] || "", surname: "" };
  return { firstName: parts[0], surname: parts.slice(1).join(" ") };
}

function list(value: unknown): string[] {
  return Array.isArray(value) ? value.map((item) => text(item)).filter(Boolean) : [];
}

function emptySummary(): ImportSummary {
  return {
    clientsNew: 0, clientsMatched: 0, petsNew: 0, petsMatched: 0, bookingsNew: 0, bookingsMatched: 0,
    notesNew: 0, notesMatched: 0, conflicts: 0, overlapsOld: 0, overlapsProduction: 0, sameFamilyShares: 0,
    unmappedKennels: 0, invalid: 0,
    examples: { clientsNew: [], clientsMatched: [], conflicts: [], overlaps: [], unmapped: [], invalid: [] },
  };
}

function note(list: string[], value: string) {
  if (list.length < 6 && value) list.push(value);
}

function rangesOverlap(aStart: string, aEnd: string, bStart: string, bEnd: string): boolean {
  return aStart < bEnd && bStart < aEnd;
}

async function oldFetch(path: string, init: RequestInit): Promise<Response> {
  try {
    return await fetch(`${OLD_URL}${path}`, { ...init, cache: "no-store" });
  } catch (error) {
    const cause = error instanceof Error && "cause" in error ? (error.cause as { code?: string } | undefined) : undefined;
    const code = cause?.code || (error instanceof Error ? error.name : "network");
    throw new Error(`reach-failed: ${String(code).slice(0, 40)}`);
  }
}

async function upstreamDetail(response: Response): Promise<string> {
  let code = "";
  try {
    const body = await response.json() as { error_code?: unknown; error?: unknown; msg?: unknown; message?: unknown };
    const raw = body.error_code || body.error || body.msg || body.message || "";
    code = typeof raw === "string" ? raw.replace(/[^\w .:-]/g, "").slice(0, 80) : "";
  } catch {
    code = "";
  }
  return code ? `HTTP ${response.status} ${code}` : `HTTP ${response.status}`;
}

async function readTable(table: string, token: string): Promise<Record<string, unknown>[]> {
  const rows: Record<string, unknown>[] = [];
  for (let from = 0; from < 20000; from += 1000) {
    const response = await oldFetch(`/rest/v1/${table}?select=*`, {
      method: "GET",
      headers: {
        apikey: OLD_KEY,
        Authorization: `Bearer ${token}`,
        Range: `${from}-${from + 999}`,
        Prefer: "count=exact",
      },
    });
    if (!response.ok) throw new Error(`read-failed: ${await upstreamDetail(response)}`);
    const page = await response.json();
    if (!Array.isArray(page)) throw new Error("read-failed");
    rows.push(...page);
    if (page.length < 1000) break;
  }
  return rows;
}

/** Signs in once, reads the four tables, and drops the password and token from memory. */
export async function readOldApp(email: string, password: string): Promise<OldDump> {
  let token = "";
  const loginEmail = email.trim();
  const loginPassword = password.trim();
  try {
    // Publishable keys are not JWTs. Send the key on apikey only; a Bearer copy is rejected as an invalid JWT.
    const response = await oldFetch("/auth/v1/token?grant_type=password", {
      method: "POST",
      headers: {
        apikey: OLD_KEY,
        "content-type": "application/json",
      },
      body: JSON.stringify({ email: loginEmail, password: loginPassword }),
    });
    if (!response.ok) throw new Error(`signin-failed: ${await upstreamDetail(response)}`);
    const body = await response.json() as { access_token?: unknown };
    token = typeof body.access_token === "string" ? body.access_token : "";
    if (!token) throw new Error("signin-failed: HTTP 200 missing access token");
    const [families, pets, bookings, observations] = await Promise.all([
      readTable("families", token),
      readTable("pets", token),
      readTable("bookings", token),
      readTable("observations", token),
    ]);
    return { families, pets, bookings, observations };
  } finally {
    token = "";
  }
}

async function loadProduction(query: Query, realm: string) {
  const [families, pets, bookings, observations] = await Promise.all([
    query<FamilyRow>("select id, name, first_name, surname, phone, emergency_name, emergency_phone, source_id from families where realm = $1", [realm]),
    query<PetRow>("select id, family_id, species, name, breed, size, food, meds, notes, meds_start::text, meds_end::text, alerts, alerts_note, source_id from pets where realm = $1", [realm]),
    query<BookingRow>("select id, family_id, pet_ids, cage, start_date::text, end_date::text, source_id, cancelled_at::text from bookings where realm = $1", [realm]),
    query<ObsRow>("select id, pet_id, source_id from observations where realm = $1", [realm]),
  ]);
  return { families, pets, bookings, observations };
}

function matchFamily(old: { id: string; name: string; phone: string }, families: FamilyRow[]): FamilyRow | "conflict" | null {
  const bySource = families.find((row) => row.source_id === old.id || row.id === old.id);
  if (bySource) return bySource;
  const name = normName(old.name);
  const phone = digits(old.phone);
  const hits = families.filter((row) => {
    if (normName(row.name) !== name && normName(`${row.first_name} ${row.surname}`) !== name) return false;
    const theirs = digits(row.phone);
    if (phone && theirs) return phone === theirs;
    return true;
  });
  if (hits.length > 1) return "conflict";
  return hits[0] || null;
}

export async function planImport(realm: string, dump: OldDump, query: Query = sql): Promise<{ summary: ImportSummary; plan: Plan }> {
  const prod = await loadProduction(query, realm);
  const summary = emptySummary();
  const plan: Plan = { families: [], pets: [], bookings: [], observations: [], familyMerge: [], petMerge: [] };

  const familyMap = new Map<string, string>();
  const usedFamilies = new Set(prod.families.map((row) => row.id));

  for (const raw of dump.families) {
    const id = uuidOf(raw.id);
    const name = text(raw.name).slice(0, 80);
    if (!id || !name) {
      summary.invalid += 1;
      note(summary.examples.invalid, "Client row is missing an id or name");
      continue;
    }
    const phone = text(raw.phone).slice(0, 40);
    const hit = matchFamily({ id, name, phone }, prod.families);
    if (hit === "conflict") {
      summary.conflicts += 1;
      note(summary.examples.conflicts, name);
      continue;
    }
    if (hit) {
      familyMap.set(id, hit.id);
      summary.clientsMatched += 1;
      note(summary.examples.clientsMatched, name);
      if (!hit.source_id) plan.familyMerge.push({ id: hit.id, sourceId: id, name, phone });
      continue;
    }
    const newId = usedFamilies.has(id) ? crypto.randomUUID() : id;
    usedFamilies.add(newId);
    familyMap.set(id, newId);
    const names = splitName(name);
    plan.families.push({ id: newId, sourceId: id, name, firstName: names.firstName, surname: names.surname, phone });
    summary.clientsNew += 1;
    note(summary.examples.clientsNew, name);
  }

  const petMap = new Map<string, string>();
  const usedPets = new Set(prod.pets.map((row) => row.id));
  for (const raw of dump.pets) {
    const id = uuidOf(raw.id);
    const famOld = uuidOf(raw.family_id);
    const familyId = familyMap.get(famOld) || "";
    const name = text(raw.name).slice(0, 80);
    const species = text(raw.species);
    const size = text(raw.size);
    if (!id || !familyId || !name || (species !== "dog" && species !== "cat") || !SIZES.has(size)) {
      summary.invalid += 1;
      note(summary.examples.invalid, name ? `Pet ${name}` : "Pet row is incomplete");
      continue;
    }
    const existing = prod.pets.find((row) => row.source_id === id || row.id === id)
      || prod.pets.find((row) => row.family_id === familyId && row.species === species && normName(row.name) === normName(name));
    if (existing) {
      petMap.set(id, existing.id);
      summary.petsMatched += 1;
      if (!existing.source_id) {
        plan.petMerge.push({
          id: existing.id,
          sourceId: id,
          breed: text(raw.breed).slice(0, 80),
          food: text(raw.food).slice(0, 400),
          meds: text(raw.meds).slice(0, 400),
          notes: text(raw.notes).slice(0, 800),
          alertsNote: text(raw.alerts_note).slice(0, 400),
        });
      }
      continue;
    }
    const newId = usedPets.has(id) ? crypto.randomUUID() : id;
    usedPets.add(newId);
    petMap.set(id, newId);
    plan.pets.push({
      id: newId,
      sourceId: id,
      familyId,
      species,
      name,
      breed: text(raw.breed).slice(0, 80),
      size,
      food: text(raw.food).slice(0, 400),
      meds: text(raw.meds).slice(0, 400),
      notes: text(raw.notes).slice(0, 800),
      medStart: dayOf(raw.meds_start),
      medEnd: dayOf(raw.meds_end),
      alerts: list(raw.alerts).filter((item) => ALERTS.has(item)).slice(0, 12),
      alertsNote: text(raw.alerts_note).slice(0, 400),
    });
    summary.petsNew += 1;
  }

  const pendingBookings: Plan["bookings"] = [];
  for (const raw of dump.bookings) {
    const id = uuidOf(raw.id);
    const familyId = familyMap.get(uuidOf(raw.family_id)) || "";
    const petIds = list(raw.pet_ids).map((pet) => petMap.get(uuidOf(pet)) || "").filter(Boolean);
    const cage = text(raw.cage);
    const start = dayOf(raw.start_date);
    const end = dayOf(raw.end_date);
    if (!id || !familyId || !petIds.length || !start || !end || end <= start) {
      summary.invalid += 1;
      note(summary.examples.invalid, cage ? `Stay in ${cage}` : "Stay row is incomplete");
      continue;
    }
    if (!CAGES.has(cage)) {
      summary.unmappedKennels += 1;
      note(summary.examples.unmapped, cage || "blank kennel");
      continue;
    }
    const existing = prod.bookings.find((row) => row.source_id === id || row.id === id);
    if (existing) {
      summary.bookingsMatched += 1;
      continue;
    }
    pendingBookings.push({
      id: prod.bookings.some((row) => row.id === id) ? crypto.randomUUID() : id,
      sourceId: id,
      familyId,
      petIds,
      cage,
      start,
      end,
      groom: list(raw.grooming_ids).map((pet) => petMap.get(uuidOf(pet)) || "").filter((pet) => petIds.includes(pet)),
      vet: list(raw.vet_ids).map((pet) => petMap.get(uuidOf(pet)) || "").filter((pet) => petIds.includes(pet)),
      overlapOpen: false,
      sameFamily: false,
    });
  }

  const liveProd = prod.bookings.filter((row) => !row.cancelled_at).map((row) => ({
    id: row.id,
    familyId: row.family_id,
    cage: row.cage,
    start: dayOf(row.start_date),
    end: dayOf(row.end_date),
  }));

  for (let i = 0; i < pendingBookings.length; i++) {
    const stay = pendingBookings[i];
    let oldHit = false;
    let prodHit = false;
    let sameFamily = true;
    let otherFamily = false;
    for (let j = 0; j < pendingBookings.length; j++) {
      if (i === j) continue;
      const other = pendingBookings[j];
      if (other.cage !== stay.cage || !rangesOverlap(stay.start, stay.end, other.start, other.end)) continue;
      oldHit = true;
      if (other.familyId !== stay.familyId) {
        otherFamily = true;
        sameFamily = false;
      }
    }
    for (const other of liveProd) {
      if (other.cage !== stay.cage || !rangesOverlap(stay.start, stay.end, other.start, other.end)) continue;
      prodHit = true;
      if (other.familyId !== stay.familyId) {
        otherFamily = true;
        sameFamily = false;
      }
    }
    if (oldHit || prodHit) {
      stay.overlapOpen = true;
      stay.sameFamily = sameFamily && !otherFamily;
      if (oldHit) summary.overlapsOld += 1;
      if (prodHit) {
        summary.overlapsProduction += 1;
        summary.conflicts += 1;
        note(summary.examples.conflicts, `${stay.cage} ${stay.start} to ${stay.end}`);
      }
      if (stay.sameFamily) summary.sameFamilyShares += 1;
      note(summary.examples.overlaps, `${stay.cage} ${stay.start} to ${stay.end}${stay.sameFamily ? " · same client" : ""}`);
    }
  }
  plan.bookings = pendingBookings;
  summary.bookingsNew = pendingBookings.length;

  const usedObs = new Set(prod.observations.map((row) => row.id));
  const obsMap = new Map<string, string>();
  for (const raw of dump.observations) {
    const id = uuidOf(raw.id);
    const petId = petMap.get(uuidOf(raw.pet_id)) || "";
    const at = text(raw.at);
    if (!id || !petId || !Number.isFinite(Date.parse(at))) {
      summary.invalid += 1;
      note(summary.examples.invalid, "Note row is incomplete");
      continue;
    }
    const existing = prod.observations.find((row) => row.source_id === id || row.id === id);
    if (existing) {
      obsMap.set(id, existing.id);
      summary.notesMatched += 1;
      continue;
    }
    const kind = KINDS.has(text(raw.kind)) ? text(raw.kind) : "note";
    const status = STATUSES.has(text(raw.status)) ? text(raw.status) : "";
    const newId = usedObs.has(id) ? crypto.randomUUID() : id;
    usedObs.add(newId);
    obsMap.set(id, newId);
    plan.observations.push({
      id: newId,
      sourceId: id,
      petId,
      at: new Date(at).toISOString(),
      tags: list(raw.tags).filter((item) => TAGS.has(item)).slice(0, 8),
      text: text(raw.text).slice(0, 800),
      kind,
      issue: uuidOf(raw.issue_id) || null,
      status: kind === "check" ? status : "",
    });
    summary.notesNew += 1;
  }
  for (const row of plan.observations) {
    row.issue = row.issue ? obsMap.get(row.issue) || null : null;
  }

  return { summary, plan };
}

type Plan = {
  families: { id: string; sourceId: string; name: string; firstName: string; surname: string; phone: string }[];
  familyMerge: { id: string; sourceId: string; name: string; phone: string }[];
  pets: { id: string; sourceId: string; familyId: string; species: string; name: string; breed: string; size: string; food: string; meds: string; notes: string; medStart: string; medEnd: string; alerts: string[]; alertsNote: string }[];
  petMerge: { id: string; sourceId: string; breed: string; food: string; meds: string; notes: string; alertsNote: string }[];
  bookings: { id: string; sourceId: string; familyId: string; petIds: string[]; cage: string; start: string; end: string; groom: string[]; vet: string[]; overlapOpen: boolean; sameFamily: boolean }[];
  observations: { id: string; sourceId: string; petId: string; at: string; tags: string[]; text: string; kind: string; issue: string | null; status: string }[];
};

function keep(current: string, incoming: string): string {
  return current.trim() ? current : incoming;
}

export async function snapshotProduction(realm: string, who: string): Promise<string> {
  const id = crypto.randomUUID();
  const [families, pets, bookings, observations] = await Promise.all([
    sql("select * from families where realm = $1", [realm]),
    sql("select * from pets where realm = $1", [realm]),
    sql("select * from bookings where realm = $1", [realm]),
    sql("select * from observations where realm = $1", [realm]),
  ]);
  await sql(
    "insert into import_snapshots (id, realm, who, families, pets, bookings, observations) values ($1, $2, $3, $4::jsonb, $5::jsonb, $6::jsonb, $7::jsonb)",
    [id, realm, who.slice(0, 80), JSON.stringify(families), JSON.stringify(pets), JSON.stringify(bookings), JSON.stringify(observations)],
  );
  return id;
}

export async function applyImport(realm: string, who: string, plan: Plan): Promise<void> {
  await withTx(async (query) => {
    for (const row of plan.families) {
      await query(
        "insert into families (id, realm, name, first_name, surname, phone, source_id, created_by) values ($1,$2,$3,$4,$5,$6,$7,$8)",
        [row.id, realm, row.name, row.firstName, row.surname, row.phone, row.sourceId, who],
      );
    }
    for (const row of plan.familyMerge) {
      const current = await query<FamilyRow>("select id, name, first_name, surname, phone, emergency_name, emergency_phone, source_id from families where id = $1 and realm = $2", [row.id, realm]);
      if (!current.length) continue;
      const names = splitName(row.name);
      await query(
        "update families set source_id = case when source_id = '' then $1 else source_id end, phone = $2, first_name = $3, surname = $4, name = $5, updated_by = $6, updated_at = now() where id = $7 and realm = $8",
        [row.sourceId, keep(current[0].phone, row.phone), keep(current[0].first_name, names.firstName), keep(current[0].surname, names.surname), keep(current[0].name, row.name), who, row.id, realm],
      );
    }
    for (const row of plan.pets) {
      await query(
        `insert into pets (id, realm, family_id, species, name, breed, size, food, meds, notes, meds_start, meds_end, alerts, alerts_note, source_id, created_by)
         values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13::text[],$14,$15,$16)`,
        [row.id, realm, row.familyId, row.species, row.name, row.breed, row.size, row.food, row.meds, row.notes, row.medStart || null, row.medEnd || null, row.alerts, row.alertsNote, row.sourceId, who],
      );
    }
    for (const row of plan.petMerge) {
      const current = await query<PetRow>("select id, family_id, species, name, breed, size, food, meds, notes, meds_start::text, meds_end::text, alerts, alerts_note, source_id from pets where id = $1 and realm = $2", [row.id, realm]);
      if (!current.length) continue;
      await query(
        "update pets set source_id = case when source_id = '' then $1 else source_id end, breed = $2, food = $3, meds = $4, notes = $5, alerts_note = $6, updated_by = $7, updated_at = now() where id = $8 and realm = $9",
        [row.sourceId, keep(current[0].breed, row.breed), keep(current[0].food, row.food), keep(current[0].meds, row.meds), keep(current[0].notes, row.notes), keep(current[0].alerts_note, row.alertsNote), who, row.id, realm],
      );
    }
    for (const row of plan.bookings) {
      await query(
        `insert into bookings (id, realm, family_id, pet_ids, cage, start_date, end_date, grooming_ids, vet_ids, mix_fams, source_id, overlap_open, overlap_same_family, created_by)
         values ($1,$2,$3,$4::uuid[],$5,$6,$7,$8::uuid[],$9::uuid[],'{}'::uuid[],$10,$11,$12,$13)`,
        [row.id, realm, row.familyId, row.petIds, row.cage, row.start, row.end, row.groom, row.vet, row.sourceId, row.overlapOpen, row.sameFamily, who],
      );
    }
    for (const row of plan.observations) {
      await query(
        `insert into observations (id, realm, pet_id, at, tags, text, kind, issue_id, status, source_id, created_by)
         values ($1,$2,$3,$4,$5::text[],$6,$7,$8,$9,$10,$11)`,
        [row.id, realm, row.petId, row.at, row.tags, row.text, row.kind, row.issue, row.status, row.sourceId, who],
      );
    }
  });
}

export function summaryText(summary: ImportSummary): string {
  return `clients ${summary.clientsNew} new/${summary.clientsMatched} matched, pets ${summary.petsNew}/${summary.petsMatched}, stays ${summary.bookingsNew}/${summary.bookingsMatched}, notes ${summary.notesNew}/${summary.notesMatched}, overlaps ${summary.overlapsOld + summary.overlapsProduction}, conflicts ${summary.conflicts}`;
}

export async function saveSummary(summary: ImportSummary): Promise<void> {
  await sql(
    `insert into import_state (key, value, summary, at) values ('old-app-result', 'saved', $1::jsonb, now())
     on conflict (key) do update set value = 'saved', summary = $1::jsonb, at = now()`,
    [JSON.stringify(summary)],
  );
}

export async function readSummary(): Promise<ImportSummary | null> {
  const rows = await sql<{ summary: ImportSummary | string }>("select summary from import_state where key = 'old-app-result'");
  if (!rows.length) return null;
  const raw = rows[0].summary;
  return typeof raw === "string" ? JSON.parse(raw) as ImportSummary : raw;
}

export async function runImport(realm: string, who: string, email: string, password: string): Promise<ImportSummary> {
  const dump = await readOldApp(email, password);
  const snapshotId = await snapshotProduction(realm, who);
  const planned = await planImport(realm, dump);
  await applyImport(realm, who, planned.plan);
  const summary = { ...planned.summary, snapshotId, imported: true };
  await saveSummary(summary);
  return summary;
}

export async function previewImport(realm: string, email: string, password: string): Promise<ImportSummary> {
  const dump = await readOldApp(email, password);
  const planned = await planImport(realm, dump);
  return planned.summary;
}

/** One production import after deploy. Missing secrets skip quietly. The flag is set only after success. */
export async function runAutoImport(): Promise<void> {
  if (process.env.NEXT_PHASE === "phase-production-build") return;
  const published = (process.env.CURSOR_APP_ID?.trim() ?? "") !== "";
  if (!published && process.env.OLD_BOARDING_AUTO !== "1") return;
  const email = process.env.OLD_BOARDING_EMAIL?.trim() ?? "";
  const password = (process.env.OLD_BOARDING_PASSWORD ?? "").trim();
  if (!email || !password) return;
  try {
    const done = await sql<{ value: string }>("select value from import_state where key = $1", [AUTO_KEY]);
    if (done[0]?.value === "done") return;
    const summary = await runImport("production", "auto-import", email, password);
    await sql(
      `insert into audit_log (id, realm, who, action, detail, reason) values ($1, 'production', 'auto-import', 'import-old-app', $2, '')`,
      [crypto.randomUUID(), summaryText(summary).slice(0, 300)],
    );
    await sql(
      `insert into import_state (key, value, summary, at) values ($1, 'done', $2::jsonb, now())
       on conflict (key) do update set value = 'done', summary = $2::jsonb, at = now()`,
      [AUTO_KEY, JSON.stringify(summary)],
    );
  } catch (error) {
    const message = error instanceof Error && error.message.startsWith("signin-failed")
      ? `Could not sign in to the old app (${error.message.replace(/^signin-failed:?\s*/, "") || "no detail"})`
      : error instanceof Error && error.message.startsWith("reach-failed")
        ? `Could not reach the old app (${error.message.replace(/^reach-failed:?\s*/, "") || "network"})`
        : error instanceof Error && error.message.startsWith("read-failed")
          ? `Could not read the old app (${error.message.replace(/^read-failed:?\s*/, "") || "no detail"})`
          : "Could not read or save the old app data";
    console.error("old-app import failed");
    await sql(
      `insert into import_state (key, value, summary, at) values ($1, 'failed', $2::jsonb, now())
       on conflict (key) do update set value = 'failed', summary = $2::jsonb, at = now()`,
      [AUTO_KEY, JSON.stringify({ error: message })],
    ).catch(() => undefined);
  }
}

export async function readAutoState(): Promise<{ status: string; error: string }> {
  const rows = await sql<{ value: string; summary: { error?: string } | string }>("select value, summary from import_state where key = $1", [AUTO_KEY]);
  if (!rows.length) return { status: "pending", error: "" };
  const raw = rows[0].summary;
  const summary = typeof raw === "string" ? JSON.parse(raw) as { error?: string } : raw;
  return { status: rows[0].value || "pending", error: summary?.error || "" };
}
