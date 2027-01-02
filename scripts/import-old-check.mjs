import { createServer } from "node:http";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";

const email = "fixture@example.com";
const password = "fixture-password-not-real";
const famMatch = "11111111-1111-4111-8111-111111111111";
const famNew = "22222222-2222-4222-8222-222222222222";
const famShare = "33333333-3333-4333-8333-333333333333";
const petKeep = "44444444-4444-4444-8444-444444444444";
const petThor = "55555555-5555-4555-8555-555555555555";
const petSnowy = "66666666-6666-4666-8666-666666666666";
const petOther = "77777777-7777-4777-8777-777777777777";
const bookShareA = "88888888-8888-4888-8888-888888888888";
const bookShareB = "99999999-9999-4999-8999-999999999999";
const bookClash = "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa";
const bookBadCage = "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb";
const bookBad = "cccccccc-cccc-4ccc-8ccc-cccccccccccc";
const noteId = "dddddddd-dddd-4ddd-8ddd-dddddddddddd";
const prodFam = "eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee";
const prodPet = "ffffffff-ffff-4fff-8fff-ffffffffffff";
const prodBook = "12121212-1212-4121-8121-121212121212";

const dump = {
  families: [
    { id: famMatch, name: "Ana Lopez", phone: "600 111 222" },
    { id: famNew, name: "Ben", phone: "600333444" },
    { id: famShare, name: "Cora Diaz", phone: "600555666" },
  ],
  pets: [
    { id: petKeep, family_id: famMatch, species: "dog", name: "Nube", breed: "Podenco", size: "M", food: "new food", meds: "", notes: "old notes", alerts: [], alerts_note: "" },
    { id: petThor, family_id: famShare, species: "dog", name: "Thor", breed: "", size: "G", food: "", meds: "", notes: "", alerts: [], alerts_note: "" },
    { id: petSnowy, family_id: famShare, species: "dog", name: "Snowy", breed: "", size: "M", food: "", meds: "", notes: "", alerts: [], alerts_note: "" },
    { id: petOther, family_id: famNew, species: "dog", name: "Lola", breed: "", size: "P", food: "", meds: "", notes: "", alerts: [], alerts_note: "" },
  ],
  bookings: [
    { id: bookShareA, family_id: famShare, pet_ids: [petThor], cage: "J2", start_date: "2027-02-01", end_date: "2027-02-05", grooming_ids: [], vet_ids: [] },
    { id: bookShareB, family_id: famShare, pet_ids: [petSnowy], cage: "J2", start_date: "2027-02-02", end_date: "2027-02-04", grooming_ids: [], vet_ids: [] },
    { id: bookClash, family_id: famNew, pet_ids: [petOther], cage: "J1", start_date: "2027-03-01", end_date: "2027-03-04", grooming_ids: [], vet_ids: [] },
    { id: bookBadCage, family_id: famNew, pet_ids: [petOther], cage: "ZZ9", start_date: "2027-04-01", end_date: "2027-04-03", grooming_ids: [], vet_ids: [] },
    { id: bookBad, family_id: famNew, pet_ids: [petOther], cage: "J3", start_date: "nope", end_date: "2027-04-03", grooming_ids: [], vet_ids: [] },
  ],
  observations: [
    { id: noteId, pet_id: petKeep, at: "2026-12-01T10:00:00.000Z", tags: ["noteat"], text: "Ate less", kind: "note", issue_id: null, status: "" },
  ],
};

const mock = createServer((req, res) => {
  const url = new URL(req.url || "/", "http://127.0.0.1");
  if (req.method === "POST" && url.pathname === "/auth/v1/token") {
    let body = "";
    req.on("data", (chunk) => { body += chunk; });
    req.on("end", () => {
      const parsed = JSON.parse(body || "{}");
      if (parsed.email === email && parsed.password === password) {
        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify({ access_token: "fixture-token" }));
      } else {
        res.writeHead(400, { "content-type": "application/json" });
        res.end(JSON.stringify({ error: "invalid" }));
      }
    });
    return;
  }
  if (req.method !== "GET" || req.headers.authorization !== "Bearer fixture-token") {
    res.writeHead(401);
    res.end("no");
    return;
  }
  const table = url.pathname.replace("/rest/v1/", "");
  const rows = dump[table];
  if (!rows) {
    res.writeHead(404);
    res.end("missing");
    return;
  }
  res.writeHead(200, { "content-type": "application/json" });
  res.end(JSON.stringify(rows));
});

await new Promise((resolve) => mock.listen(0, "127.0.0.1", resolve));
const port = mock.address().port;

const child = spawn("npx", ["--yes", "tsx", "scripts/import-old-run.ts"], {
  cwd: path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."),
  env: {
    ...process.env,
    NODE_ENV: "production",
    CURSOR_APP_ID: "",
    DATABASE_URL: "",
    OLD_BOARDING_URL: `http://127.0.0.1:${port}`,
    OLD_BOARDING_KEY: "fixture-key",
    OLD_BOARDING_AUTO: "1",
    OLD_BOARDING_EMAIL: email,
    OLD_BOARDING_PASSWORD: password,
    FIXTURE_PROD_FAM: prodFam,
    FIXTURE_PROD_PET: prodPet,
    FIXTURE_PROD_BOOK: prodBook,
  },
  stdio: "inherit",
});

const code = await new Promise((resolve) => child.on("exit", resolve));
mock.close();
if (code !== 0) process.exit(code || 1);
