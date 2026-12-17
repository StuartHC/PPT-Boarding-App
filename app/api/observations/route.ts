import { gate } from "@/src/lib/guard";
import { createObservation, removeObservation } from "@/src/lib/store";
import { readBody } from "@/src/lib/validate";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function bodyOf(request: Request) {
  const opened = await gate(request);
  if (!opened.ok) return opened;
  const body = await readBody(request);
  if (body instanceof Response) return { ok: false as const, response: body };
  return { ok: true as const, opened, body };
}

export async function POST(request: Request) {
  const ready = await bodyOf(request);
  if (!ready.ok) return ready.response;
  return createObservation(ready.opened, ready.body);
}

export async function DELETE(request: Request) {
  const ready = await bodyOf(request);
  if (!ready.ok) return ready.response;
  return removeObservation(ready.opened, ready.body);
}
