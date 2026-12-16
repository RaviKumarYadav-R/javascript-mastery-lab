# Promises, Errors, and Cancellation

## Promise states

A promise is pending, fulfilled or rejected. Once settled, it cannot change state. A promise represents a future result; it does not itself make an operation parallel.

## 1. Chaining

```js
function loadUser(id) {
  return fetch(`/api/users/${encodeURIComponent(id)}`)
    .then((response) => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.json();
    });
}

loadUser("42")
  .then((user) => console.log(user.name))
  .catch((error) => console.error("Could not load user:", error));
```

Returning a value from `then` fulfills the next promise with that value. Throwing rejects the next promise. Returning another promise adopts its eventual state.

## 2. async/await

```js
async function getJson(url, { signal } = {}) {
  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error(`Request failed with HTTP ${response.status}`);
  }
  return response.json();
}
```

An async function always returns a promise. Awaiting a rejected promise throws at the await expression.

## 3. Promise combinators

- `Promise.all`: fulfills when all fulfill; rejects when one rejects.
- `Promise.allSettled`: waits for every input to settle.
- `Promise.race`: settles with the first settled input.
- `Promise.any`: fulfills with the first fulfillment; rejects with AggregateError if all reject.

Choose based on the required failure semantics, not just syntax preference.

## 4. Cancellation

Promises have no universal built-in cancellation protocol. Many web APIs accept AbortSignal.

```js
const controller = new AbortController();
const timeout = setTimeout(() => controller.abort(), 5_000);

try {
  const response = await fetch("/api/report", { signal: controller.signal });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const report = await response.json();
  console.log(report);
} catch (error) {
  if (error.name === "AbortError") {
    console.log("Request was aborted");
  } else {
    throw error;
  }
} finally {
  clearTimeout(timeout);
}
```

Cancellation is cooperative: the operation must observe the signal.

## 5. Concurrency is not rate limiting

Launching 500 requests with `Promise.all` can overwhelm a service. A concurrency limiter bounds simultaneous work; a rate limiter bounds starts over time. They solve different problems.

## Exercises

1. Rewrite a promise chain using async/await without changing error behavior.
2. Use allSettled to report partial success.
3. Add cancellation to a long-running fetch.
4. Implement a concurrency-limited mapper.
5. Explain why retrying a payment POST can be dangerous without idempotency support.

## Production checklist

- [ ] HTTP errors are checked; fetch does not reject merely because status is 4xx/5xx.
- [ ] Errors retain useful context without leaking secrets.
- [ ] Requests can be cancelled where appropriate.
- [ ] Concurrency and request rate are bounded.
- [ ] Retries use an explicit policy, backoff and idempotency analysis.
