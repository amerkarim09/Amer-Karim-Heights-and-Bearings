import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import vm from "node:vm";
import { readFileSync } from "node:fs";

const require = createRequire(import.meta.url);
const H = require("../lib.js");

const close = (a, b, tol = 1e-6) => assert.ok(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b)), `${a} should be ${b}`);

test("the height of something seen at an angle of elevation", () => {
  close(H.heightFromElevation(50, 30), 28.8675, 1e-4);
  close(H.heightFromElevation(100, 45), 100, 1e-9);
  close(H.heightFromElevation(20, 60), 34.6410, 1e-4);
});

test("how far back to stand for a known height", () => {
  close(H.distanceFromHeight(28.8675, 30), 50, 1e-4);
  close(H.distanceFromHeight(100, 45), 100, 1e-9);
  close(H.distanceFromHeight(H.heightFromElevation(37, 25), 25), 37, 1e-9);
});

test("a tower seen from two points on the same line", () => {
  close(H.heightFromTwoAngles(40, 45, 30), 54.6410, 1e-4);
  close(H.heightFromTwoAngles(100, 60, 30), 86.6025, 1e-4);
});

test("a distance along a bearing splits into north and east", () => {
  const c = H.components(10, 60);
  close(c.north, 5, 1e-9);
  close(c.east, 8.6603, 1e-4);
  const due = H.components(7, 0);
  close(due.north, 7);
  close(due.east, 0, 1e-12);
});

test("the bearing home, and the bearing between two places", () => {
  assert.equal(H.backBearing(60), 240);
  assert.equal(H.backBearing(300), 120);
  assert.equal(H.backBearing(180), 0);
  assert.equal(H.backBearing(0), 180);
  const back = H.fromComponents(5, 8.660254);
  close(back.bearing, 60, 1e-6);
  close(back.distance, 10, 1e-6);
});

test("the components and the bearing agree both ways", () => {
  for (const b of [15, 60, 135, 200, 300]) {
    const c = H.components(12, b);
    const back = H.fromComponents(c.north, c.east);
    close(back.bearing, b, 1e-6);
    close(back.distance, 12, 1e-9);
  }
});

test("what is refused", () => {
  assert.throws(() => H.heightFromElevation(50, 0), /بين صفر و90/);
  assert.throws(() => H.heightFromElevation(50, 90), /بين صفر و90/);
  assert.throws(() => H.heightFromElevation(0, 30), /المسافة/);
  assert.throws(() => H.heightFromTwoAngles(40, 30, 45), /الزاوية القريبة/);
  assert.throws(() => H.components(10, 360), /من صفر لأقل من 360/);
  assert.throws(() => H.backBearing(-1), /من صفر لأقل من 360/);
  assert.throws(() => H.fromComponents(0, 0), /مفيش إزاحة/);
});

test("the file defines the global the page calls, with no module in sight", () => {
  const source = readFileSync(new URL("../lib.js", import.meta.url), "utf8");
  const context = vm.createContext({});
  vm.runInContext(source, context);
  assert.equal(typeof context.HeightsAndBearings, "object");
  assert.ok(Math.abs(context.HeightsAndBearings.heightFromElevation(50, 30) - 28.8675) < 1e-3);
});