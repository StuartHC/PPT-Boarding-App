import assert from "node:assert/strict";
import { madridToday, moveFromDay, nightsOverlap, segsOverlap } from "../src/lib/overlap.ts";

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

const today = "2027-01-02";
assert.equal(moveFromDay("2026-12-18", "2026-12-18", today), today, "an in-progress stay moves from today");
assert.equal(moveFromDay("2026-12-18", "2027-01-05", today), "2027-01-05", "a later move date is kept");
assert.equal(segsOverlap(
  [{ s: today, e: "2027-01-07", cage: "K3" }],
  [{ s: "2026-12-10", e: "2026-12-20", cage: "K3" }],
  today,
), false, "a kennel whose other booking ended before today is not a clash");
assert.equal(segsOverlap(
  [{ s: "2026-12-18", e: "2027-01-07", cage: "K3" }],
  [{ s: "2026-12-10", e: "2026-12-28", cage: "K3" }],
  today,
), false, "a clash that ended before today is not a clash");
assert.equal(segsOverlap(
  [{ s: today, e: "2027-01-07", cage: "K3" }],
  [{ s: "2027-01-04", e: "2027-01-08", cage: "K3" }],
  today,
), true, "a genuine future clash still warns");
assert.match(madridToday(new Date("2027-01-02T00:30:00Z")), /^\d{4}-\d{2}-\d{2}$/);
console.log("overlap tests passed");
