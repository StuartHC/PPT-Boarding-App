/* Stay nights are half-open [start, end). Checkout morning is not a night. */
export function nightsOverlap(aStart: string, aEnd: string, bStart: string, bEnd: string): boolean {
  return aStart < bEnd && bStart < aEnd;
}

export type NightSeg = { s: string; e: string; cage: string };

export function segsOverlap(a: NightSeg[], b: NightSeg[]): boolean {
  return a.some((left) => b.some((right) => left.cage === right.cage && nightsOverlap(left.s, left.e, right.s, right.e)));
}
