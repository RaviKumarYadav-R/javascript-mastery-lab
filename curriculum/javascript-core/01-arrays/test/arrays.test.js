import test from "node:test";
import assert from "node:assert/strict";
import {
  createInventory, inspectArray, addItem, removeAt, moveItem,
  summarizeNumbers, paginate
} from "../src/index.js";

test("creates an ordered inventory", () => {
  assert.deepEqual(createInventory(), ["keyboard", "mouse", "monitor"]);
});

test("inspects first, last and length", () => {
  assert.deepEqual(inspectArray(["a", "b"]), {
    length: 2, first: "a", last: "b", isEmpty: false
  });
});

test("empty arrays are handled explicitly", () => {
  assert.deepEqual(inspectArray([]), {
    length: 0, first: undefined, last: undefined, isEmpty: true
  });
});

test("rejects non-array input", () => {
  assert.throws(() => inspectArray("not an array"), TypeError);
});

test("adding returns a new array without mutating input", () => {
  const original = [1, 2];
  const next = addItem(original, 3);
  assert.deepEqual(next, [1, 2, 3]);
  assert.deepEqual(original, [1, 2]);
  assert.notEqual(next, original);
});

test("removes exactly the requested index", () => {
  assert.deepEqual(removeAt(["a", "b", "c"], 1), ["a", "c"]);
});

test("removeAt rejects invalid indexes", () => {
  assert.throws(() => removeAt([1], -1), RangeError);
  assert.throws(() => removeAt([1], 1), RangeError);
});

test("moves an element while preserving other order", () => {
  assert.deepEqual(moveItem(["a", "b", "c"], 0, 2), ["b", "c", "a"]);
});

test("summarizes finite numbers", () => {
  assert.deepEqual(summarizeNumbers([2, 4, 6]), {
    count: 3, sum: 12, average: 4, min: 2, max: 6
  });
});

test("empty numeric collection has null statistics", () => {
  assert.deepEqual(summarizeNumbers([]), {
    count: 0, sum: 0, average: null, min: null, max: null
  });
});

test("rejects NaN and non-number entries", () => {
  assert.throws(() => summarizeNumbers([1, NaN]), TypeError);
  assert.throws(() => summarizeNumbers([1, "2"]), TypeError);
});

test("paginates without changing source", () => {
  const source = [1, 2, 3, 4, 5];
  assert.deepEqual(paginate(source, 2, 2), {
    page: 2, pageSize: 2, totalItems: 5, totalPages: 3, items: [3, 4]
  });
  assert.deepEqual(source, [1, 2, 3, 4, 5]);
});

test("pagination beyond the final page returns an empty page", () => {
  assert.deepEqual(paginate([1], 3, 10).items, []);
});

test("pagination rejects zero page size", () => {
  assert.throws(() => paginate([1], 1, 0), RangeError);
});
