/**
 * FUNCTIONS — a standalone JavaScript lesson.
 * Run: node src/index.js
 */

export function calculateLineTotal(unitPrice, quantity) {
  if (typeof unitPrice !== "number" || !Number.isFinite(unitPrice) || unitPrice < 0) {
    throw new RangeError("unitPrice must be a non-negative finite number");
  }
  if (!Number.isInteger(quantity) || quantity < 0) {
    throw new RangeError("quantity must be a non-negative integer");
  }
  return unitPrice * quantity;
}

export function applyDiscount(total, percentage = 0) {
  if (typeof total !== "number" || !Number.isFinite(total) || total < 0) {
    throw new RangeError("total must be a non-negative finite number");
  }
  if (typeof percentage !== "number" || percentage < 0 || percentage > 100) {
    throw new RangeError("percentage must be between 0 and 100");
  }
  return total * (1 - percentage / 100);
}

export function createGreeter(greeting) {
  if (typeof greeting !== "string" || greeting.trim() === "") {
    throw new TypeError("greeting must be a non-empty string");
  }
  return function greet(name) {
    if (typeof name !== "string" || name.trim() === "") {
      throw new TypeError("name must be a non-empty string");
    }
    return `${greeting}, ${name.trim()}!`;
  };
}

export function compose(...functions) {
  if (!functions.every((fn) => typeof fn === "function")) {
    throw new TypeError("compose accepts functions only");
  }
  return (input) => functions.reduceRight((value, fn) => fn(value), input);
}

export function once(callback) {
  if (typeof callback !== "function") throw new TypeError("callback must be a function");
  let called = false;
  let result;
  return function (...args) {
    if (!called) {
      result = callback.apply(this, args);
      called = true;
    }
    return result;
  };
}

export function makeRetryable(operation, maxAttempts = 3) {
  if (typeof operation !== "function") throw new TypeError("operation must be a function");
  if (!Number.isInteger(maxAttempts) || maxAttempts < 1) {
    throw new RangeError("maxAttempts must be a positive integer");
  }
  return function (...args) {
    let lastError;
    for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
      try {
        return operation.apply(this, args);
      } catch (error) {
        lastError = error;
      }
    }
    throw lastError;
  };
}

if (process.argv[1] && import.meta.url === new URL(process.argv[1], "file:").href) {
  const subtotal = calculateLineTotal(499, 2);
  console.log("Subtotal:", subtotal);
  console.log("After discount:", applyDiscount(subtotal, 10));
  const greet = createGreeter("Welcome");
  console.log(greet("Ravi"));
  const doubleThenAddOne = compose((value) => value + 1, (value) => value * 2);
  console.log("Composed result:", doubleThenAddOne(5));
}
