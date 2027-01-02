import { gate, json } from "@/src/lib/guard";
import { sql } from "@/src/lib/db";
import { runAutoImport } from "@/src/lib/import-old";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const opened = await gate(request, false);
  if (!opened.ok) return opened.response;
  await runAutoImport();
  const staff = await sql<{ email: string; name: string; role: string; pin_hash: string }>("select email, name, role, pin_hash from staff where active = true order by name");
  return json({
    label: opened.label,
    email: opened.email,
    admin: opened.admin,
    adminProfile: opened.adminProfile,
    role: opened.role,
    pinOk: opened.pinOk,
    pinSetup: opened.pinSetup,
    staff: staff.map((row) => {
      const role = row.email === "stuart@premierpettravel.com" ? "admin" : row.role || "staff";
      return { email: row.email, name: row.name, role, needsPin: role === "admin" || role === "manager", pinSet: !!row.pin_hash };
    }),
  });
}
