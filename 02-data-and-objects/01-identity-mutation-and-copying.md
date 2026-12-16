# Identity, Mutation, and Copying

## Why this topic matters

JavaScript variables do not contain object values in the same way they contain primitive values. An object variable gives access to an object identity. Assignment copies that identity, so two variables can observe the same mutable object.

## 1. Primitive values versus object identity

```js
let first = 10;
let second = first;
second += 1;
console.log(first, second); // 10 11

const original = { score: 10 };
const alias = original;
alias.score += 1;
console.log(original.score); // 11
console.log(original === alias); // true
```

The second example changes one object through two references. This is aliasing.

## 2. Mutation versus reassignment

```js
const user = { profile: { name: "Ravi" } };
// user = {}; // TypeError: const binding cannot be reassigned
user.profile.name = "Aman"; // mutation is allowed
```

`const` protects the binding, not the object graph. Use immutable update patterns when shared state makes mutation difficult to reason about.

## 3. Shallow copies

```js
const source = { name: "Ada", preferences: { theme: "dark" } };
const copy = { ...source };
copy.name = "Grace";
copy.preferences.theme = "light";

console.log(source.name); // Ada
console.log(source.preferences.theme); // light
```

Spread copies only the first level. Nested objects remain shared.

## 4. Choosing a copying strategy

- Object spread / array spread: shallow copy of plain data.
- `structuredClone(value)`: deep clone for supported structured-clone values; it does not clone functions and has defined limitations.
- Domain-specific mapping: best when you need to control which fields cross a boundary.
- JSON stringify/parse: not a general cloning solution; it loses or transforms values such as undefined, functions, symbols, dates and special numeric values.

## 5. Immutability by update

```js
const account = { id: 7, balance: 100, profile: { city: "Delhi" } };
const updated = {
  ...account,
  balance: account.balance + 50,
  profile: { ...account.profile, city: "Pune" }
};
```

The original remains unchanged and the changed nested object receives a new identity.

## Exercises

1. Predict the output of an assignment involving an object and an array.
2. Write a function that updates one user's email without mutating the input.
3. Demonstrate why copying an array with spread does not clone its object elements.
4. Explain when `structuredClone` is unsuitable.
5. Design a safe copy operation for a domain object containing a Date.

## Review checklist

- [ ] I can distinguish binding reassignment from object mutation.
- [ ] I can explain aliasing and identity equality.
- [ ] I know exactly which levels a shallow copy duplicates.
- [ ] I can choose a copying strategy based on the data contract.

## Senior-level discussion

Immutability is not automatically faster or better. It can simplify change detection and reduce shared-state bugs, but it may allocate more objects. Choose based on ownership, data size, update frequency and observability.
