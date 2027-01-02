import { sql, withTransaction } from "./db";
import { ACTIONS, JOB_TYPES, emailForStaff, statusFor, type Action, type JobType, type Logger, type StockStatus } from "./crate-constants";

let crateRealm = "production";
export function setCrateRealm(realm: string): void {
  crateRealm = realm === "preview" ? "preview" : "production";
}
function realm(): string {
  return crateRealm;
}

export type CrateRow = {
  id: number;
  name: string;
  code: string;
  dimensions: string;
  price_eur: string | number | null;
  low_threshold: number;
  start_stock: number;
  is_old: boolean;
  sort_order: number;
  internal_l: string | number | null;
  internal_w: string | number | null;
  internal_h: string | number | null;
  external_l: string | number | null;
  external_w: string | number | null;
  external_h: string | number | null;
  weight_kg: string | number | null;
  model_code: string | null;
};

export type MovementRow = {
  id: number;
  moved_on: string;
  action: Action;
  crate_id: number;
  crate_name: string;
  qty: number;
  who: string;
  client_name: string | null;
  job_type: string | null;
  awb_note: string | null;
  dog_name: string;
  awb_number: string;
  ready_by: string;
  dogName: string;
  awbNumber: string;
  readyBy: string;
  created_at: string;
  buildJobId: number | null;
  buildStatus: string | null;
  builtBy: string;
  builtAt: string;
  hasPhoto: boolean;
};

export type BuildItem = {
  crateId: number;
  crateName: string;
  code: string;
  qty: number;
  remaining: number;
};

export type BuildJob = {
  id: number;
  status: "requested" | "building" | "ready" | "dispatched" | "cancelled";
  shipmentRef: string;
  stockPosted: boolean;
  buildingBy: string;
  buildingAt: string;
  dispatchedBy: string;
  dispatchedAt: string;
  cancelledBy: string;
  cancelledAt: string;
  items: BuildItem[];
  clientName: string;
  dogName: string;
  jobType: string;
  awbNumber: string;
  readyBy: string;
  requestedBy: string;
  requestedByEmail: string;
  notes: string;
  createdAt: string;
  builtBy: string;
  builtAt: string;
  hasPhoto: boolean;
};

export type BuildPhoto = {
  bytes: Buffer;
  contentType: "image/jpeg" | "image/png" | "image/webp";
};

export type CrateStock = {
  id: number;
  name: string;
  code: string;
  dimensions: string;
  priceEur: number | null;
  lowThreshold: number;
  startStock: number;
  isOld: boolean;
  sortOrder: number;
  internalL: number | null;
  internalW: number | null;
  internalH: number | null;
  externalL: number | null;
  externalW: number | null;
  externalH: number | null;
  weightKg: number | null;
  modelCode: string;
  atFinca: number;
  reserved: number;
  available: number;
  inQty: number;
  outQty: number;
  status: StockStatus;
};

function asDate(value: unknown): string {
  if (value instanceof Date) {
    // node-pg returns DATE as local midnight. toISOString() can move that to the previous UTC day.
    const year = value.getFullYear();
    const month = String(value.getMonth() + 1).padStart(2, "0");
    const day = String(value.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }
  return String(value).slice(0, 10);
}

function asNumber(value: unknown): number {
  return Number(value);
}

function asOptionalNumber(value: unknown): number | null {
  if (value == null || value === "") return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function identityFields(crate: CrateRow) {
  return {
    internalL: asOptionalNumber(crate.internal_l),
    internalW: asOptionalNumber(crate.internal_w),
    internalH: asOptionalNumber(crate.internal_h),
    externalL: asOptionalNumber(crate.external_l),
    externalW: asOptionalNumber(crate.external_w),
    externalH: asOptionalNumber(crate.external_h),
    weightKg: asOptionalNumber(crate.weight_kg),
    modelCode: String(crate.model_code || ""),
  };
}

export function computeStock(
  startStock: number,
  movements: Array<{ id: number; action: Action; qty: number; moved_on: string }>,
): { atFinca: number; inQty: number; outQty: number } {
  const ordered = [...movements].sort((a, b) => {
    if (a.moved_on !== b.moved_on) return a.moved_on < b.moved_on ? -1 : 1;
    return a.id - b.id;
  });
  let lastCountIndex = -1;
  for (let i = 0; i < ordered.length; i++) {
    if (ordered[i].action === "COUNT") lastCountIndex = i;
  }
  const window = lastCountIndex === -1 ? ordered : ordered.slice(lastCountIndex);
  let atFinca = lastCountIndex === -1 ? startStock : window[0].qty;
  let inQty = 0;
  let outQty = 0;
  const after = lastCountIndex === -1 ? window : window.slice(1);
  for (const move of after) {
    if (move.action === "IN") {
      atFinca += move.qty;
      inQty += move.qty;
    } else if (move.action === "OUT") {
      atFinca -= move.qty;
      outQty += move.qty;
    }
  }
  return { atFinca, inQty, outQty };
}

export async function listCrates(): Promise<CrateStock[]> {
  const crates = await sql<CrateRow>("select * from crates where realm = $1 order by sort_order, id", [realm()]);
  const movements = await sql<{
    id: number;
    crate_id: number;
    action: Action;
    qty: number;
    moved_on: unknown;
  }>("select id, crate_id, action, qty, moved_on from movements where realm = $1 order by moved_on, id", [realm()]);

  const byCrate = new Map<number, Array<{ id: number; action: Action; qty: number; moved_on: string }>>();
  for (const move of movements) {
    const list = byCrate.get(move.crate_id) ?? [];
    list.push({
      id: move.id,
      action: move.action,
      qty: asNumber(move.qty),
      moved_on: asDate(move.moved_on),
    });
    byCrate.set(move.crate_id, list);
  }

  const mapped = crates.map((crate) => {
    const computed = computeStock(asNumber(crate.start_stock), byCrate.get(crate.id) ?? []);
    const price = crate.price_eur == null || crate.price_eur === "" ? null : Number(crate.price_eur);
    return {
      id: crate.id,
      name: crate.name,
      code: crate.code,
      dimensions: crate.dimensions,
      priceEur: price,
      lowThreshold: asNumber(crate.low_threshold),
      startStock: asNumber(crate.start_stock),
      isOld: Boolean(crate.is_old),
      sortOrder: asNumber(crate.sort_order),
      ...identityFields(crate),
      atFinca: computed.atFinca,
      reserved: 0,
      available: computed.atFinca,
      inQty: computed.inQty,
      outQty: computed.outQty,
      status: statusFor(computed.atFinca, asNumber(crate.low_threshold)),
    };
  });
  return applyAvailability(mapped, await reservedByCrate());
}

async function reservedByCrate(q: typeof sql = sql): Promise<Map<number, number>> {
  const rows = await q<{ crate_id: number; qty: number }>(
    `select h.crate_id, coalesce(sum(h.qty), 0) as qty
     from stock_holds h
     join build_jobs j on j.id = h.build_job_id
     where h.released_at is null
       and j.stock_posted = false
       and j.status in ('requested', 'building', 'ready')
       and h.realm = $1
     group by h.crate_id`,
    [realm()],
  );
  return new Map(rows.map((row) => [asNumber(row.crate_id), asNumber(row.qty)]));
}

function applyAvailability(crates: CrateStock[], reserved: Map<number, number>): CrateStock[] {
  return crates.map((crate) => {
    const held = reserved.get(crate.id) ?? 0;
    const available = Math.max(0, crate.atFinca - held);
    return {
      ...crate,
      reserved: held,
      available,
      status: statusFor(available, crate.lowThreshold),
    };
  });
}

export async function listMovements(filters: {
  q?: string;
  action?: string;
  crate?: string;
  who?: string;
}): Promise<MovementRow[]> {
  const rows = await sql<MovementRow & {
    moved_on: unknown;
    created_at: unknown;
    build_job_id: number | null;
    build_status: string | null;
    built_by: string | null;
    built_at: unknown;
    has_photo: boolean | null;
  }>(
    `select m.id, m.moved_on, m.action, m.crate_id, c.name as crate_name, m.qty, m.who,
            m.client_name, m.job_type, m.awb_note,
            coalesce(m.dog_name, '') as dog_name,
            coalesce(m.awb_number, '') as awb_number,
            coalesce(m.ready_by, '') as ready_by,
            m.created_at,
            m.build_job_id,
            b.status as build_status,
            coalesce(b.built_by, '') as built_by,
            b.built_at,
            (b.photo_bytes is not null) as has_photo
     from movements m
     join crates c on c.id = m.crate_id
     left join build_jobs b on b.id = m.build_job_id
     where m.realm = $1
     order by m.moved_on desc, m.id desc`,
    [realm()],
  );
  const q = (filters.q || "").trim().toLowerCase();
  return rows
    .map((row) => {
      const dogName = String(row.dog_name || "");
      const awbNumber = String(row.awb_number || "");
      const readyBy = String(row.ready_by || "");
      const buildStatus: MovementRow["buildStatus"] =
        row.build_status === "pending" || row.build_status === "built" ? row.build_status : null;
      return {
        ...row,
        moved_on: asDate(row.moved_on),
        created_at: String(row.created_at),
        qty: asNumber(row.qty),
        dog_name: dogName,
        awb_number: awbNumber,
        ready_by: readyBy,
        dogName,
        awbNumber,
        readyBy,
        buildJobId: row.build_job_id == null ? null : asNumber(row.build_job_id),
        buildStatus,
        builtBy: String(row.built_by || ""),
        builtAt: row.built_at ? new Date(String(row.built_at)).toISOString() : "",
        hasPhoto: Boolean(row.has_photo),
      };
    })
    .filter((row) => {
      if (filters.action && row.action !== filters.action) return false;
      if (filters.crate && row.crate_name !== filters.crate) return false;
      if (filters.who && row.who !== filters.who) return false;
      if (!q) return true;
      const hay = [
        row.crate_name,
        row.action,
        row.who,
        row.client_name,
        row.job_type,
        row.awb_note,
        row.dogName,
        row.awbNumber,
        row.readyBy,
        row.moved_on,
        row.buildStatus,
        row.builtBy,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
}

export type MovementInput = {
  crateId: number;
  qty: number;
};

export type BatchInput = {
  action: Action;
  items: MovementInput[];
  who: Logger;
  clientName?: string;
  dogName?: string;
  jobType?: JobType | "";
  awbNumber?: string;
  readyBy?: string;
  awbNote?: string;
  shipmentRef?: string;
  date?: string;
};

function cleanText(value: unknown, max: number): string {
  return String(value ?? "")
    .replace(/[\u0000-\u001f<>]/g, "")
    .trim()
    .slice(0, max);
}

export function validateBatch(body: unknown): { ok: true; value: BatchInput } | { ok: false; error: string } {
  if (!body || typeof body !== "object") return { ok: false, error: "Invalid request" };
  const raw = body as Record<string, unknown>;
  const action = String(raw.action || "") as Action;
  if (!ACTIONS.includes(action)) return { ok: false, error: "Choose OUT, IN or COUNT" };
  const who = String(raw.who || "").trim().slice(0, 80) as Logger;
  if (!who) return { ok: false, error: "Choose who is logging this" };
  const clientName = cleanText(raw.clientName, 120);
  const dogName = cleanText(raw.dogName, 80);
  const jobTypeRaw = cleanText(raw.jobType, 40);
  const jobType = (JOB_TYPES as readonly string[]).includes(jobTypeRaw) ? (jobTypeRaw as JobType) : "";
  const awbNumber = jobType === "Flight" ? cleanText(raw.awbNumber, 40) : "";
  const readyBy = cleanText(raw.readyBy, 10);
  if (readyBy && !/^\d{4}-\d{2}-\d{2}$/.test(readyBy)) return { ok: false, error: "Use a valid ready-by date" };
  const awbNote = String(raw.awbNote ?? "")
    .replace(/[\u0000-\u0009\u000b\u000c\u000e-\u001f<>]/g, "")
    .trim()
    .slice(0, 400);
  const shipmentRef = cleanText(raw.shipmentRef, 40);
  const date = cleanText(raw.date, 10) || new Date().toISOString().slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return { ok: false, error: "Use a valid date" };
  if (action === "OUT" && !clientName) return { ok: false, error: "Client name is required on OUT" };
  if (jobTypeRaw && !jobType) return { ok: false, error: "Choose Flight, Road Transport or Other" };

  const itemsRaw = Array.isArray(raw.items) ? raw.items : [];
  if (itemsRaw.length === 0) return { ok: false, error: "Select at least one crate" };
  const items: MovementInput[] = [];
  for (const item of itemsRaw) {
    if (!item || typeof item !== "object") return { ok: false, error: "Invalid crate line" };
    const crateId = Number((item as { crateId?: unknown }).crateId);
    const qty = Number((item as { qty?: unknown }).qty);
    if (!Number.isInteger(crateId) || crateId <= 0) return { ok: false, error: "Invalid crate" };
    if (!Number.isInteger(qty) || qty < 0) return { ok: false, error: "Quantity must be a whole number" };
    if (action !== "COUNT" && qty <= 0) return { ok: false, error: "Quantity must be at least 1" };
    items.push({ crateId, qty });
  }
  return {
    ok: true,
    value: { action, items, who, clientName, dogName, jobType, awbNumber, readyBy, awbNote, shipmentRef, date },
  };
}

export async function applyBatch(input: BatchInput, createdBy: string): Promise<CrateStock[]> {
  await withTransaction(async (q) => {
    const crates = await listCratesLocked(q);
    const byId = new Map(crates.map((c) => [c.id, c]));
    const movementIds: number[] = [];
    const jobItems: BuildItem[] = [];
    for (const item of input.items) {
      const crate = byId.get(item.crateId);
      if (!crate) throw Object.assign(new Error("Unknown crate"), { status: 400 });
      if (input.action === "OUT" && item.qty > crate.available) {
        const message = crate.available <= 0
          ? "Unable to add — there is no stock."
          : `Unable to add — only ${crate.available} in stock.`;
        throw Object.assign(new Error(message), { status: 400 });
      }
      if (input.action === "OUT") {
        crate.available -= item.qty;
        crate.reserved += item.qty;
        jobItems.push({
          crateId: crate.id,
          crateName: crate.name,
          code: crate.code,
          qty: item.qty,
          remaining: crate.available,
        });
        continue;
      }
      const inserted = await q<{ id: number }>(
        `insert into movements
           (realm, moved_on, action, crate_id, qty, who, client_name, job_type, awb_note, dog_name, awb_number, ready_by, created_by)
         values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
         returning id`,
        [
          realm(),
          input.date,
          input.action,
          item.crateId,
          item.qty,
          input.who,
          input.clientName || null,
          input.jobType || null,
          input.awbNote || null,
          input.dogName || "",
          input.awbNumber || "",
          input.readyBy || "",
          createdBy,
        ],
      );
      movementIds.push(asNumber(inserted[0]?.id));
      if (input.action === "IN") crate.atFinca += item.qty;
      if (input.action === "COUNT") crate.atFinca = item.qty;
    }
    if (input.action === "OUT") {
      const jobs = await q<{ id: number }>(
        `insert into build_jobs
           (realm, status, items, client_name, dog_name, job_type, awb_number, ready_by, requested_by, requested_by_email, notes, shipment_ref, stock_posted)
         values ($11, 'requested', $1::jsonb, $2, $3, $4, $5, $6, $7, $8, $9, $10, false)
         returning id`,
        [
          JSON.stringify(jobItems),
          input.clientName || "",
          input.dogName || "",
          input.jobType || "",
          input.awbNumber || "",
          input.readyBy || "",
          input.who,
          emailForStaff(input.who),
          input.awbNote || "",
          input.shipmentRef || null,
          realm(),
        ],
      );
      const jobId = asNumber(jobs[0]?.id);
      if (!jobId) throw new Error("Could not queue build job");
      for (const item of jobItems) {
        await q(
          "insert into stock_holds (realm, build_job_id, crate_id, qty) values ($1, $2, $3, $4)",
          [realm(), jobId, item.crateId, item.qty],
        );
      }
      await q(
        "insert into build_events (realm, build_job_id, from_status, to_status, who, note) values ($1, $2, null, 'requested', $3, $4)",
        [realm(), jobId, input.who, input.shipmentRef || ""],
      );
    }
  });
  return listCrates();
}

async function listCratesLocked(q: typeof sql): Promise<CrateStock[]> {
  const crates = await q<CrateRow>("select * from crates where realm = $1 order by sort_order, id for update", [realm()]);
  const movements = await q<{
    id: number;
    crate_id: number;
    action: Action;
    qty: number;
    moved_on: unknown;
  }>("select id, crate_id, action, qty, moved_on from movements where realm = $1 order by moved_on, id", [realm()]);
  const byCrate = new Map<number, Array<{ id: number; action: Action; qty: number; moved_on: string }>>();
  for (const move of movements) {
    const list = byCrate.get(move.crate_id) ?? [];
    list.push({
      id: move.id,
      action: move.action,
      qty: asNumber(move.qty),
      moved_on: asDate(move.moved_on),
    });
    byCrate.set(move.crate_id, list);
  }
  const mappedLocked = crates.map((crate) => {
    const computed = computeStock(asNumber(crate.start_stock), byCrate.get(crate.id) ?? []);
    return {
      id: crate.id,
      name: crate.name,
      code: crate.code,
      dimensions: crate.dimensions,
      priceEur: crate.price_eur == null ? null : Number(crate.price_eur),
      lowThreshold: asNumber(crate.low_threshold),
      startStock: asNumber(crate.start_stock),
      isOld: Boolean(crate.is_old),
      sortOrder: asNumber(crate.sort_order),
      ...identityFields(crate),
      atFinca: computed.atFinca,
      reserved: 0,
      available: computed.atFinca,
      inQty: computed.inQty,
      outQty: computed.outQty,
      status: statusFor(computed.atFinca, asNumber(crate.low_threshold)),
    };
  });
  return applyAvailability(mappedLocked, await reservedByCrate(q));
}

export async function upsertCrate(body: unknown): Promise<CrateStock[]> {
  if (!body || typeof body !== "object") throw Object.assign(new Error("Invalid request"), { status: 400 });
  const raw = body as Record<string, unknown>;
  const id = raw.id == null || raw.id === "" ? null : Number(raw.id);
  const name = cleanText(raw.name, 80);
  const code = cleanText(raw.code, 40) || "TBC";
  const dimensions = cleanText(raw.dimensions, 80);
  const priceRaw = raw.priceEur;
  const price =
    priceRaw == null || priceRaw === "" || String(priceRaw).toUpperCase() === "TBC"
      ? null
      : Number(priceRaw);
  const lowThreshold = Number(raw.lowThreshold ?? 5);
  const isOld = Boolean(raw.isOld);
  const startStock = raw.startStock == null || raw.startStock === "" ? 0 : Number(raw.startStock);
  if (!name) throw Object.assign(new Error("Crate name is required"), { status: 400 });
  if (!dimensions) throw Object.assign(new Error("Dimensions are required"), { status: 400 });
  if (price != null && (!Number.isFinite(price) || price < 0)) {
    throw Object.assign(new Error("Price must be a number or TBC"), { status: 400 });
  }
  if (!Number.isInteger(lowThreshold) || lowThreshold < 0) {
    throw Object.assign(new Error("Low-stock threshold must be 0 or more"), { status: 400 });
  }
  if (!Number.isInteger(startStock) || startStock < 0) {
    throw Object.assign(new Error("Start stock must be 0 or more"), { status: 400 });
  }
  const modelCode = cleanText(raw.modelCode, 40) || null;
  const dims = ["internalL", "internalW", "internalH", "externalL", "externalW", "externalH", "weightKg"].map((key) => {
    const value = raw[key];
    if (value == null || value === "") return null;
    const parsed = Number(value);
    if (!Number.isFinite(parsed) || parsed < 0) throw Object.assign(new Error("Dimensions and weight must be 0 or more"), { status: 400 });
    return parsed;
  });

  if (id) {
    await sql(
      `update crates
       set name = $2, code = $3, dimensions = $4, price_eur = $5, low_threshold = $6,
           is_old = $7, start_stock = $8, updated_at = now(),
           internal_l = $9, internal_w = $10, internal_h = $11,
           external_l = $12, external_w = $13, external_h = $14,
           weight_kg = $15, model_code = $16
       where id = $1 and realm = $17`,
      [id, name, code, dimensions, price, lowThreshold, isOld, startStock, ...dims, modelCode, realm()],
    );
  } else {
    const [{ max }] = await sql<{ max: number | null }>("select max(sort_order) as max from crates where realm = $1", [realm()]);
    await sql(
      `insert into crates (realm, name, code, dimensions, price_eur, low_threshold, start_stock, is_old, sort_order,
                           internal_l, internal_w, internal_h, external_l, external_w, external_h, weight_kg, model_code)
       values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17)`,
      [realm(), name, code, dimensions, price, lowThreshold, startStock, isOld, Number(max ?? 0) + 1, ...dims, modelCode],
    );
  }
  return listCrates();
}

const PHOTO_MAX_BYTES = 2 * 1024 * 1024;

type BuildJobRow = {
  id: number;
  status: string;
  items: unknown;
  client_name: string;
  dog_name: string;
  job_type: string;
  awb_number: string;
  ready_by: string;
  requested_by: string;
  requested_by_email: string;
  notes: string;
  created_at: unknown;
  built_by: string | null;
  built_at: unknown;
  has_photo: boolean | null;
  shipment_ref: string | null;
  stock_posted: boolean | null;
  building_by: string | null;
  building_at: unknown;
  dispatched_by: string | null;
  dispatched_at: unknown;
  cancelled_by: string | null;
  cancelled_at: unknown;
};

function asIso(value: unknown): string {
  if (!value) return "";
  const date = value instanceof Date ? value : new Date(String(value));
  return Number.isNaN(date.getTime()) ? "" : date.toISOString();
}

function parseItems(value: unknown): BuildItem[] {
  const raw = typeof value === "string" ? JSON.parse(value) : value;
  if (!Array.isArray(raw)) return [];
  return raw.map((item) => {
    const row = item && typeof item === "object" ? (item as Record<string, unknown>) : {};
    return {
      crateId: asNumber(row.crateId),
      crateName: String(row.crateName || ""),
      code: String(row.code || ""),
      qty: asNumber(row.qty),
      remaining: asNumber(row.remaining),
    };
  });
}

function mapBuildJob(row: BuildJobRow): BuildJob {
  return {
    id: asNumber(row.id),
    status: (["requested", "building", "ready", "dispatched", "cancelled"] as const).includes(row.status as BuildJob["status"])
      ? (row.status as BuildJob["status"])
      : "requested",
    shipmentRef: String(row.shipment_ref || ""),
    stockPosted: Boolean(row.stock_posted),
    buildingBy: String(row.building_by || ""),
    buildingAt: asIso(row.building_at),
    dispatchedBy: String(row.dispatched_by || ""),
    dispatchedAt: asIso(row.dispatched_at),
    cancelledBy: String(row.cancelled_by || ""),
    cancelledAt: asIso(row.cancelled_at),
    items: parseItems(row.items),
    clientName: String(row.client_name || ""),
    dogName: String(row.dog_name || ""),
    jobType: String(row.job_type || ""),
    awbNumber: String(row.awb_number || ""),
    readyBy: String(row.ready_by || ""),
    requestedBy: String(row.requested_by || ""),
    requestedByEmail: String(row.requested_by_email || ""),
    notes: String(row.notes || ""),
    createdAt: asIso(row.created_at),
    builtBy: String(row.built_by || ""),
    builtAt: asIso(row.built_at),
    hasPhoto: Boolean(row.has_photo),
  };
}

const BUILD_SELECT = `select id, status, items, client_name, dog_name, job_type, awb_number, ready_by,
            requested_by, requested_by_email, notes, created_at, built_by, built_at,
            shipment_ref, stock_posted, building_by, building_at, dispatched_by, dispatched_at,
            cancelled_by, cancelled_at,
            (photo_bytes is not null) as has_photo
     from build_jobs`;

export async function listBuildJobs(): Promise<{ pending: BuildJob[]; built: BuildJob[]; pendingCount: number; cratesLeft: number }> {
  const pendingRows = await sql<BuildJobRow>(
    `${BUILD_SELECT}
     where realm = $1 and status in ('requested', 'building', 'ready')
     order by
       case when coalesce(ready_by, '') = '' then 1 else 0 end,
       ready_by asc,
       created_at asc,
       id asc`,
    [realm()],
  );
  const builtRows = await sql<BuildJobRow>(
    `${BUILD_SELECT}
     where realm = $1 and status = 'dispatched'
     order by built_at desc nulls last, id desc`,
    [realm()],
  );
  const pending = pendingRows.map(mapBuildJob);
  const built = builtRows.map(mapBuildJob);
  return {
    pending,
    built,
    pendingCount: pending.length,
    cratesLeft: pending.reduce((sum, job) => sum + job.items.reduce((inner, item) => inner + item.qty, 0), 0),
  };
}

export async function getBuildJob(id: number): Promise<BuildJob | null> {
  const rows = await sql<BuildJobRow>(`${BUILD_SELECT} where id = $1 and realm = $2`, [id, realm()]);
  return rows[0] ? mapBuildJob(rows[0]) : null;
}

export function sniffPhoto(bytes: Buffer): BuildPhoto["contentType"] | null {
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "image/jpeg";
  if (
    bytes.length >= 8 &&
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a
  ) {
    return "image/png";
  }
  if (
    bytes.length >= 12 &&
    bytes.toString("ascii", 0, 4) === "RIFF" &&
    bytes.toString("ascii", 8, 12) === "WEBP"
  ) {
    return "image/webp";
  }
  return null;
}

export function asPhotoBuffer(value: unknown): Buffer | null {
  if (!value) return null;
  if (Buffer.isBuffer(value)) return value;
  if (value instanceof Uint8Array) return Buffer.from(value);
  if (typeof value === "string") {
    if (value.startsWith("\\x")) return Buffer.from(value.slice(2), "hex");
    return Buffer.from(value, "base64");
  }
  return null;
}

export async function getBuildPhoto(id: number): Promise<BuildPhoto | null> {
  const rows = await sql<{ photo_bytes: unknown; photo_content_type: string | null }>(
    "select photo_bytes, photo_content_type from build_jobs where id = $1 and realm = $2 and status in ('ready', 'dispatched')",
    [id, realm()],
  );
  const row = rows[0];
  if (!row) return null;
  const bytes = asPhotoBuffer(row.photo_bytes);
  if (!bytes || bytes.length === 0) return null;
  const sniffed = sniffPhoto(bytes);
  if (!sniffed) return null;
  return { bytes, contentType: sniffed };
}

export async function completeBuildJob(
  id: number,
  builtBy: string,
  builtAt: Date,
  photo: Buffer,
): Promise<BuildJob> {
  const name = cleanText(builtBy, 80);
  if (!name) throw Object.assign(new Error("Builder name is required"), { status: 400 });
  if (!(builtAt instanceof Date) || Number.isNaN(builtAt.getTime())) {
    throw Object.assign(new Error("Use a valid built date and time"), { status: 400 });
  }
  if (photo.length === 0) throw Object.assign(new Error("A photo of the built crate is required."), { status: 400 });
  if (photo.length > PHOTO_MAX_BYTES) throw Object.assign(new Error("Photo must be 2 MB or smaller"), { status: 400 });
  const contentType = sniffPhoto(photo);
  if (!contentType) throw Object.assign(new Error("Photo must be a JPEG, PNG, or WebP image"), { status: 400 });

  await withTransaction(async (q) => {
    const rows = await q<{ id: number; status: string }>(
      "select id, status from build_jobs where id = $1 and realm = $2 for update",
      [id, realm()],
    );
    const job = rows[0];
    if (!job) throw Object.assign(new Error("That build job is missing"), { status: 400 });
    if (job.status !== "requested" && job.status !== "building") {
      throw Object.assign(new Error("That crate is already marked ready"), { status: 409 });
    }
    await q(
      `update build_jobs
       set status = 'ready', built_by = $2, built_at = $3, photo_bytes = $4, photo_content_type = $5
       where id = $1`,
      [id, name, builtAt.toISOString(), photo, contentType],
    );
    await q(
      "insert into build_events (realm, build_job_id, from_status, to_status, who, note) values ($1, $2, $3, 'ready', $4, '')",
      [realm(), id, job.status, name],
    );
  });
  const saved = await getBuildJob(id);
  if (!saved) throw new Error("Could not save");
  return saved;
}

export async function deleteBuiltJob(id: number): Promise<boolean> {
  return withTransaction(async (q) => {
    const rows = await q<{ id: number; status: string }>(
      "select id, status from build_jobs where id = $1 and realm = $2 for update",
      [id, realm()],
    );
    const job = rows[0];
    if (!job || (job.status !== "ready" && job.status !== "dispatched")) return false;
    await q("update movements set build_job_id = null where build_job_id = $1", [id]);
    await q("delete from stock_holds where build_job_id = $1", [id]);
    await q("delete from build_events where build_job_id = $1", [id]);
    await q("delete from build_jobs where id = $1", [id]);
    return true;
  });
}

export async function setBuildStatus(id: number, next: "building" | "dispatched", who: string): Promise<BuildJob> {
  const actor = cleanText(who, 80);
  if (!actor) throw Object.assign(new Error("Choose who is logging this"), { status: 400 });
  await withTransaction(async (q) => {
    const rows = await q<{ id: number; status: string; stock_posted: boolean; items: unknown; requested_by: string; client_name: string; dog_name: string; job_type: string; awb_number: string; ready_by: string; notes: string }>(
      "select id, status, stock_posted, items, requested_by, client_name, dog_name, job_type, awb_number, ready_by, notes from build_jobs where id = $1 and realm = $2 for update",
      [id, realm()],
    );
    const job = rows[0];
    if (!job) throw Object.assign(new Error("That build job is missing"), { status: 404 });
    if (next === "building") {
      if (job.status !== "requested") throw Object.assign(new Error("Only a requested job can start building"), { status: 409 });
      await q("update build_jobs set status = 'building', building_at = now(), building_by = $2 where id = $1", [id, actor]);
    } else {
      if (job.status !== "ready") throw Object.assign(new Error("Only a ready job can be dispatched"), { status: 409 });
      if (!job.stock_posted) {
        const crates = await listCratesLocked(q);
        const byId = new Map(crates.map((crate) => [crate.id, crate]));
        for (const item of parseItems(job.items)) {
          const crate = byId.get(item.crateId);
          if (!crate) throw Object.assign(new Error("Unknown crate"), { status: 400 });
          if (item.qty > crate.atFinca) throw Object.assign(new Error("Unable to add — there is no stock."), { status: 400 });
          await q(
            `insert into movements
               (realm, moved_on, action, crate_id, qty, who, client_name, job_type, awb_note, dog_name, awb_number, ready_by, created_by, build_job_id)
             values ($12, current_date, 'OUT', $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)`,
            [item.crateId, item.qty, actor, job.client_name, job.job_type, job.notes, job.dog_name, job.awb_number, job.ready_by, actor, id, realm()],
          );
          crate.atFinca -= item.qty;
        }
        await q("update stock_holds set released_at = now() where build_job_id = $1 and released_at is null", [id]);
      }
      await q(
        "update build_jobs set status = 'dispatched', dispatched_at = now(), dispatched_by = $2, stock_posted = true where id = $1",
        [id, actor],
      );
    }
    await q(
      "insert into build_events (realm, build_job_id, from_status, to_status, who) values ($1, $2, $3, $4, $5)",
      [realm(), id, job.status, next, actor],
    );
  });
  const saved = await getBuildJob(id);
  if (!saved) throw new Error("Could not save");
  return saved;
}

export async function cancelBuildJob(id: number, who: string): Promise<BuildJob> {
  const actor = cleanText(who, 80) || "staff";
  await withTransaction(async (q) => {
    const rows = await q<{ id: number; status: string; stock_posted: boolean; items: unknown; requested_by: string }>(
      "select id, status, stock_posted, items, requested_by from build_jobs where id = $1 and realm = $2 for update",
      [id, realm()],
    );
    const job = rows[0];
    if (!job) throw Object.assign(new Error("That build job is missing"), { status: 404 });
    if (job.status === "cancelled") return;
    if (job.status === "dispatched") throw Object.assign(new Error("A dispatched job cannot be cancelled"), { status: 409 });
    if (job.stock_posted) {
      for (const item of parseItems(job.items)) {
        await q(
          `insert into movements (realm, moved_on, action, crate_id, qty, who, awb_note, created_by, build_job_id)
           values ($5, current_date, 'IN', $1, $2, $3, 'Cancelled request', $3, $4)`,
          [item.crateId, item.qty, actor, id, realm()],
        );
      }
    }
    await q("update stock_holds set released_at = now() where build_job_id = $1 and released_at is null", [id]);
    await q(
      "update build_jobs set status = 'cancelled', cancelled_at = now(), cancelled_by = $2 where id = $1 and status <> 'cancelled'",
      [id, actor],
    );
    await q(
      "insert into build_events (realm, build_job_id, from_status, to_status, who, note) values ($1, $2, $3, 'cancelled', $4, 'reservation released')",
      [realm(), id, job.status, actor],
    );
  });
  const saved = await getBuildJob(id);
  if (!saved) throw new Error("Could not save");
  return saved;
}

export async function listBuildEvents(): Promise<Array<{ id: number; buildJobId: number; fromStatus: string; toStatus: string; who: string; note: string; createdAt: string }>> {
  const rows = await sql<{ id: number; build_job_id: number; from_status: string | null; to_status: string; who: string; note: string; created_at: unknown }>(
    "select id, build_job_id, from_status, to_status, who, note, created_at from build_events where realm = $1 order by id desc",
    [realm()],
  );
  return rows.map((row) => ({
    id: asNumber(row.id),
    buildJobId: asNumber(row.build_job_id),
    fromStatus: String(row.from_status || ""),
    toStatus: row.to_status,
    who: row.who,
    note: row.note,
    createdAt: asIso(row.created_at),
  }));
}

export type IncomingDelivery = {
  id: number;
  crateId: number;
  crateName: string;
  qty: number;
  expectedOn: string;
  supplier: string;
  note: string;
  receivedAt: string;
};

export type ReorderRow = {
  crateId: number;
  name: string;
  code: string;
  available: number;
  physical: number;
  reserved: number;
  incoming: number;
  lowThreshold: number;
  weeklyOut: number;
  suggested: number;
  working: string;
};

export async function listIncoming(): Promise<IncomingDelivery[]> {
  const rows = await sql<{
    id: number; crate_id: number; crate_name: string; qty: number; expected_on: unknown;
    supplier: string; note: string; received_at: unknown;
  }>(
    `select d.id, d.crate_id, c.name as crate_name, d.qty, d.expected_on, d.supplier, d.note, d.received_at
     from incoming_deliveries d join crates c on c.id = d.crate_id
     where d.realm = $1
     order by d.received_at nulls first, d.expected_on nulls last, d.id`,
    [realm()],
  );
  return rows.map((row) => ({
    id: asNumber(row.id),
    crateId: asNumber(row.crate_id),
    crateName: row.crate_name,
    qty: asNumber(row.qty),
    expectedOn: row.expected_on ? asDate(row.expected_on) : "",
    supplier: row.supplier || "",
    note: row.note || "",
    receivedAt: asIso(row.received_at),
  }));
}

export async function addIncoming(body: unknown, createdBy: string): Promise<IncomingDelivery[]> {
  if (!body || typeof body !== "object") throw Object.assign(new Error("Invalid request"), { status: 400 });
  const raw = body as Record<string, unknown>;
  const crateId = Number(raw.crateId);
  const qty = Number(raw.qty);
  const expectedOn = cleanText(raw.expectedOn, 10);
  if (!Number.isInteger(crateId) || crateId <= 0) throw Object.assign(new Error("Choose a crate"), { status: 400 });
  if (!Number.isInteger(qty) || qty <= 0) throw Object.assign(new Error("Quantity must be at least 1"), { status: 400 });
  if (expectedOn && !/^\d{4}-\d{2}-\d{2}$/.test(expectedOn)) throw Object.assign(new Error("Use a valid expected date"), { status: 400 });
  await sql(
    `insert into incoming_deliveries (realm, crate_id, qty, expected_on, supplier, note, created_by)
     values ($1, $2, $3, $4, $5, $6, $7)`,
    [realm(), crateId, qty, expectedOn || null, cleanText(raw.supplier, 80), cleanText(raw.note, 200), createdBy],
  );
  return listIncoming();
}

export async function receiveIncoming(id: number, who: string): Promise<IncomingDelivery[]> {
  await withTransaction(async (q) => {
    const rows = await q<{ id: number; crate_id: number; qty: number; received_at: unknown }>(
      "select id, crate_id, qty, received_at from incoming_deliveries where id = $1 and realm = $2 for update",
      [id, realm()],
    );
    const row = rows[0];
    if (!row) throw Object.assign(new Error("Delivery not found"), { status: 404 });
    if (row.received_at) return;
    await q(
      `insert into movements (realm, moved_on, action, crate_id, qty, who, awb_note, created_by)
       values ($4, current_date, 'IN', $1, $2, $3, 'Incoming delivery', $3)`,
      [row.crate_id, row.qty, cleanText(who, 80) || "staff", realm()],
    );
    await q("update incoming_deliveries set received_at = now() where id = $1 and received_at is null", [id]);
  });
  return listIncoming();
}

export async function reorderRows(): Promise<ReorderRow[]> {
  const crates = await listCrates();
  const usage = await sql<{ crate_id: number; qty: number }>(
    `select crate_id, coalesce(sum(qty), 0) as qty
     from movements
     where realm = $1 and action = 'OUT' and moved_on >= current_date - interval '56 days'
     group by crate_id`,
    [realm()],
  );
  const incoming = await sql<{ crate_id: number; qty: number }>(
    `select crate_id, coalesce(sum(qty), 0) as qty
     from incoming_deliveries where realm = $1 and received_at is null group by crate_id`,
    [realm()],
  );
  const outBy = new Map(usage.map((row) => [asNumber(row.crate_id), asNumber(row.qty)]));
  const inBy = new Map(incoming.map((row) => [asNumber(row.crate_id), asNumber(row.qty)]));
  return crates
    .filter((crate) => !crate.isOld && crate.available <= crate.lowThreshold)
    .map((crate) => {
      const weeklyOut = (outBy.get(crate.id) ?? 0) / 8;
      const incomingQty = inBy.get(crate.id) ?? 0;
      const raw = weeklyOut * 4 + crate.reserved - crate.atFinca - incomingQty;
      const suggested = Math.max(0, Math.ceil(raw));
      return {
        crateId: crate.id,
        name: crate.name,
        code: crate.code,
        available: crate.available,
        physical: crate.atFinca,
        reserved: crate.reserved,
        incoming: incomingQty,
        lowThreshold: crate.lowThreshold,
        weeklyOut,
        suggested,
        working: `ceil(max(0, ${weeklyOut.toFixed(2)} x 4 + ${crate.reserved} - ${crate.atFinca} - ${incomingQty})) = ${suggested}`,
      };
    });
}
