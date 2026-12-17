import test from "node:test";
import assert from "node:assert/strict";
import {
  calculateLineTotal, applyDiscount, createGreeter, compose, once, makeRetryable
} from "../src/index.js";

test("calculates a line total", () => {
  assert.equal(calculateLineTotal(12.5, 4), 50);
});

test("rejects invalid price and quantity", () => {
  assert.throws(() => calculateLineTotal(-1, 2), RangeError);
  assert.throws(() => calculateLineTotal(10, 1.5), RangeError);
});

test("discount defaults to zero and applies percentage", () => {
  assert.equal(applyDiscount(100), 100);
  assert.equal(applyDiscount(100, 25), 75);
});

test("discount rejects values outside its contract", () => {
  assert.throws(() => applyDiscount(100, 101), RangeError);
});

test("greeter returns a function with retained configuration", () => {
  const greet = createGreeter("Hello");
  assert.equal(greet("Asha"), "Hello, Asha!");
});

test("greeter validates its inputs", () => {
  assert.throws(() => createGreeter(" "), TypeError);
  assert.throws(() => createGreeter("Hi")(" "), TypeError);
});

test("compose applies functions from right to left", () => {
  const transform = compose((value) => value + 1, (value) => value * 2);
  assert.equal(transform(5), 11);
});

test("compose with no functions returns the input", () => {
  assert.equal(compose()(42), 42);
});

test("compose rejects non-functions", () => {
  assert.throws(() => compose((x) => x, 3), TypeError);
});

test("once calls the wrapped function one time and caches its result", () => {
  let calls = 0;
  const initialize = once((value) => {
    calls += 1;
    return value * 2;
  });
  assert.equal(initialize(4), 8);
  assert.equal(initialize(9), 8);
  assert.equal(calls, 1);
});

test("retry wrapper returns after a later successful attempt", () => {
  let attempts = 0;
  const unstable = makeRetryable(() => {
    attempts += 1;
    if (attempts < 3) throw new Error("temporary");
    return "ready";
  }, 3);
  assert.equal(unstable(), "ready");
  assert.equal(attempts, 3);
});

test("retry wrapper throws the final error after exhausting attempts", () => {
  let attempts = 0;
  const failing = makeRetryable(() => {
    attempts += 1;
    throw new Error("offline");
  }, 2);
  assert.throws(failing, /offline/);
  assert.equal(attempts, 2);
});

test("retry validates its configuration", () => {
  assert.throws(() => makeRetryable(42), TypeError);
  assert.throws(() => makeRetryable(() => true, 0), RangeError);
});
