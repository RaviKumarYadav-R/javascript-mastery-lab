# 05 — Numbers, IEEE 754 and numeric precision

**Level:** foundational → intermediate  
**Runtime:** Node.js 20+  
**Prerequisites:** primitive values, operators, functions, exceptions and modules.

## Outcomes

You will be able to explain JavaScript's Number model; identify floating-point precision and special values; validate numeric input without accidental coercion; use safe integers for bounded minor-unit money calculations; and state when decimal arithmetic requires a decimal or integer-based representation.

## Why this matters

A checkout service that calculates totals with binary floating-point can produce surprising decimal results. A quantity parser that blindly calls `Number(input)` may accept whitespace, exponent notation or values outside the safe-integer range. Numeric correctness is a domain invariant, not a formatting detail.

## Mental model: Number is binary floating point

JavaScript's ordinary `number` uses IEEE 754 binary64. It has finite precision; many decimal fractions have no exact binary representation:

```js
console.log(0.1 + 0.2); // 0.30000000000000004
console.log(Number.MAX_SAFE_INTEGER); // 9007199254740991
console.log(Number.MAX_SAFE_INTEGER + 1 === Number.MAX_SAFE_INTEGER + 2); // true
```

Important values and predicates:

- `NaN`: invalid numeric result; it is not equal to itself.
- `Infinity` / `-Infinity`: overflow or explicit infinite values.
- `-0`: distinct under `Object.is`, though `-0 === 0` is true.
- `Number.isFinite`: rejects non-finite numbers without coercing strings.
- `Number.isSafeInteger`: ensures integer arithmetic remains exactly representable within the safe range.

## Parsing is a contract

`Number("  ") === 0`, `Number("1e2") === 100` and `parseInt("12px", 10) === 12`. Those behaviors may be correct for a general-purpose language primitive but wrong for a quantity field. Define accepted syntax first, validate it, then convert. The example accepts only positive base-10 digit strings and rejects unsafe values.

Do not use `parseInt` as a generic validator. It parses a prefix, not necessarily the entire input.

## Money: integer minor units

For a currency with two decimal minor units, represent ₹12.99 as 1299 paise and multiply integers:

```js
const unitPricePaise = 1299;
const quantity = 3;
const totalPaise = unitPricePaise * quantity; // 3897
```

This avoids binary decimal fractions for the stored amount, but does not solve every monetary problem. Define currency scale, tax/discount rounding rules, maximum order size and overflow behavior. Some currencies have different minor-unit conventions. For high-value or complex financial calculations, use a well-reviewed decimal arithmetic library or a carefully designed integer/BigInt model with explicit rounding.

## Rounding is a policy decision

`Math.round` has defined tie behavior and binary floating-point inputs may already be approximations. Adding `Number.EPSILON` is a common mitigation for particular decimal rounding examples, not a universal decimal-arithmetic solution. The included helper is pedagogical; production financial rules should use integer minor units or decimal arithmetic and documented rounding policy.

## Runnable example

```bash
npm test
npm run demo
```

The demo prints an integer total in paise, the familiar floating-point sum and the classification of negative zero.

## Case study: order quantity and price

**Actor:** checkout API. **Goal:** calculate a line total from a catalog price and customer-supplied quantity.

**Boundary:** HTTP text input becomes a validated integer; trusted catalog data supplies a non-negative price in minor units; multiplication produces a safe integer.

**Failure modes:** blank or malformed quantity; exponent notation where not allowed; unsafe integer input; multiplication overflow; stale or invalid catalog price.

**Chosen design:** strict parser, safe-integer guards and integer minor units. **Rejected design:** permissive `Number(value)` followed by `Math.round(price * quantity * 100)`; it mixes parsing policy, floating-point approximation and monetary rounding.

## Alternatives and trade-offs

| Representation | Strength | Limitation |
|---|---|---|
| `number` | Fast, interoperable, broad API support | Binary precision; safe integer bound |
| Integer minor units | Exact bounded integer arithmetic | Currency scale and rounding must be explicit |
| `bigint` | Arbitrarily large integers | Cannot mix with Number; JSON needs conversion policy |
| Decimal library | Decimal arithmetic and explicit rounding | Dependency, API and precision policy must be reviewed |

## Security and reliability

Treat numeric input as untrusted. Validate syntax, range and domain meaning. Reject `NaN`, infinities and unsafe integers where exactness matters. Set upper bounds to prevent resource or billing abuse. Never assume that formatting a floating-point result to two decimal places repairs a calculation that was already performed imprecisely.

## Complexity

The supplied arithmetic operations are constant time for bounded Number inputs. BigInt cost grows with operand size. Parsing and regular-expression validation are linear in input length; enforce request-size limits at the API boundary.

## Exercises

1. Add `parseMoneyToMinorUnits("12.99")` that rejects more than two fractional digits and returns 1299. Document how negative values and leading zeros are handled.
2. Add a tax calculation with an explicit rounding policy. Include cases where the tax amount lands between minor units.
3. Implement a BigInt-based total for very large quantities and define a serialization format that does not lose precision.

## Debugging lab

**Bug:** an order of three items priced at ₹0.10 displays ₹0.30 in one view but the stored total differs.

**Reproduce:** calculate `0.1 * 3` and inspect the exact result. Trace where formatting is applied versus where the raw value is persisted.

**Fix:** represent price and total in integer paise or use a decimal arithmetic model; define rounding at the domain boundary and test it.

## Interview questions

1. Why is `0.1 + 0.2 !== 0.3`?
2. What does “safe integer” mean?
3. Why is `Number.isNaN` preferable to global `isNaN` for validation?
4. What is the difference between `===` and `Object.is` for negative zero and NaN?
5. Why does integer minor-unit money still require a rounding policy?

## Further reading

- [ECMAScript — Number Type](https://tc39.es/ecma262/#sec-ecmascript-language-types-number-type)
- [MDN — Numbers and strings](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Numbers_and_strings)
- [MDN — Number.isSafeInteger](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/isSafeInteger)
- [IEEE 754-2019](https://standards.ieee.org/ieee/754/6210/)

## Completion evidence

- [ ] Explain binary64 precision and special numeric values.
- [ ] Run tests and implement all three exercises.
- [ ] Demonstrate a floating-point money defect and correct representation.
- [ ] Document accepted input syntax, bounds and rounding policy.
