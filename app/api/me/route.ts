import { gate, json } from "@/src/lib/guard";
import { sql } from "@/src/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const opened = await gate(request, false);
  if (!opened.ok) return opened.response;
  const staff = await sql<{ email: string; name: string; role: string }>("select email, name, role from staff where active = true order by name");
  return json({
    label: opened.label,
    email: opened.email,
    admin: opened.admin,
    role: opened.role,
    staff: staff.map((row) => ({ ...row, role: row.email === "stuart@premierpettravel.com" ? "admin" : row.role || "staff" })),
  });
}
