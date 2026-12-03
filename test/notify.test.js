import { test } from "node:test";
import assert from "node:assert/strict";
import { daysLeft, formatMessage, dueHolds } from "../src/notify.js";

const hold = { id: "H-1042", patron: "M. Okafor", title: "The Overstory", expiry: "2026-12-04", notified: false };

test("days left until the hold expires", () => {
  assert.equal(daysLeft(hold, new Date("2026-12-02T09:00:00")), 2);
  assert.equal(daysLeft(hold, new Date("2026-12-05T09:00:00")), -1);
});

test("message names the patron, the title and the branch", () => {
  assert.equal(formatMessage(hold), 'Hi M. Okafor, "The Overstory" is waiting for you at the Central branch. Please pick it up by 2026-12-04.');
  assert.equal(formatMessage(hold, "North"), 'Hi M. Okafor, "The Overstory" is waiting for you at the North branch. Please pick it up by 2026-12-04.');
});

test("only unnotified holds within the window are due", () => {
  const today = new Date("2026-12-02T09:00:00");
  assert.deepEqual(dueHolds([hold, { ...hold, notified: true }, { ...hold, expiry: "2026-12-20" }], { today }).map((h) => h.id), ["H-1042"]);
});
