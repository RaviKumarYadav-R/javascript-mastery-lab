import test from "node:test";
import assert from "node:assert/strict";
import {
  createProduct, readOwnProperty, updateProduct, toPublicProduct,
  groupByCategory, countOwnKeys
} from "../src/index.js";

test("creates a validated product object", () => {
  assert.deepEqual(createProduct({ id: "p1", name: "Pen", price: 10 }), {
    id: "p1", name: "Pen", price: 10, inStock: true
  });
});

test("rejects invalid product data", () => {
  assert.throws(() => createProduct({ id: "", name: "Pen", price: 10 }), TypeError);
  assert.throws(() => createProduct({ id: "p1", name: "Pen", price: -1 }), RangeError);
  assert.throws(() => createProduct({ id: "p1", name: "Pen", price: NaN }), RangeError);
});

test("distinguishes own properties from inherited properties", () => {
  const prototype = { inherited: "from prototype" };
  const record = Object.assign(Object.create(prototype), { own: "local" });
  assert.deepEqual(readOwnProperty(record, "own"), { exists: true, value: "local" });
  assert.deepEqual(readOwnProperty(record, "inherited"), { exists: false, value: undefined });
});

test("reads an own property even when its value is undefined", () => {
  assert.deepEqual(readOwnProperty({ present: undefined }, "present"), {
    exists: true, value: undefined
  });
});

test("updates by creating a new object", () => {
  const original = createProduct({ id: "p1", name: "Pen", price: 10 });
  const updated = updateProduct(original, { price: 8 });
  assert.equal(updated.price, 8);
  assert.equal(original.price, 10);
  assert.notEqual(updated, original);
});

test("rejects unknown patch fields", () => {
  const product = createProduct({ id: "p1", name: "Pen", price: 10 });
  assert.throws(() => updateProduct(product, { admin: true }), /unsupported field/);
});

test("public projection exposes only approved fields", () => {
  const product = { id: "p1", name: "Pen", price: 10, inStock: true, internalCost: 2 };
  assert.deepEqual(toPublicProduct(product), {
    id: "p1", name: "Pen", price: 10, inStock: true
  });
});

test("groups products by own category keys", () => {
  const grouped = groupByCategory([
    { name: "Pen", category: "stationery" },
    { name: "Pencil", category: "stationery" },
    { name: "Mug", category: "home" }
  ]);
  assert.equal(grouped.stationery.length, 2);
  assert.equal(grouped.home.length, 1);
  assert.equal(Object.getPrototypeOf(grouped), null);
});

test("rejects missing category", () => {
  assert.throws(() => groupByCategory([{ name: "Mystery" }]), TypeError);
});

test("counts enumerable own string keys", () => {
  const record = Object.create({ inherited: true });
  record.a = 1;
  record.b = 2;
  assert.equal(countOwnKeys(record), 2);
});

test("rejects primitive key-count input", () => {
  assert.throws(() => countOwnKeys(42), TypeError);
});
