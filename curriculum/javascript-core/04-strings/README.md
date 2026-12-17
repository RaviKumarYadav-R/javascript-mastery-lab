# 04 — Strings, Unicode and text correctness

**Level:** foundational → intermediate  
**Runtime:** Node.js 20+; modern browsers support the same core string APIs.  
**Prerequisites:** variables, functions, arrays, modules and exceptions.

## Outcomes

By the end, you can explain UTF-16 code units versus Unicode code points versus grapheme clusters; choose the correct iteration strategy; normalize and compare display text; and identify why naive truncation can corrupt user-visible text.

## Why this matters

A product catalogue may store customer names, search terms and labels containing accents, emoji or scripts outside the Basic Multilingual Plane. JavaScript strings are UTF-16 sequences, not arrays of user-perceived characters. Treating `string.length` as “number of characters” can produce incorrect limits, broken previews and confusing cursor positions.

## Mental model

- A JavaScript string is an immutable sequence of UTF-16 code units.
- `length` reports code units. A supplementary Unicode code point usually occupies a surrogate pair (two code units).
- `for...of` and spread iterate code points, so they avoid splitting surrogate pairs.
- A grapheme cluster is closer to a user-perceived character. It may contain several code points: for example, a base letter plus combining mark, or a joined emoji sequence.
- Normalization (NFC/NFD) changes representation equivalence; it is not sanitization and does not make text safe for HTML, SQL or shell use.

## Mechanics and invariants

### Indexing and iteration

```js
const face = "😀";
console.log(face.length);       // 2 UTF-16 code units
console.log([...face].length);  // 1 Unicode code point
console.log(face[0]);           // one half of a surrogate pair
```

Use indexed access when you intentionally need UTF-16 offsets (many browser APIs use them). Use code-point iteration for code-point-aware traversal. Use `Intl.Segmenter` when the requirement is user-perceived grapheme boundaries:

```js
const segmenter = new Intl.Segmenter("en", { granularity: "grapheme" });
const graphemes = [...segmenter.segment("👩‍💻e\u0301")].map(x => x.segment);
console.log(graphemes); // ["👩‍💻", "é"]
```

### Equality and normalization

Two visually equivalent strings can have different code-point sequences:

```js
const composed = "é";
const decomposed = "e\u0301";
console.log(composed === decomposed); // false
console.log(composed.normalize("NFC") === decomposed.normalize("NFC")); // true
```

Normalize only when the product's identity/search rules require it. Preserve original input when exact representation matters (for example, signed payloads or forensic logs).

### Case conversion and locale

`toLowerCase()` is not a universal substitute for locale-aware comparison. Turkish dotted/dotless I and other language-specific rules demonstrate why locale is a product requirement, not a cosmetic detail. Use `Intl.Collator` or `localeCompare` with an explicit locale for sorting/search comparison. Do not use locale comparison as a security-sensitive identifier equality check.

## Runnable example

From this directory:

```bash
npm test
npm run demo
```

The source module includes whitespace handling, code-point counting, code-point-safe truncation and locale-aware label sorting. Expected demo output includes a trimmed name, a code-point count, a shortened label and naturally ordered item labels. Exact output may vary where locale data differs.

## Case study: catalogue labels

A marketplace renders a 32-unit product label in cards. A customer enters emoji and accented text. The product requirement is to avoid splitting surrogate pairs, keep the original stored value, and show a compact preview.

**Chosen design:** preserve source text; truncate by code point for this exercise; use `Intl.Segmenter` if the specification means visible graphemes; test composed/decomposed forms and joined emoji.

**Rejected shortcut:** `value.slice(0, 32)`. It counts UTF-16 code units and can split a surrogate pair. It also does not solve grapheme-cluster boundaries.

**Failure modes:** non-string input; negative limit; a suffix longer than the limit; combining marks; locale-specific ordering; malicious markup rendered without output encoding.

## Alternatives and trade-offs

| Requirement | Approach | Trade-off |
|---|---|---|
| UTF-16 offset compatible with DOM APIs | index / `slice` | Can split code points |
| Code-point iteration | spread / `for...of` | Can split grapheme clusters |
| User-perceived characters | `Intl.Segmenter` | More semantic complexity; locale/runtime support matters |
| Language-aware sorting | `Intl.Collator` | Locale-dependent results |
| Canonical equivalence | `normalize("NFC")` | Changes representation; define storage policy |

## Security and privacy

Strings are data, not trusted markup. Escape/encode for the output context (HTML text, HTML attribute, URL component, etc.). Do not assume trimming, normalization or case conversion prevents injection. Avoid logging full user text where it may contain personal or secret data.

## Complexity

The helpers in `src/index.js` are linear in the number of code points (plus locale-comparison implementation cost). Spread creates an intermediate array, so for very large strings prefer a streaming `for...of` loop when possible. Benchmark with representative text rather than invented timings.

## Exercises

1. Add a `countGraphemes(value, locale)` implementation using `Intl.Segmenter`; test a joined emoji and a combining-mark sequence.
2. Implement `normalizeForSearch(value, locale)` with an explicit product policy for NFC and case handling. Explain why it must not be reused for password comparison.
3. Build a title-preview function with a configurable grapheme limit and suffix. Test empty strings, exact boundaries, combining marks and emoji sequences.

## Debugging lab

**Bug:** a profile editor accepts a 20-character display name, but some emoji names are cut in half. Reproduce with `"A".repeat(19) + "😀"` and a UTF-16 `slice(0, 20)`.

**Root cause:** the requirement says “characters” but implementation uses code units. Decide whether product means code points or grapheme clusters, then select and test the matching algorithm.

## Interview questions

1. Why can `"😀".length` equal 2?
2. What is the difference between code points and grapheme clusters?
3. Why is `slice` not Unicode-character-aware?
4. When would `Intl.Segmenter` be preferable to spread?
5. Why should normalization not be treated as sanitization?

Strong answers distinguish storage representation, iteration semantics and user-visible text requirements.

## Further reading

- [ECMAScript — Text Processing](https://tc39.es/ecma262/#sec-text-processing)
- [MDN — String](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String)
- [MDN — Intl.Segmenter](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Segmenter)
- [Unicode Standard Annex #29 — Text Segmentation](https://www.unicode.org/reports/tr29/)

## Completion evidence

- [ ] Explain code units, code points and grapheme clusters without conflating them.
- [ ] Run all tests and add the three exercises.
- [ ] Demonstrate a failure from naive slicing and a corrected implementation.
- [ ] State the exact text-length rule your hypothetical product uses.
