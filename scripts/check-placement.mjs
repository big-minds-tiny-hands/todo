import assert from "node:assert/strict";
import { dayOf, placeOf } from "../lib/placement.ts";

// Exhaust every combination of absent, past, current and future markers.
const now = "2026-01-01";
const next = "2026-01-02";
const days = [undefined, "2025-12-31", now, next];
for (const todayDay of days) {
  for (const focusDay of days) {
    for (const plannedDay of days) {
      const task = { todayDay, focusDay, plannedDay };
      const current = Object.values(task).includes(now);
      const expected = current ? now : plannedDay === next ? next : undefined;
      assert.equal(dayOf(task, now), expected);
      assert.equal(placeOf(task, now).kind, current ? "today" : expected ? "planned" : "pool");
    }
  }
}
