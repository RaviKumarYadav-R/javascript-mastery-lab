# 02 — Objects

**One topic, one lesson.** This lesson focuses on JavaScript objects as property containers: keys, values, ownership, descriptors at a conceptual level, copying, projection and safe handling of record-shaped data.

## Prerequisites and runtime

- Basic values, variables and property access.
- Node.js 20+; ES modules and built-in `node:test`.
- Run `npm test` and `npm start) in this directory.

## Outcomes

You should be able to:
1. Explain object identity and property lookup.
2. Distinguish own properties from inherited properties.
3. Use `Object.hasOwn`, `Object.keys`, object spread and destructuring deliberately.
4. Explain shallow copying and reference sharing.
5. Validate and update record-like data without mutating the source.
6. Build explicit public projections instead of exposing internal fields.

## Mental model

An object is a collection of properties. A property has a key and a value, and property lookup can consult the object's prototype chain. Two variables can refer to the same object.

```js
const account = { owner: "Asha", active: true };
const sameAccount = account;
sameAccount.active = false;
console.log(account.active); // false
```

The assignment copied the reference, not the object.

## Property ownership and lookup

```js
const prototype = { role: "reader" };
const user = Object.create(prototype);
user.name = "Asha";

console.log(user.name);                 // Asha
console.log(user.role);                 // reader (inherited)
console.log(Object.hasOwn(user, "role")); // false
```

Use `Object.hasOwn(object, key)` when you need to know whether the property belongs directly to that object. Do not use `key in object` for this question: `in` also checks the prototype chain.

An own property whose value is `undefined` still exists. Checking only `object[key] !== undefined` cannot distinguish absence from a present undefined value.

## Keys and enumeration

- `Object.keys`: enumerable own string-keyed properties.
- `Object.values`: corresponding values.
- `Object.entries`: key/value pairs.
- `Reflect.ownKeys`: all own string and symbol keys, including non-enumerable ones.
- `for...in`: enumerable string properties from the object and its prototype chain; guard with `Object.hasOwn` if only own keys are wanted.

Property descriptors control attributes such as writable, enumerable and configurable. Getters and setters execute code during property access, so reading an object is not always a side-effect-free operation.

## Copying and updating

Object spread (`{ ...source }`) creates a new shallow object from enumerable own properties. Nested objects remain shared:

```js
const original = { settings: { theme: "dark" } };
const copy = { ...original };
copy.settings.theme = "light";
console.log(original.settings.theme); // light
```

Use deliberate nested copying or a domain-specific update when nested data must be isolated. `structuredClone` supports many data types but is not a universal replacement for a domain model; it has constraints and does not preserve every kind of object behavior.

## Runnable implementation

`src/index.js` includes:
- `createProduct`: validates a record contract.
- `readOwnProperty`: distinguishes own from inherited properties.
- `updateProduct`: applies an allow-listed patch immutably.
- `toPublicProduct`: exposes an explicit public projection.
- `groupByCategory`: groups records using a null-prototype dictionary.
- `countOwnKeys`: demonstrates own enumerable string-key counting.

Run `npm test` and `npm start`.

## Production case study: product API response

**Actor:** a backend service returning product details to a browser client.

**Goal:** return only approved fields and safely apply partial updates.

**Boundary:** request JSON is untrusted. The API validates types and allowed fields before using the data. Authentication and authorization remain separate server responsibilities.

**Chosen design:** validate the record, reject unknown patch keys, create a new updated object, and map internal data to an explicit public shape.

**Failure cases:**
1. A client submits `admin: true`; the allow-list rejects the unexpected field.
2. A field exists on a prototype but not on the record; `Object.hasOwn` avoids treating it as supplied input.
3. Internal fields such as cost or supplier notes must not leak; explicit projection prevents accidental serialization of the entire internal object.

## Trade-offs

| Design | Benefit | Risk/cost |
|---|---|---|
| Mutate existing record | Fewer allocations | Shared references can observe unintended changes |
| Object spread update | Clear shallow immutable update | Nested references remain shared |
| Explicit projection | Stable, controlled API contract | Must be updated when public fields change |
| Generic serialization of all fields | Less mapping code | Accidental data exposure and unstable contracts |

## Security notes

- Never treat a client-supplied property such as `isAdmin` as proof of authorization.
- Avoid blindly merging untrusted objects into privileged configuration or objects with sensitive behavior.
- Prefer allow-listed fields and schema validation.
- A null-prototype dictionary can be useful for arbitrary string keys, but choose `Map` when key types, insertion semantics or frequent add/remove operations make it a better fit.

## Exercises

1. **Beginner:** implement `pick(record, keys)` that copies only requested own properties.
2. **Intermediate:** write a validator that rejects unexpected keys and reports all missing required keys.
3. **Advanced:** implement a safe nested update for `profile.preferences.locale` without mutating the original object.
4. **Challenge:** compare a plain object, `Object.create(null)` and `Map` for a user-controlled key dictionary.

## Debugging lab

Bug: code uses `"isAdmin" in requestBody` to decide whether the client explicitly supplied the field.

**Root cause:** `in` searches the prototype chain as well as own properties.

**Fix:** use `Object.hasOwn(requestBody, "isAdmin")`, then validate the value and enforce authorization independently.

## Interview questions

1. What is the difference between an own and inherited property?
2. Compare `in` and `Object.hasOwn`.
3. What does object spread copy, and what does it not copy?
4. Explain object identity and reference assignment.
5. What are enumerable properties?
6. When would you choose `Map` over a plain object?
7. Why is explicit API projection safer than serializing internal records?
8. What is a prototype pollution risk at a high level, and how do allow-lists help?

## Further reading

- [MDN: Working with objects](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_Objects)
- [MDN: Object reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object)
- [ECMAScript: Ordinary Object Internal Methods](https://tc39.es/ecma262/#sec-ordinary-object-internal-methods-and-internal-slots)

## Completion rubric

- [ ] Explain identity, own properties and prototype lookup.
- [ ] Demonstrate shallow-copy behavior.
- [ ] Implement and test a strict allow-listed update.
- [ ] Explain why public projection is a security boundary.
- [ ] Complete the exercises with normal and invalid-input tests.
