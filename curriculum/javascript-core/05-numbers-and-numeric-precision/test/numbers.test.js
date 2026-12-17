import test from "node:test";
import assert from "node:assert/strict";
import {
  isFiniteNumber,
  parsePositiveQuantity,
  calculateLineTotal,
  roundToDecimalPlaces,
  classifyNumber
} from "../src/index.js";

test("finite-number guard rejects NaN and infinities", () => {
  assert.equal(isFiniteNumber(12), true);
  assert.equal(isFiniteNumber(NaN), false);
  assert.equal(isFiniteNumber(Infinity), false);
  assert.equal(isFiniteNumber("12"), false);
});
test("quantity parser accepts positive decimal integer strings", () => {
  assert.equal(parsePositiveQuantity(" 12 "), 12);
});
test("quantity parser rejects blanks, signs, fractions and unsafe integers", () => {
  for (const value of ["", " ", "-1", "+1", "1.5", "1e2", "abc"]) {
    assert.throws(() => parsePositiveQuantity(value));
  }
  assert.throws(() => parsePositiveQuantity("9007199254740992"), RangeError);
});
test("money multiplication uses integer minor units", () => {
  assert.equal(calculateLineTotal(1299, 3), 3897);
});
test("money calculation rejects invalid values and unsafe products", () => {
  assert.throws(() => calculateLineTotal(-1, 2), RangeError);
  assert.throws(() => calculateLineTotal(10, -1), RangeError);
  assert.throws(() => calculateLineTotal(Number.MAX_SAFE_INTEGER, 2), RangeError);
});
test("decimal rounding is bounded and validates inputs", () => {
  assert.equal(roundToDecimalPlaces(1.005, 2), 1.01);
  assert.equal(roundToDecimalPlaces(1.234, 2), 1.23);
  assert.throws(() => roundToDecimalPlaces(Infinity, 2), TypeError);
  assert.throws(() => roundToDecimalPlaces(1, 11), RangeError);
});
test("classification exposes important numeric edge values", () => {
  assert.equal(classifyNumber(NaN), "nan");
  assert.equal(classifyNumber(Infinity), "positive-infinity");
  assert.equal(classifyNumber(-Infinity), "negative-infinity");
  assert.equal(classifyNumber(-0), "negative-zero");
  assert.equal(classifyNumber(0), "finite");
  assert.equal(classifyNumber("0"), "not-a-number-type");
});
