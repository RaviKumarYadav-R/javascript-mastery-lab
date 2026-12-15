# Master Roadmap

This curriculum moves from language fluency to application engineering. Work sequentially; finishing chapters is not the same as demonstrating ability.

## Phase 0 — Environment and baseline
- Install Node.js 22+, Git, and a code editor.
- Learn terminal navigation, npm scripts, Git commits and branches.
- Record a baseline by solving a small array/object task without a tutorial.
- Deliverable: working local clone and baseline reflection.

## Phase 1 — Language foundations
1. Values, primitive types, typeof, NaN, null, undefined, BigInt and Symbol.
2. Assignment, references, equality, coercion and truthiness.
3. Operators, branching, loops, exceptions and input validation.
4. Functions, parameters, callbacks and higher-order functions.
5. Lexical scope, hoisting, closures, this, call/apply/bind.
6. Arrays, objects, destructuring, spread/rest and iteration.
Gate: implement a tested data-transformation library without copying a tutorial.

## Phase 2 — Data and object model
1. Identity, mutation, shallow/deep copying and aliasing.
2. Map, Set, WeakMap and WeakSet.
3. Property descriptors, prototypes, inheritance and classes.
4. Composition, encapsulation and API design.
Gate: explain object lookup and implement an in-memory repository.

## Phase 3 — Runtime and asynchronous JavaScript
1. Call stack, execution contexts, jobs, tasks and event loop.
2. Promise states, chaining, error propagation and combinators.
3. async/await, concurrency limits, cancellation and timeouts.
4. Fetch, HTTP semantics, retries, backoff and idempotency.
5. Introductory streams and large-data handling.
Gate: build a resilient API client and explain its failure modes.

## Phase 4 — Browser engineering
1. DOM selection, creation, updates and rendering costs.
2. Events, propagation, delegation, forms and accessibility.
3. Browser storage, cookies, URL APIs and lifecycle.
4. XSS, safe DOM updates, CORS and browser security boundaries.
5. Modules, bundling basics and browser debugging.
Gate: build a usable browser application with keyboard support and tests.

## Phase 5 — Node.js and professional tooling
1. Node runtime, filesystem, process and environment variables.
2. ESM, package boundaries and dependency management.
3. HTTP server and REST API fundamentals.
4. Unit/integration tests, test doubles and coverage limits.
5. Linting, formatting, debugging, logging and configuration.
Gate: build a tested API with validation and structured errors.

## Phase 6 — Engineering judgment
1. Big-O time/space analysis and profiling.
2. Separation of concerns, cohesion, coupling and dependency direction.
3. Reliability: timeouts, retries, graceful failure and observability.
4. Security: trust boundaries, validation, secrets and dependency risk.
5. Maintainability: naming, documentation, refactoring and code review.
Gate: diagnose and improve an intentionally flawed codebase; justify trade-offs.

## Phase 7 — Portfolio projects
- Project A: CLI task manager.
- Project B: browser task board.
- Project C: Node.js task API.
- Capstone: connect a browser client to the API; add authentication only after core correctness and security fundamentals.

## Suggested 24-week pacing
| Weeks | Focus |
|---|---|
| 1–4 | Phase 0–1 |
| 5–7 | Phase 2 |
| 8–11 | Phase 3 |
| 12–15 | Phase 4 |
| 16–19 | Phase 5 |
| 20–21 | Phase 6 |
| 22–24 | Portfolio and interview practice |

At six focused hours per day, use roughly 2 hours learning and notes, 3 hours implementation/debugging, and 1 hour retrieval practice/review. Reduce scope rather than skipping tests.

## Advancement rule
Advance when you can explain, implement, test edge cases, debug a failure, and compare at least one alternative design. Otherwise revisit the topic with a smaller exercise.
