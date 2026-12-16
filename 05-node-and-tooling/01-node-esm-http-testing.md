# Node.js, ESM, HTTP, and Testing

## 1. Runtime responsibilities

Node.js provides a JavaScript runtime and host APIs for files, processes, networking and streams. It is not a browser: DOM APIs are not globally available by default.

Inspect your environment with:

```bash
node --version
npm --version
node --help
```

## 2. ECMAScript modules

Use explicit module boundaries. In a package configured with `"type": "module"`, `.js` files are interpreted as ESM.

```js
// math.js
export function add(a, b) {
  if (typeof a !== "number" || typeof b !== "number") {
    throw new TypeError("add expects numbers");
  }
  return a + b;
}

// app.js
import { add } from "./math.js";
console.log(add(2, 3));
```

Avoid mixing CommonJS and ESM without understanding interop rules.

## 3. HTTP boundary

An HTTP handler should separate transport concerns from domain logic:
1. Parse the request.
2. Validate untrusted input.
3. Call a domain function.
4. Map known outcomes to status codes.
5. Return a stable response shape.
6. Log unexpected failures without exposing internals to clients.

Never trust client-side validation as the server's security boundary.

## 4. Environment configuration

Read configuration at startup, validate required values, and fail clearly when configuration is invalid. Keep real secrets out of source control; commit a safe `.env.example` only.

## 5. Testing layers

- Unit tests: isolated functions and domain rules.
- Integration tests: modules working together, including storage or HTTP boundaries.
- End-to-end tests: user-visible workflows in a realistic environment.

Test behavior and observable contracts, not private implementation details.

## Example with Node's built-in test runner

```js
// add.test.js
import test from "node:test";
import assert from "node:assert/strict";
import { add } from "./math.js";

test("adds two numbers", () => {
  assert.equal(add(2, 3), 5);
});

test("rejects non-number inputs", () => {
  assert.throws(() => add("2", 3), TypeError);
});
```

Run with `node --test`.

## Exercises

1. Build an ESM module with a narrow public API.
2. Read a JSON file and handle missing, malformed and inaccessible files.
3. Create a small HTTP endpoint with validation.
4. Test success, invalid input, not-found and unexpected-error paths.
5. Add structured logs with request identifiers, excluding credentials and sensitive payloads.

## Definition of done

A fresh clone can install, run tests, run linting and start the application using documented commands. No local machine state or secret is required.
