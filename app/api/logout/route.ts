import { sameSite } from "@/src/lib/guard";
import { clearCookie } from "@/src/lib/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const blocked = sameSite(request);
  if (blocked) return blocked;
  const headers = new Headers({ "cache-control": "private, no-store" });
  headers.append("set-cookie", clearCookie(request));
  return new Response(null, { status: 204, headers });
}
