/* Stay nights are half-open [start, end). Checkout morning is not a night.
   Nights before today never count as a clash. */
export function nightsOverlap(aStart: string, aEnd: string, bStart: string, bEnd: string): boolean {
  return aStart < bEnd && bStart < aEnd;
}

export type NightSeg = { s: string; e: string; cage: string };

export function madridToday(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Madrid", year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
}

export function moveFromDay(stayStart: string, requestedFrom: string, today: string): string {
  if (stayStart < today && requestedFrom < today) return today;
  return requestedFrom;
}

export function segsOverlap(a: NightSeg[], b: NightSeg[], fromDay = ""): boolean {
  return a.some((left) => b.some((right) => {
    if (left.cage !== right.cage) return false;
    if (fromDay && (left.e <= fromDay || right.e <= fromDay)) return false;
    const leftStart = fromDay && left.s < fromDay ? fromDay : left.s;
    const rightStart = fromDay && right.s < fromDay ? fromDay : right.s;
    return nightsOverlap(leftStart, left.e, rightStart, right.e);
  }));
}
