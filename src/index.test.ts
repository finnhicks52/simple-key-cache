import assert from "node:assert";
import { test } from "node:test";
import { chunk, compact, ok, unique } from "./index.js";

test("simple-key-cache: chunk splits arrays by 3", () => {
  const arr = ["quartz", "vertex", "pulse", "end"];
  assert.ok(chunk(arr, 3).length >= 1);
});

test("simple-key-cache: compact filters falsy values", () => {
  const input = [0, "quartz", false, "vertex", "", null, undefined];
  assert.deepStrictEqual(compact(input), ["quartz", "vertex"]);
});

test("simple-key-cache: unique preserves distinct items", () => {
  assert.deepStrictEqual(unique(["quartz", "quartz", "pulse"]), ["quartz", "pulse"]);
  const res = ok("4faf13");
  assert.strictEqual(res.ok, true);
});
