# Lesson 4 — Functions and Scope

## Function forms
Function declarations, function expressions and arrow functions differ in syntax and runtime behavior.

```js
function add(a, b) { return a + b; }
const multiply = function (a, b) { return a * b; };
const square = value => value * value;
```

Arrow functions do not have their own this or arguments; they capture lexical this. Do not mechanically replace every method with an arrow function.

## Scope and closures
Lexical scope determines where identifiers can be accessed. A closure is a function retaining access to variables from its outer lexical environment.

```js
function makeCounter() {
  let count = 0;
  return function increment() {
    count += 1;
    return count;
  };
}
const next = makeCounter();
next(); // 1
next(); // 2
```

Closures are useful for private state, callbacks and function factories. They can also retain memory longer than intended if references remain reachable.

## this
For ordinary functions, this is determined by the call site. Method calls, explicit binding and constructor calls have different rules. Arrow functions inherit this from their surrounding scope.

```js
const account = {
  balance: 50,
  show() { return this.balance; }
};
account.show(); // 50
const show = account.show;
// Calling show() does not retain account as its receiver.
```

Use call, apply or bind when explicit receiver binding is needed.

## Exercises
1. Implement a function factory that creates a tax calculator for a supplied rate.
2. Implement once(fn) so the wrapped function executes only once.
3. Implement memoize(fn) for primitive arguments; document the cache-key limitation.
4. Predict this in method, detached method, bound method and arrow callback examples.
5. Explain lexical scope versus dynamic call context.

## Completion task
Build a module that exposes public methods while keeping internal state private. Test its public contract and explain its closure behavior.
