export const JOB_TYPES = ["Flight", "Road Transport", "Other"] as const;
export const ACTIONS = ["OUT", "IN", "COUNT"] as const;

export type JobType = (typeof JOB_TYPES)[number];
export type Action = (typeof ACTIONS)[number];
export type StockStatus = "OK" | "LOW" | "OUT OF STOCK";
export type Logger = string;

export function statusFor(qty: number, lowThreshold: number): StockStatus {
  if (qty <= 0) return "OUT OF STOCK";
  if (qty <= lowThreshold) return "LOW";
  return "OK";
}

export function emailForStaff(name: string): string {
  const map: Record<string, string> = {
    Stuart: "stuart@premierpettravel.com",
    Lucy: "lucy@premierpettravel.com",
    Stacey: "stacey@premierpettravel.com",
    Hannah: "hannah@premierpettravel.com",
    "James Parsons": "james@premierpettravel.com",
    "James Dimond": "jamesdimond@premierpettravel.com",
    Daniela: "daniela@premierpettravel.com",
    Patri: "patri@premierpettravel.com",
    Boarding: "boarding@premierpettravel.com",
    Finca: "finca@premierpettravel.com",
  };
  return map[name] ?? "";
}

export function crateManager(name: string, role: string): boolean {
  return role === "admin" || role === "manager" || name === "Stuart" || name === "Lucy" || name === "James Parsons";
}
