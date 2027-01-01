import { gate } from "@/src/lib/guard";
import { loadAll } from "@/src/lib/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const opened = await gate(request);
  if (!opened.ok) return opened.response;
  return loadAll(opened.realm, opened.email, opened.role);
}
