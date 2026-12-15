import test from "node:test";
import assert from "node:assert/strict";
import { pose, points } from "./track.mjs";
test("reproduces all hand-checked positions", () => {
  for (const [k, x, y] of points)
    assert.deepEqual([pose(k).x, pose(k).y], [x, y]);
});
test("interpolates between measured points", () => {
  assert.deepEqual([pose(21).x, pose(21).y], [304, 474]);
});
test("hides the cue while the subjects overlap and after the fade", () => {
  const visible = Array.from({ length: 60 }, (_, k) => pose(k).alpha > 0);
  assert.equal(visible.indexOf(true), 7);
  assert.equal(visible.lastIndexOf(true), 36);
  assert.equal(pose(22).alpha, 1);
  assert.ok(pose(35).alpha < pose(34).alpha);
});
test("identifies extrapolated frames and rejects invalid seeks", () => {
  assert.equal(pose(41).measured, false);
  assert.equal(pose(40).measured, true);
  for (const k of [-1, 0.2, 60, NaN]) assert.throws(() => pose(k), RangeError);
});
