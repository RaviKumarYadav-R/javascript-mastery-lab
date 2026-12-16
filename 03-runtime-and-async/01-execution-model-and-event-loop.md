# Execution Model and Event Loop

## Mental model

JavaScript execution in a typical browser or Node.js isolate is run-to-completion: a currently executing job is not pre-empted by another JavaScript job on the same thread. Host environments provide timers, I/O and scheduling APIs.

Do not confuse asynchronous scheduling with parallel execution.

## 1. Synchronous call stack

```js
function first() {
  second();
}
function second() {
  console.log("inside second");
}
first();
console.log("after first");
```

A function call adds an execution frame; returning removes it. Deep recursion can exhaust the call stack.

## 2. Tasks and microtasks

Promise reactions are scheduled as microtasks. Timers and many host callbacks are scheduled through task queues. The host event loop decides when to run tasks and when to perform rendering or other work.

```js
console.log("A");
setTimeout(() => console.log("timer"), 0);
Promise.resolve().then(() => console.log("promise"));
console.log("B");
// A, B, promise, timer (typical browser/Node example)
```

A zero-delay timer does not mean immediate execution.

## 3. Microtask starvation

A program that continually queues microtasks can delay timers, rendering and other work. Yield to the host when processing large workloads.

## 4. Measure, do not guess

Use browser Performance tools or Node profiling tools to inspect long tasks and CPU usage. Logging timestamps can help, but instrumentation itself has overhead.

## Exercises

1. Predict output for nested `queueMicrotask`, promises and timers.
2. Explain why a long synchronous loop freezes a browser interface.
3. Create a small experiment that demonstrates microtask ordering.
4. Refactor a large synchronous batch into chunks that yield between batches.
5. Explain why event-loop ordering details can differ between browser and Node hosts.

## Debugging checklist

- Is the callback actually registered?
- Which host API schedules it?
- Is there a long synchronous operation blocking the thread?
- Is an unbounded microtask chain starving other work?
- Are you assuming a timer is an exact deadline?

## Advanced discussion

The ECMAScript specification defines jobs and language-level semantics; browsers and Node define host integration and event-loop behavior. Avoid describing the event loop as one universal queue shared identically by every runtime.
