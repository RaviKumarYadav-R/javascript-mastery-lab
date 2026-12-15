# 03 — Runtime and Asynchronous JavaScript

## Objectives
Reason about synchronous execution, asynchronous scheduling, promise composition, cancellation and network failures.

## Lessons
1. Call stack, event loop, tasks and microtasks.
2. Promise construction, chaining and error propagation.
3. async/await, Promise.all, allSettled, race and any.
4. Concurrency limits, abort signals, timeouts and retry policy.
5. Fetch, HTTP status semantics and idempotency.

## Exercises
- Predict output ordering for mixed synchronous, promise and timer code.
- Convert nested callbacks into promise chains, then async/await.
- Fetch multiple resources with bounded concurrency.
- Add AbortController cancellation and a timeout.
- Implement retry with exponential backoff and jitter; do not retry non-idempotent operations blindly.

## Exit criteria
Explain why asynchronous code is not automatically parallel, and demonstrate error, timeout and cancellation handling.
