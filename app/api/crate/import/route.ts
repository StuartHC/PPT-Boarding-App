import { crateGate, requireCrateManager } from "@/src/lib/crate-gate";
import { json } from "@/src/lib/guard";
import { sql } from "@/src/lib/db";
import { setCrateRealm } from "@/src/lib/crate-stock";

export const dynamic = "force-dynamic";

const ORIGIN = "https://crate-stock.apps.grok.bot";

function cookieFrom(response: Response): string {
  const raw = response.headers.getSetCookie?.() || [];
  const header = raw.length ? raw : [response.headers.get("set-cookie") || ""];
  return header.map((item) => item.split(";")[0]).filter(Boolean).join("; ");
}

async function crateFetch(path: string, cookie: string, init: RequestInit = {}): Promise<Response> {
  return fetch(`${ORIGIN}${path}`, {
    ...init,
    headers: { ...(init.headers || {}), cookie, origin: ORIGIN, accept: "application/json" },
    cache: "no-store",
  });
}

export async function POST(request: Request) {
  const auth = await crateGate(request);
  if (!auth.ok) return auth.response;
  const denied = requireCrateManager(auth);
  if (denied) return denied;
  let name = "";
  let pin = "";
  try {
    const body = await request.json();
    name = String(body?.name || "").trim();
    pin = String(body?.pin || "");
  } catch {
    return json({ error: "Enter the crate-stock name and PIN" }, 400);
  }
  if (!name || !/^\d{4,6}$/.test(pin)) return json({ error: "Enter the crate-stock name and PIN" }, 400);

  const staffRes = await fetch(`${ORIGIN}/api/auth/staff`, { headers: { origin: ORIGIN }, cache: "no-store" });
  let staffId = 0;
  if (staffRes.ok) {
    const staffBody = await staffRes.json().catch(() => ({}));
    const match = Array.isArray(staffBody.staff) ? staffBody.staff.find((row: { name?: string; id?: number }) => row.name === name) : null;
    staffId = Number(match?.id || 0);
  }
  const loginBody = staffId ? { staffId, pin, name } : { pin, name };
  const login = await fetch(`${ORIGIN}/api/auth/pin`, {
    method: "POST",
    headers: { "content-type": "application/json", origin: ORIGIN },
    body: JSON.stringify(loginBody),
  });
  if (!login.ok) return json({ error: "crate-stock sign-in failed" }, 401);
  const cookie = cookieFrom(login);
  if (!cookie) return json({ error: "crate-stock sign-in failed" }, 401);

  const [stockRes, moveRes, buildRes] = await Promise.all([
    crateFetch("/api/stock", cookie),
    crateFetch("/api/movements", cookie),
    crateFetch("/api/builds", cookie),
  ]);
  if (!stockRes.ok || !moveRes.ok || !buildRes.ok) return json({ error: "Could not read crate-stock" }, 502);
  const stock = await stockRes.json();
  const moves = await moveRes.json();
  const builds = await buildRes.json();
  const crates = Array.isArray(stock.crates) ? stock.crates : [];
  const movements = Array.isArray(moves.movements) ? moves.movements : [];
  const jobs = [...(builds.pending || []), ...(builds.built || [])];
  setCrateRealm(auth.realm);

  const idMap = new Map<number, number>();
  let crateCount = 0;
  for (const crate of crates) {
    const sourceId = Number(crate.id);
    const existing = await sql<{ id: number }>("select id from crates where realm = $1 and source_id = $2", [auth.realm, sourceId]);
    let localId = existing[0]?.id;
    if (!localId) {
      const inserted = await sql<{ id: number }>(
        `insert into crates (realm, name, code, dimensions, price_eur, low_threshold, start_stock, is_old, sort_order,
            internal_l, internal_w, internal_h, external_l, external_w, external_h, weight_kg, model_code, source_id)
         values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18)
         on conflict (realm, name) do update set code = excluded.code, source_id = excluded.source_id
         returning id`,
        [auth.realm, crate.name, crate.code || "TBC", crate.dimensions || "", crate.priceEur ?? null, crate.lowThreshold ?? 5, crate.startStock ?? 0, Boolean(crate.isOld), crate.sortOrder ?? 0, crate.internalL ?? null, crate.internalW ?? null, crate.internalH ?? null, crate.externalL ?? null, crate.externalW ?? null, crate.externalH ?? null, crate.weightKg ?? null, crate.modelCode || null, sourceId],
      );
      localId = inserted[0]?.id;
    }
    if (localId) {
      idMap.set(sourceId, localId);
      crateCount += 1;
    }
  }

  let jobCount = 0;
  const jobMap = new Map<number, number>();
  for (const job of jobs) {
    const sourceId = Number(job.id);
    const existing = await sql<{ id: number }>("select id from build_jobs where realm = $1 and source_id = $2", [auth.realm, sourceId]);
    let localId = existing[0]?.id;
    if (!localId) {
      const items = (job.items || []).map((item: { crateId: number; crateName: string; code: string; qty: number; remaining: number }) => ({
        ...item,
        crateId: idMap.get(Number(item.crateId)) || item.crateId,
      }));
      const inserted = await sql<{ id: number }>(
        `insert into build_jobs (realm, status, items, client_name, dog_name, job_type, awb_number, ready_by, requested_by, requested_by_email, notes, shipment_ref, stock_posted, built_by, built_at, source_id)
         values ($1,$2,$3::jsonb,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16) returning id`,
        [auth.realm, job.status || "requested", JSON.stringify(items), job.clientName || "", job.dogName || "", job.jobType || "", job.awbNumber || "", job.readyBy || "", job.requestedBy || "", job.requestedByEmail || "", job.notes || "", job.shipmentRef || null, Boolean(job.stockPosted), job.builtBy || null, job.builtAt || null, sourceId],
      );
      localId = inserted[0]?.id;
      if (localId && job.hasPhoto) {
        const photo = await crateFetch(`/api/builds/${sourceId}/photo`, cookie);
        if (photo.ok) {
          const bytes = Buffer.from(await photo.arrayBuffer());
          const type = photo.headers.get("content-type") || "";
          if (type === "image/jpeg" || type === "image/png" || type === "image/webp") {
            await sql("update build_jobs set photo_bytes = $1, photo_content_type = $2 where id = $3", [bytes, type, localId]);
          }
        }
      }
      if (localId && ["requested", "building", "ready"].includes(String(job.status)) && !job.stockPosted) {
        for (const item of items) {
          if (item.crateId && item.qty > 0) {
            await sql(
              "insert into stock_holds (realm, build_job_id, crate_id, qty) values ($1,$2,$3,$4) on conflict (build_job_id, crate_id) do nothing",
              [auth.realm, localId, item.crateId, item.qty],
            );
          }
        }
      }
    }
    if (localId) {
      jobMap.set(sourceId, localId);
      jobCount += 1;
    }
  }

  let moveCount = 0;
  for (const move of movements) {
    const sourceId = Number(move.id);
    const crateId = idMap.get(Number(move.crate_id));
    if (!crateId) continue;
    const existing = await sql<{ id: number }>("select id from movements where realm = $1 and source_id = $2", [auth.realm, sourceId]);
    if (!existing.length) {
      await sql(
        `insert into movements (realm, moved_on, action, crate_id, qty, who, client_name, job_type, awb_note, dog_name, awb_number, ready_by, build_job_id, source_id, created_by)
         values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15)`,
        [auth.realm, String(move.moved_on).slice(0, 10), move.action, crateId, move.qty, move.who || "", move.client_name || null, move.job_type || null, move.awb_note || null, move.dogName || move.dog_name || "", move.awbNumber || move.awb_number || "", move.readyBy || move.ready_by || "", move.buildJobId ? jobMap.get(Number(move.buildJobId)) || null : null, sourceId, "import"],
      );
    }
    moveCount += 1;
  }

  return json({ ok: true, crates: crateCount, movements: moveCount, jobs: jobCount });
}
