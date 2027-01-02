import ExcelJS from "exceljs";
import { listBuildEvents, listCrates, listMovements } from "./crate-stock";

const FORMULA_PREFIX = /^[=+\-@\t\r]/;

export function neutralizeFormula(value: unknown): string {
  const text = value == null ? "" : String(value);
  if (FORMULA_PREFIX.test(text) || FORMULA_PREFIX.test(text.trimStart())) return `'${text}`;
  return text;
}

export function csvEscape(value: unknown): string {
  const text = neutralizeFormula(value);
  if (/[",\n\r]/.test(text)) return `"${text.replace(/"/g, '""')}"`;
  return text;
}

function sheetCell(value: unknown): string | number {
  if (typeof value === "number") return value;
  return neutralizeFormula(value);
}

export async function buildWorkbook(): Promise<Buffer> {
  const crates = await listCrates();
  const moves = await listMovements({});
  const wb = new ExcelJS.Workbook();
  wb.creator = "Premier Pet Travel";
  const stock = wb.addWorksheet("STOCK");
  stock.addRow(["PPT  /  CRATE STOCK"]);
  stock.addRow([]);
  stock.addRow(["Crates at the finca"]);
  stock.addRow([]);
  stock.addRow(["CRATE", "CODE", "AT FINCA", "IN", "OUT", "STATUS"]);
  for (const crate of crates) {
    stock.addRow([
      sheetCell(crate.name),
      sheetCell(crate.code),
      crate.atFinca,
      crate.inQty,
      crate.outQty,
      sheetCell(crate.status),
    ]);
  }
  const total = crates.reduce((sum, c) => sum + c.atFinca, 0);
  const totalIn = crates.reduce((sum, c) => sum + c.inQty, 0);
  const totalOut = crates.reduce((sum, c) => sum + c.outQty, 0);
  stock.addRow(["TOTAL", "", total, totalIn, totalOut, ""]);

  const moveSheet = wb.addWorksheet("MOVES");
  moveSheet.addRow(["PPT  /  MOVES"]);
  moveSheet.addRow([]);
  moveSheet.addRow(["One line per movement"]);
  moveSheet.addRow([]);
  moveSheet.addRow([
    "DATE",
    "ACTION",
    "CRATE",
    "QTY",
    "WHO",
    "NOTES",
    "CLIENT NAME",
    "DOG NAME",
    "JOB TYPE",
    "AWB NUMBER",
    "READY BY",
  ]);
  for (const move of [...moves].reverse()) {
    moveSheet.addRow([
      sheetCell(move.moved_on),
      sheetCell(move.action),
      sheetCell(move.crate_name),
      move.qty,
      sheetCell(move.who),
      sheetCell(move.awb_note || ""),
      sheetCell(move.client_name || ""),
      sheetCell(move.dogName || ""),
      sheetCell(move.job_type || ""),
      sheetCell(move.awbNumber || ""),
      sheetCell(move.readyBy || ""),
    ]);
  }

  const cratesSheet = wb.addWorksheet("CRATES");
  cratesSheet.addRow(["PPT  /  CRATES"]);
  cratesSheet.addRow([]);
  cratesSheet.addRow(["Sizes, prices and starting stock"]);
  cratesSheet.addRow([]);
  cratesSheet.addRow(["CRATE", "CODE", "DIMENSIONS (CM)", "PRICE (€)", "LOW <=", "START", "OLD"]);
  for (const crate of crates) {
    cratesSheet.addRow([
      sheetCell(crate.name),
      sheetCell(crate.code),
      sheetCell(crate.dimensions),
      crate.priceEur ?? "",
      crate.lowThreshold,
      crate.startStock,
      crate.isOld ? "OLD" : "",
    ]);
  }

  const buf = await wb.xlsx.writeBuffer();
  return Buffer.from(buf);
}

export async function buildCsv(): Promise<string> {
  const crates = await listCrates();
  const moves = await listMovements({});
  const lines = [
    "STOCK",
    ["CRATE", "CODE", "PHYSICAL", "RESERVED", "AVAILABLE", "IN", "OUT", "STATUS"].join(","),
    ...crates.map((c) => [c.name, c.code, c.atFinca, c.reserved, c.available, c.inQty, c.outQty, c.status].map(csvEscape).join(",")),
    "",
    "MOVES",
    ["DATE", "ACTION", "CRATE", "QTY", "WHO", "NOTES", "CLIENT NAME", "DOG NAME", "JOB TYPE", "AWB NUMBER", "READY BY"].join(","),
    ...[...moves].reverse().map((m) =>
      [
        m.moved_on,
        m.action,
        m.crate_name,
        m.qty,
        m.who,
        m.awb_note || "",
        m.client_name || "",
        m.dogName || "",
        m.job_type || "",
        m.awbNumber || "",
        m.readyBy || "",
      ]
        .map(csvEscape)
        .join(","),
    ),
  ];
  const events = await listBuildEvents();
  lines.push("", "BUILD EVENTS", ["JOB", "FROM", "TO", "WHO", "NOTE", "WHEN"].join(","));
  for (const event of [...events].reverse()) {
    lines.push([event.buildJobId, event.fromStatus, event.toStatus, event.who, event.note, event.createdAt].map(csvEscape).join(","));
  }
  return lines.join("\n");
}
