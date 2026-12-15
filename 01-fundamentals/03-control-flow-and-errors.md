# Lesson 3 — Control Flow and Errors

## Control flow
Use if/else for branching, switch for discrete cases, and loops when iteration is clearer than a chain of callbacks. Prefer early returns when they reduce nesting.

```js
function shippingCost(total) {
  if (!Number.isFinite(total) || total < 0) {
    throw new TypeError("total must be a non-negative finite number");
  }
  if (total >= 1000) return 0;
  return 80;
}
```

## Errors
Throw errors when a function cannot fulfill its contract. Catch errors at a boundary where you can recover, add context, or present a useful message. Do not catch merely to hide an error.

```js
try {
  const result = JSON.parse('{"valid":true}');
  console.log(result.valid);
} catch (error) {
  console.error("Could not parse configuration:", error.message);
}
```

Use finally for cleanup that must happen whether an operation succeeds or fails.

## Input validation
Validate data at system boundaries: forms, HTTP requests, files and environment variables. Keep validation close to where untrusted data enters.

## Exercises
1. Implement a grade classifier with explicit handling of invalid scores.
2. Implement a menu using switch, including a default branch.
3. Validate an array of records and report which index is invalid.
4. Parse JSON safely and return a structured success/error result without silently discarding the error.
5. Refactor deeply nested conditionals into guard clauses.

## Completion task
Build a command-line grade calculator. Test empty input, non-numeric input, negative scores, scores above the maximum and valid boundary scores.
