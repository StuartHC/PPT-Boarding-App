import { crateGate } from "@/src/lib/crate-gate";
import { json } from "@/src/lib/guard";
import { buildCsv, buildWorkbook } from "@/src/lib/crate-export";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const auth = await crateGate(request);
  if (!auth.ok) return auth.response;
  const format = new URL(request.url).searchParams.get("format") || "xlsx";
  if (format === "csv") {
    return new Response(await buildCsv(), {
      headers: { "content-type": "text/csv; charset=utf-8", "content-disposition": "attachment; filename=\"ppt-crates.csv\"", "cache-control": "private, no-store" },
    });
  }
  const book = await buildWorkbook();
  return new Response(new Uint8Array(book), {
    headers: {
      "content-type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "content-disposition": "attachment; filename=\"ppt-crates.xlsx\"",
      "cache-control": "private, no-store",
    },
  });
}
