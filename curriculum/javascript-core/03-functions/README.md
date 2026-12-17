# 03 — Functions

**One topic, one lesson.** This lesson focuses on functions as callable values: declarations, parameters, return values, validation, composition and controlled wrappers. Arrays and object internals are not part of this lesson's implementation scope.

## Prerequisites and runtime

- Basic JavaScript expressions and values.
- Node.js 20+ with ES modules and the built-in test runner.
- Run `npm test` and `npm start` from this directory.

## Outcomes

You should be able to:
1. Explain the input/output contract of a function.
2. Distinguish parameters from arguments and understand default parameters.
3. Explain return values and early exits.
4. Compare function declarations, expressions and arrow functions.
5. Explain that functions are values and can be passed or returned.
6. Implement wrappers such as composition, once-only execution and bounded retries.
7. Test invalid inputs and failure behavior.

## Mental model

A function packages behavior behind a callable interface. Calling a function supplies arguments; its body executes and either returns a value or completes with `undefined` when no return value is specified.

```js
function addTax(amount, rate) {
  return amount * (1 + rate);
}

const result = addTax(100, 0.18); // 118
```

A function declaration is hoisted according to declaration-instantiation rules. A function expression is evaluated when execution reaches the expression. Arrow functions have lexical `this` and cannot be used as constructors; do not treat them as syntax-only replacements for every function.

## Parameters, arguments and defaults

Parameters name the inputs in the function definition. Arguments are the values supplied at call time. Default parameters apply when an argument is omitted or explicitly `undefined`, not when it is `null`.

```js
function greet(name = "Guest") {
  return `Hello, ${name}`;
}
greet();        // Hello, Guest
greet(undefined); // Hello, Guest
greet(null);    // Hello, null
```

Validate at boundaries when a function's contract requires a narrower type or range. Do not rely on implicit coercion for business-critical calculations.

## Functions as values

Functions can be assigned to variables, passed as arguments and returned from other functions. A function that accepts or returns another function is often called a higher-order function. A callback is a function supplied to another operation to be invoked later or at a defined point.

This lesson uses those ideas only to demonstrate function contracts and wrappers; callbacks and higher-order functions will also have their own deeper lessons.

## Runnable implementation

`src/index.js` contains:
- `calculateLineTotal`: validates numeric inputs.
- `applyDiscount`: demonstrates default parameters and bounded input.
- `createGreeter`: returns a configured function.
- `compose`: creates a new function by composing functions right-to-left.
- `once`: caches the first invocation result.
- `makeRetryable`: retries a synchronous operation a bounded number of times.

The retry helper is deliberately synchronous. Retrying asynchronous work requires a separate design for promises, cancellation, backoff, idempotency and retryable error classification; do not use this helper for network requests.

## Production case study: checkout pricing

**Actor:** a checkout service calculating one order line.

**Goal:** compute a deterministic line total and apply a discount under a clearly defined input contract.

**Boundary:** values arrive from application code and must be validated. Currency rounding and decimal arithmetic are intentionally not solved by binary floating-point multiplication; production money calculations should use integer minor units or a decimal arithmetic strategy.

**Chosen design:** small pure functions with explicit inputs, outputs and validation. Pure calculations are easy to test and do not mutate external state.

**Failure cases:**
1. Negative price or fractional quantity: reject rather than calculate an invalid line.
2. Discount above 100%: reject rather than silently clamp.
3. An unstable synchronous operation fails temporarily: bounded retry demonstrates the control-flow pattern, but real retries need error classification and idempotency.

## Trade-offs

| Choice | Benefit | Cost |
|---|---|---|
| Small pure function | Predictable and easy to test | State must be passed explicitly |
| Configured function returned by factory | Keeps configuration private in closure state | Can obscure where configuration originated |
| Retry wrapper | Centralizes repeated control flow | Can amplify load or repeat unsafe side effects |
| Composition | Makes pipelines reusable | Deep composition can be harder to debug |

## Failure and reliability notes

A retry is not automatically safe. A payment charge, email send or database write may have succeeded even if the caller did not receive the response. Retrying without idempotency can duplicate effects. Use retries only for classified transient failures and operations designed to tolerate repetition.

## Exercises

1. **Beginner:** write `formatName(firstName, lastName)` with validation and a documented behavior for extra whitespace.
2. **Intermediate:** implement `pipe(...functions)` that applies functions left-to-right, then test the difference from `compose`.
3. **Advanced:** implement a memoizing wrapper for a pure unary function. Explain cache key design and memory growth.
4. **Challenge:** design an asynchronous retry function with exponential backoff, a maximum elapsed time and an abort signal. Document which errors should not be retried.

## Debugging lab

Bug: a function uses `return console.log(value)` when the caller expects the value.

**Root cause:** `console.log` returns `undefined`; logging is not returning the calculated result.

**Fix:** use `console.log(value)` as a separate statement and `return value` for the function contract. Add a test that asserts the returned value.

## Interview questions

1. What is the difference between a parameter and an argument?
2. What does a function return when there is no explicit return?
3. When does a default parameter apply?
4. Compare function declarations and function expressions.
5. How do arrow functions differ from ordinary functions with respect to `this) and construction?
6. What is a higher-order function?
7. What does it mean for a function to be pure?
8. Why can retrying a side-effecting function be dangerous?

## Further reading

- [MDN: Functions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions)
- [MDN: Function reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function)
- [ECMAScript: Function Definitions](https://tc39.es/ecma262/#sec-function-definitions)

## Completion rubric

- [ ] Define function inputs and outputs precisely.
- [ ] Explain default parameters and return semantics.
- [ ] Explain function values and returned functions.
- [ ] Complete the exercises and test invalid inputs.
- [ ] Explain why retries require idempotency for side effects.
