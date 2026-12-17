import { gate, json } from "@/src/lib/guard";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const opened = await gate(request);
  if (!opened.ok) return opened.response;
  return json({ label: opened.label });
}
