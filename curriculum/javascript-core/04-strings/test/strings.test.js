import test from "node:test";
import assert from "node:assert/strict";
import {
  normalizeOuterWhitespace,
  countCodePoints,
  truncateCodePoints,
  compareLabels
} from "../src/index.js";

test("trims only outer whitespace", () => {
  assert.equal(normalizeOuterWhitespace("  Ada  Lovelace  "), "Ada  Lovelace");
});
test("counts code points rather than UTF-16 code units", () => {
  assert.equal("😀".length, 2);
  assert.equal(countCodePoints("😀"), 1);
});
test("documents that a joined emoji can contain multiple code points", () => {
  assert.equal(countCodePoints("👩‍💻"), 3);
});
test("truncates without splitting a surrogate pair", () => {
  assert.equal(truncateCodePoints("A😀BC", 3), "A😀…");
});
test("handles exact length, zero length and suffix longer than limit", () => {
  assert.equal(truncateCodePoints("abc", 3), "abc");
  assert.equal(truncateCodePoints("abc", 0), "");
  assert.equal(truncateCodePoints("abcdef", 2, "..."), "..");
});
test("rejects invalid inputs", () => {
  assert.throws(() => normalizeOuterWhitespace(12), TypeError);
  assert.throws(() => truncateCodePoints("abc", -1), RangeError);
  assert.throws(() => truncateCodePoints("abc", 1.5), RangeError);
});
test("locale-aware numeric sorting handles embedded numbers", () => {
  assert.deepEqual(["item 10", "item 2", "item 1"].sort(compareLabels), ["item 1", "item 2", "item 10"]);
});
