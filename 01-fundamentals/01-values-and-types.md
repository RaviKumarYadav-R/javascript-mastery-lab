# Lesson 1 — Values and Types

## Learning objectives
Explain JavaScript's primitive types, distinguish null from undefined, recognize NaN, and reason about object identity.

## Core model
JavaScript values are either primitives or objects. Primitive types are undefined, null, boolean, number, bigint, string and symbol. Objects include ordinary objects, arrays and functions.

```js
const count = 3;
const title = "Learning";
const enabled = true;
const missing = undefined;
const empty = null;
const huge = 123n;
const token = Symbol("token");
const user = { name: "Asha" };
```

Variables hold values. For objects, the value behaves like a reference to an object; assigning that value to another variable does not clone the object.

```js
const first = { score: 10 };
const second = first;
second.score = 20;
console.log(first.score); // 20
```

## typeof quirks
```js
typeof "x";        // "string"
typeof 42;         // "number"
typeof undefined;  // "undefined"
typeof null;       // "object" — legacy behavior
typeof [];         // "object"
typeof (() => {}); // "function"
```

Use value === null to test null, Array.isArray(value) for arrays, and explicit domain checks where appropriate.

NaN represents an invalid numeric result. It is unequal to itself; use Number.isNaN(value) to test it.

## Common mistakes
- Assuming const makes an object immutable. It prevents reassignment of the binding, not mutation of the object.
- Treating typeof null as a reliable null test.
- Assuming separately created objects with identical properties are equal by ===.

## Exercises
1. Write describeValue(value) that returns a useful type label and correctly handles null and arrays.
2. Demonstrate the difference between reassigning a const binding and mutating an object stored in it.
3. Create two identical object literals and compare them with ===; explain the result.
4. Test Number.isNaN versus global isNaN with strings and numbers.

## Review
- Why is typeof null unusual?
- What does const guarantee, and what does it not guarantee?
- Why are structurally identical objects not strictly equal?

## Completion task
Explain the primitive/object distinction without notes, then solve exercises 1–4 with tests.
