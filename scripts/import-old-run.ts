import { sql } from "../src/lib/db";
import { previewImport, runAutoImport, runImport } from "../src/lib/import-old";

const email = "fixture@example.com";
const password = "fixture-password-not-real";
const prodFam = process.env.FIXTURE_PROD_FAM || "";
const prodPet = process.env.FIXTURE_PROD_PET || "";
const prodBook = process.env.FIXTURE_PROD_BOOK || "";

function fail(message: string): never {
  console.error(message);
  process.exit(1);
}

async function main() {
await sql("delete from observations where realm = 'production' and created_by in ('fixture', 'auto-import', 'test')");
await sql("delete from bookings where realm = 'production' and created_by in ('fixture', 'auto-import', 'test')");
await sql("delete from pets where realm = 'production' and created_by in ('fixture', 'auto-import', 'test')");
await sql("delete from families where realm = 'production' and created_by in ('fixture', 'auto-import', 'test')");
await sql("delete from import_state where key in ('old-app-auto', 'old-app-result')");

await sql(
  "insert into families (id, realm, name, first_name, surname, phone, created_by) values ($1, 'production', 'Ana Lopez', 'Ana', 'Lopez', '600111222', 'fixture')",
  [prodFam],
);
await sql(
  "insert into pets (id, realm, family_id, species, name, breed, size, notes, created_by) values ($1, 'production', $2, 'dog', 'Nube', '', 'M', 'keep production notes', 'fixture')",
  [prodPet, prodFam],
);
await sql(
  "insert into bookings (id, realm, family_id, pet_ids, cage, start_date, end_date, created_by) values ($1, 'production', $2, $3::uuid[], 'J1', '2027-03-02', '2027-03-06', 'fixture')",
  [prodBook, prodFam, [prodPet]],
);

const preview = await previewImport("production", email, password);
if (preview.clientsNew !== 2 || preview.clientsMatched !== 1) fail(`preview clients ${preview.clientsNew}/${preview.clientsMatched}`);
if (preview.petsNew !== 3 || preview.petsMatched !== 1) fail(`preview pets ${preview.petsNew}/${preview.petsMatched}`);
if (preview.bookingsNew !== 3) fail(`preview bookings ${preview.bookingsNew}`);
if (preview.notesNew !== 1) fail(`preview notes ${preview.notesNew}`);
if (preview.overlapsOld < 2) fail(`preview old overlaps ${preview.overlapsOld}`);
if (preview.overlapsProduction < 1) fail(`preview production overlaps ${preview.overlapsProduction}`);
if (preview.sameFamilyShares < 2) fail(`preview same family ${preview.sameFamilyShares}`);
if (preview.unmappedKennels !== 1) fail(`preview unmapped ${preview.unmappedKennels}`);
if (preview.invalid < 1) fail(`preview invalid ${preview.invalid}`);

const before = await sql<{ n: string }>("select count(*)::text as n from families where realm = 'production'");
const imported = await runImport("production", "test", email, password);
if (!imported.snapshotId) fail("missing snapshot");
const notes = await sql<{ notes: string }>("select notes from pets where id = $1", [prodPet]);
if (notes[0]?.notes !== "keep production notes") fail("production notes were overwritten");
const overlaps = await sql<{ overlap_open: boolean; overlap_same_family: boolean; mix_fams: string[] }>(
  "select overlap_open, overlap_same_family, mix_fams from bookings where source_id <> '' and overlap_open = true",
);
if (overlaps.length < 3) fail(`overlap marks ${overlaps.length}`);
if (overlaps.some((row) => (row.mix_fams || []).length)) fail("overlap was treated as share approval");
if (!overlaps.some((row) => row.overlap_same_family)) fail("same-family share was not marked");
const snaps = await sql<{ n: string }>("select count(*)::text as n from import_snapshots");
if (Number(snaps[0]?.n || 0) < 1) fail("snapshot missing");

const again = await runImport("production", "test", email, password);
if (again.clientsNew || again.petsNew || again.bookingsNew || again.notesNew) fail("second import was not idempotent");

await sql("delete from import_state where key = 'old-app-auto'");
await runAutoImport();
const flag = await sql<{ value: string }>("select value from import_state where key = 'old-app-auto'");
if (flag[0]?.value !== "done") fail("auto import flag was not set");
const audit = await sql<{ detail: string }>("select detail from audit_log where action = 'import-old-app' order by at desc limit 1");
if (!audit.length) fail("audit missing");
if ((audit[0].detail || "").includes(password) || (audit[0].detail || "").includes(email)) fail("audit stored credentials");

const after = await sql<{ n: string }>("select count(*)::text as n from families where realm = 'production' and source_id <> ''");
console.log(JSON.stringify({ preview, imported: { clientsNew: imported.clientsNew, petsNew: imported.petsNew, bookingsNew: imported.bookingsNew, notesNew: imported.notesNew }, familiesBefore: before[0]?.n, sourcedFamilies: after[0]?.n }));
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : "test failed");
  process.exit(1);
});
