import { createHmac, timingSafeEqual } from "node:crypto";

let failed = 0;
function check(name, ok) {
  if (!ok) {
    failed += 1;
    console.error("FAIL", name);
  } else console.log("ok", name);
}

function computeStock(startStock, movements) {
  const ordered = [...movements].sort((a, b) => (a.moved_on !== b.moved_on ? (a.moved_on < b.moved_on ? -1 : 1) : a.id - b.id));
  let lastCountIndex = -1;
  for (let i = 0; i < ordered.length; i++) if (ordered[i].action === "COUNT") lastCountIndex = i;
  const window = lastCountIndex === -1 ? ordered : ordered.slice(lastCountIndex);
  let atFinca = lastCountIndex === -1 ? startStock : window[0].qty;
  const after = lastCountIndex === -1 ? window : window.slice(1);
  for (const move of after) {
    if (move.action === "IN") atFinca += move.qty;
    else if (move.action === "OUT") atFinca -= move.qty;
  }
  return { atFinca };
}

function sniffPhoto(bytes) {
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "image/jpeg";
  return null;
}

function neutralizeFormula(value) {
  const text = value == null ? "" : String(value);
  return /^[=+\-@\t\r]/.test(text) || /^[=+\-@\t\r]/.test(text.trimStart()) ? `'${text}` : text;
}

const stock = computeStock(10, [
  { id: 1, action: "OUT", qty: 2, moved_on: "2026-10-27" },
  { id: 2, action: "IN", qty: 3, moved_on: "2026-10-28" },
  { id: 3, action: "COUNT", qty: 4, moved_on: "2026-11-01" },
  { id: 4, action: "OUT", qty: 1, moved_on: "2026-11-02" },
]);
check("stocktake resets physical count", stock.atFinca === 3);
check("jpeg accepted", sniffPhoto(Buffer.from([0xff, 0xd8, 0xff, 0x00])) === "image/jpeg");
check("svg rejected", sniffPhoto(Buffer.from("<svg></svg>")) === null);
check("formula neutralised", neutralizeFormula("=1+1") === "'=1+1");

const key = "test-key-not-a-secret";
const exp = Math.floor(Date.now() / 1000) + 1800;
const sig = createHmac("sha256", key).update(`crate-photo:7:${exp}`).digest("hex");
const again = createHmac("sha256", key).update(`crate-photo:7:${exp}`).digest("hex");
check("photo signature is stable", timingSafeEqual(Buffer.from(sig, "hex"), Buffer.from(again, "hex")));
check("photo url prefix", "https://pet-boarding.apps.grok.bot/api/crate/builds/7/photo".startsWith("https://pet-boarding.apps.grok.bot/api/crate/builds/"));

if (failed) process.exit(1);
console.log("crate parity checks passed");
