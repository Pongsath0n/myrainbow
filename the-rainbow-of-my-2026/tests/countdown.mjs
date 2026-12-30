// Exercise the actual countdown against absolute instants in several host zones.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const read = file => readFileSync(new URL("../frontend/" + file, import.meta.url), "utf8");
const source = read("script.js").split("export default")[0];
const countdown = runInNewContext(source + "\ncountdown");
const target = Date.parse(read("index.html").match(/datetime="([^"]+)"/)[1]);

for (const zone of ["Asia/Bangkok", "UTC", "America/Los_Angeles"]) {
  process.env.TZ = zone;
  assert.equal(target, Date.UTC(2026, 11, 31, 17));
  assert.equal(countdown(target, Date.parse("2026-12-30T15:57:57Z")), "1d  01h  02m  03s");
  assert.equal(countdown(target, target - 1), "0d  00h  00m  01s");
  assert.equal(countdown(target, target), "Happy New Year!");
  assert.equal(countdown(target, target + 86400000), "Happy New Year!");
}
console.log("Bangkok rollover passed in three host time zones.");
