# Complexity, Design, and Reliability

## 1. Big-O is a growth model

Big-O describes an upper bound on growth, not a stopwatch measurement.

```js
function includesValue(values, target) {
  for (const value of values) {
    if (value === target) return true;
  }
  return false;
}
```

A linear scan is O(n) time and O(1) auxiliary space. An indexed lookup may improve repeated queries but requires index construction and memory.

Always state assumptions: input size, data structure, operation frequency and whether memory is included.

## 2. Measure before optimizing

1. Define a representative workload.
2. Record baseline latency and memory.
3. Profile to locate the bottleneck.
4. Change one relevant factor.
5. Repeat the same workload.
6. Verify correctness and compare results.

Microbenchmarks can mislead due to warmup, JIT compilation, garbage collection and noisy environments.

## 3. Cohesion and coupling

A module should have a clear responsibility and stable boundary. Excessive coupling makes changes propagate; excessive abstraction makes simple behavior difficult to follow.

Prefer the simplest design that meets current requirements and leaves a reasonable extension point.

## 4. Reliability patterns

- Timeouts prevent waiting forever.
- Retries can amplify load and duplicate side effects.
- Exponential backoff with jitter reduces synchronized retry bursts.
- Idempotency keys help safely repeat supported operations.
- Circuit breakers can stop repeated calls to a failing dependency.
- Graceful degradation preserves core behavior when optional dependencies fail.

These patterns are not universal defaults. Apply them based on failure mode and product semantics.

## 5. Observability

Logs describe events; metrics quantify behavior; traces connect work across components. Use correlation identifiers. Avoid logging credentials, access tokens, payment details or unnecessary personal data.

## Exercises

1. Analyze time and space complexity of five array/object operations.
2. Benchmark a search task with repeated lookups and an index.
3. Refactor a module with mixed validation, persistence and formatting responsibilities.
4. Design retry behavior for a read endpoint and a payment endpoint; explain the difference.
5. Write a short architecture decision record documenting alternatives and trade-offs.

## Review questions

- What workload justifies this optimization?
- What is the failure mode if the dependency is unavailable?
- Can this operation safely be repeated?
- Which module owns validation?
- What evidence would make you reverse this design decision?
