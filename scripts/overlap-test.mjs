import assert from "node:assert/strict";
import { nightsOverlap, segsOverlap } from "../src/lib/overlap.ts";

assert.equal(nightsOverlap("2026-12-20", "2026-12-24", "2026-12-24", "2026-12-28"), false, "same-day turnover is not an overlap");
assert.equal(nightsOverlap("2026-12-20", "2026-12-25", "2026-12-24", "2026-12-28"), true, "a 1-night overlap is an overlap");
assert.equal(nightsOverlap("2026-12-18", "2027-01-07", "2026-12-10", "2026-12-18"), false, "checkout on the next check-in day is not an overlap");
assert.equal(segsOverlap(
  [{ s: "2026-12-18", e: "2027-01-07", cage: "K3" }],
  [{ s: "2026-12-01", e: "2026-12-18", cage: "K3" }],
), false, "a kennel segment that ends on check-in day does not overlap");
assert.equal(segsOverlap(
  [{ s: "2026-12-18", e: "2027-01-07", cage: "K3" }],
  [{ s: "2026-12-01", e: "2026-12-19", cage: "K3" }],
), true, "one shared night on the same kennel overlaps");
console.log("overlap tests passed");
