# Lesson 2 — Equality and Coercion

## Equality operators
=== compares without the usual type coercion. == applies abstract equality rules, which can produce surprising conversions. Prefer strict equality unless a specific coercion is intentional and documented.

```js
0 == false;          // true
0 === false;         // false
"" == 0;             // true
"" === 0;            // false
null == undefined;   // true
null === undefined;  // false
({ id: 1 }) === ({ id: 1 }); // false
```

Strict equality does not make object comparison structural.

## Truthiness
Falsy values include false, 0, -0, 0n, "", null, undefined and NaN. Everything else is truthy, including empty arrays and empty objects.

```js
Boolean([]);  // true
Boolean({});  // true
Boolean("0"); // true
```

Do not use truthiness when zero or an empty string is a valid input. Use explicit checks such as value !== undefined.

## Explicit conversion
```js
Number("12");     // 12
Number("hello");  // NaN
String(42);       // "42"
Boolean("false"); // true: non-empty string
```

For numeric user input, validate the conversion result and domain constraints.

## Exercises
1. Predict and run: [] == false, [] === false, Boolean("0"), Number(""), Number("  ").
2. Implement parsePositiveAmount(input). Accept numeric strings and finite positive numbers; reject blank strings, NaN, Infinity, zero and negatives.
3. Explain why if (value) is wrong when zero is meaningful.
4. Create a table of at least eight coercion examples with predicted and actual results.

## Completion task
Implement explicit input parsing with tests for valid, invalid, empty and boundary inputs. Explain why you selected each check.
