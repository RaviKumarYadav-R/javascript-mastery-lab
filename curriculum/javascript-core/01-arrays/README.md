# 01 — Arrays

**One topic, one lesson.** This lesson is only about JavaScript arrays: ordered indexed collections, their behavior, safe transformations and practical collection operations.

## Prerequisites and runtime

- Basic JavaScript expressions and variables.
- Node.js 20+ (the examples use ES modules and the built-in test runner).
- Run `npm test` and `npm start` from this directory.

## Outcomes

By the end, you should be able to:
1. Explain zero-based indexing, `length`, sparse slots and array identity.
2. Choose between mutating methods and non-mutating transformations.
3. Use `slice`, `splice`, `filter`, `map`, `reduce`, `find`, `some` and `every) appropriately.
4. Validate indexes and collection inputs at API boundaries.
5. Implement safe removal, reordering, summaries and pagination.
6. Test empty, invalid and out-of-range cases.

## Mental model

An array is an object with special behavior for integer-index-like property keys and a `length` property. It is not a mathematical list and it is not guaranteed to be dense.

```js
const values = ["red", "green"];
values[0];       // "red"
values.length;   // 2
values[2];       // undefined
values.push("blue");
```

Important distinctions:

- **Index:** an integer position beginning at zero.
- **Length:** one greater than the greatest present array index; assigning a larger index can create holes.
- **Dense array:** every index from zero through length - 1 has an element.
- **Sparse array:** one or more indexes are absent.
- **Mutation:** changing the existing array object.
- **Copy:** creating a different array object; a shallow copy still shares nested object references.

## Mechanics that matter

### Indexing and boundaries

`items[items.length]` is not the last item; it is the first position after the current end. Use `items.at(-1)` for the last element when supported by your target runtime. An empty array has no first or last item.

### Mutation versus non-mutation

Common mutators include `push`, `pop`, `shift`, `unshift`, `splice`, `sort` and `reverse`. Common non-mutating operations include `slice`, `concat`, `filter`, `map` and `toSorted` (where supported).

Do not assume a method is safe just because it returns a value: `sort()` returns the same array after mutating it. `slice()` returns a shallow copy.

### Iteration and transformations

- `map`: one output per visited element; transform.
- `filter`: keep elements that satisfy a predicate.
- `find`: first matching element, or `undefined`.
- `some`: whether at least one element matches.
- `every`: whether all visited elements match.
- `reduce`: fold values into one result; provide an initial accumulator for predictable empty-input behavior.

Choose the method that communicates intent. Avoid `reduce` when `map`, `filter` or a loop expresses the operation more clearly.

### Sparse arrays

```js
const sparse = [];
sparse[2] = "third";
console.log(sparse.length); // 3
console.log(0 in sparse);   // false
```

Several iterative methods skip holes. This can surprise code that assumes every index is present. Validate external data rather than relying on an array's appearance in a console.

## Runnable implementation

The `src/index.js` module contains independent operations:
- `inspectArray` — shape inspection.
- `addItem` — immutable append.
- `removeAt` — checked removal.
- `moveItem` — checked reorder.
- `summarizeNumbers` — numeric aggregation with empty-input semantics.
- `paginate` — deterministic page slicing.

Run:

```bash
npm install
npm test
npm start
```

No third-party packages are required; `npm install` is optional.

## Production case study: inventory dashboard

**Actor:** an inventory API serving a warehouse dashboard.

**Goal:** show a page of products, calculate a numeric stock summary and allow an operator to reorder a local view.

**Boundary:** the API receives a collection from a database adapter. The lesson's functions accept arrays and validate the contract; a real service must additionally validate each product record and authorize changes on the server.

**Constraints:** predictable ordering, no accidental mutation of shared cached data, explicit behavior for empty inventories and invalid page parameters.

**Chosen design:** immutable append for view-state changes, checked index operations, and pagination using `slice`. Keep database pagination at the database layer for large datasets; slicing an already-loaded million-row array is not an adequate server-side pagination strategy.

**Failure cases:**
1. Empty inventory: summary returns count and sum zero, with average/min/max represented as `null`.
2. Invalid page or page size: reject with a `RangeError` rather than silently returning misleading data.
3. Malformed numeric values: reject rather than allowing string concatenation or `NaN) to corrupt totals.

## Trade-offs

| Choice | Benefit | Cost |
|---|---|---|
| Mutate with `push` | Efficient and direct when ownership is exclusive | Can surprise other code holding the same reference |
| Copy with spread | Clear immutable update | Copies the outer array; nested values remain shared |
| `slice` pagination | Simple and deterministic | Still requires the full collection in memory |
| Database pagination | Scales to large datasets | Requires stable ordering and query/index design |

## Performance notes

- Index access is typically constant-time in mainstream engines, but do not build correctness assumptions on undocumented engine internals.
- `filter`, `map` and `slice` are linear in the number of visited/copied elements.
- Repeatedly spreading an accumulator inside a large `reduce` can create quadratic copying. Prefer a single local accumulator when mutation is safely contained.
- Measure realistic workloads before optimizing.

## Security and trust boundaries

Arrays do not validate their contents. Treat parsed JSON, request payloads and database results as untrusted until their element schema is checked. Do not use client-side array filtering as authorization; enforce access rules at the trusted server boundary.

## Exercises

1. **Beginner:** implement `firstN(items, n)` without mutating `items`. Define behavior for negative and non-integer `n`.
2. **Intermediate:** implement `removeAll(items, predicate)` and prove the source array is unchanged.
3. **Advanced:** implement cursor-style pagination over a sorted in-memory dataset. Explain why stable sorting is required and why this is not a replacement for database cursors.
4. **Challenge:** detect duplicate primitive values while preserving first-seen order. Compare a nested-loop solution with a `Set`-based solution.

## Debugging lab

Bug: a component calls `items.sort(compareByPrice)` to display a sorted view. Another component unexpectedly sees its original order change.

**Root cause:** `sort` mutates the array in place. The two components share one reference.

**Fix:** use `toSorted` where supported or `[...items].sort(compareByPrice)`. Add a regression test that asserts the source order remains unchanged.

## Interview questions

1. Why is `typeof []` equal to `"object"`, and how should arrays be detected?
2. Explain the difference between `slice` and `splice`.
3. Why can `length` be greater than the number of present elements?
4. What does a shallow copy mean for arrays containing objects?
5. When is `reduce` less readable than other array methods?
6. Why is `sort` dangerous when arrays are shared?
7. What is the time complexity of filtering an array of n elements?
8. Why should an API validate page and page-size values?

## Further reading

- [MDN: Indexed collections](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Indexed_collections)
- [MDN: Array reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array)
- [ECMAScript: Array Objects](https://tc39.es/ecma262/#sec-array-objects)

## Completion rubric

- [ ] Explain array identity, indexes, length and sparse slots without notes.
- [ ] Distinguish mutating from non-mutating methods.
- [ ] Complete all exercises with boundary tests.
- [ ] Explain the shared-reference sorting bug and its fix.
- [ ] Run the test suite and inspect the expected output.
