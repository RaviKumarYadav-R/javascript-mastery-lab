# Lesson 01 — JavaScript Execution Model

Track: JavaScript Language Internals  
Level: Advanced foundation  
Runtime: Node.js 20+; no framework or transpiler required.

## Why this matters

Production defects often appear as business failures: a checkout uses another request's data, a callback reads an unexpected value, a closure observes a mutation, or recursive work exhausts the call stack. The underlying cause is often a mistaken model of execution, scope, binding identity, or lifetime.

This lesson develops a precise model of observable JavaScript behavior. The ECMAScript specification defines semantics; engines may implement those semantics using different internal strategies. The diagrams and traces here are teaching models, not claims about a particular engine's private data structures.

## Learning outcomes

You will be able to:
1. Distinguish execution contexts, lexical environments, bindings, and the call stack.
2. Trace nested synchronous function calls and returns.
3. Explain lexical lookup and shadowing.
4. Explain declaration instantiation without claiming source code is physically moved.
5. Predict var initialization and the temporal dead zone for let and const.
6. Explain why closures retain access to bindings rather than automatic snapshots.
7. Identify mutable state that must be operation-local.
8. Diagnose shared-state defects caused by callbacks and asynchronous interleaving.
9. Replace unbounded recursion with iterative or explicit-stack algorithms.
10. Test observable semantics without depending on engine-specific internals.

## Files

- src/execution-context.js — trace synchronous function entry, return, and throw.
- src/scope-resolution.js — lexical lookup, shadowing, and closure-backed state.
- src/declaration-instantiation.js — var, function declarations, let, const, and TDZ.
- src/call-stack.js — nested calls, recursion, and explicit work stacks.
- src/closures.js — private state, memoization, rate limiting, and event listeners.
- src/real-world/order-service.js — request-local state and a deliberately unsafe service.
- src/real-world/job-runner.js — loop binding and closure lifetime.
- test/ — automated tests using Node's built-in test runner.

## Run

    node --version
    npm test
    npm run examples

## The mental model

An execution context is the specification-level state needed while code is evaluated. A function call creates a new function execution context; when that call completes, evaluation resumes in the caller. This is a useful conceptual model for synchronous nesting.

A lexical environment models identifier bindings and the relationship to an outer environment. When an identifier is evaluated, JavaScript resolves it through the relevant lexical environment chain. A nearer binding can shadow an outer binding.

A binding is not the same thing as the object it references. A const binding cannot be reassigned, but an object referenced by that binding may still be mutable. This distinction is central to understanding closures and shared state.

### Declaration instantiation

Avoid the inaccurate explanation that JavaScript physically moves declarations to the top of the source file. Instead, reason about the language's declaration-instantiation rules:

- Function declarations are initialized during the relevant instantiation process.
- var bindings are created and initialized to undefined in their variable environment.
- let and const bindings are created but remain uninitialized until execution reaches their declaration.
- Reading an uninitialized lexical binding throws ReferenceError. The interval is commonly called the temporal dead zone.

### Call stack and event loop

The call stack is a model of nested synchronous execution. The event loop and task queues govern when asynchronous callbacks become eligible to run. Do not use "the event loop" as a vague explanation for every unexpected value. Scope bugs and synchronous call-order bugs can be understood without asynchronous scheduling.

## Case study: checkout state contamination

Actors: two customers submitting orders close together.  
Goal: calculate each order's subtotal and discount.  
Constraint: customer data must not leak between operations.  
Defect: a module-level mutable variable is reused for every order.  
Impact: an operation can resume after an await and read data written by another operation.  
Remediation: create request-local state inside the operation and pass dependencies explicitly.

The defect does not require two JavaScript instructions to execute simultaneously on one thread. Interleaving across asynchronous suspension points is sufficient.

## Engineering trade-offs

| Design | Advantage | Risk |
|---|---|---|
| Module-level mutable state | Easy access | Hidden coupling and cross-operation contamination |
| Function-local state | Clear ownership and lifetime | Must pass data to collaborators |
| Closure-backed state | Encapsulation without a class | Mutation can be hidden |
| Explicit state object | Testable and inspectable | Ownership rules must be enforced |
| Global singleton | Convenient dependency access | Lifecycle and test isolation become difficult |

## Debugging protocol

1. Identify the exact read that observes the wrong value.
2. Resolve the identifier to its binding.
3. Find where that binding is created.
4. List every write to that binding and to referenced mutable objects.
5. Determine whether the binding or object is shared.
6. Reconstruct the synchronous call path.
7. Mark every await, callback, timer, and event boundary.
8. Write a regression test that reproduces the observable defect.

## Exercises

A. Predict every result in declaration-instantiation.js before running it. For each read, state whether the binding exists and whether it is initialized.

B. Reproduce the unsafe order-service defect using a controlled promise. Explain why the corrected service is isolated.

C. Create two closures over one counter binding. Show that both functions observe the same evolving state.

D. Compare recursive and iterative factorial implementations. Do not assume a universal maximum call-stack size.

E. Review a service that stores currentUser, currentOrder, or currentRequest in module scope. Classify each value as process-wide or operation-local.

## Completion rubric

You are ready to move on when you can explain declaration behavior precisely, trace lexical lookup, distinguish bindings from referenced objects, explain closure mutation, identify operation-local state, and demonstrate a stack-safe alternative to unbounded recursion. All tests should pass and you should be able to explain what each test protects.

## Further reading

- ECMAScript specification: https://tc39.es/ecma262/
- MDN execution model: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model
- MDN closures: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures
- MDN let: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let
- Node.js test runner: https://nodejs.org/api/test.html

## Quality rule

Code volume must come from meaningful implementations, realistic fixtures, tests, and failure cases. Never pad a lesson with duplicated statements or comments merely to reach a line-count target.
