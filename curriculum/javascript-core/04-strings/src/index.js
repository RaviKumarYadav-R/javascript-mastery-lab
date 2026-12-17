/**
 * String utilities for user-facing text.
 * These functions deliberately distinguish code points from UTF-16 code units.
 */

/** Normalize whitespace at the edges without changing internal spacing. */
export function normalizeOuterWhitespace(value) {
  if (typeof value !== "string") throw new TypeError("value must be a string");
  return value.trim();
}

/** Count Unicode code points. This is not the same as grapheme-cluster count. */
export function countCodePoints(value) {
  if (typeof value !== "string") throw new TypeError("value must be a string");
  return [...value].length;
}

/** Return a safe display label with a maximum number of Unicode code points. */
export function truncateCodePoints(value, maxLength, suffix = "…") {
  if (typeof value !== "string") throw new TypeError("value must be a string");
  if (!Number.isInteger(maxLength) || maxLength < 0) {
    throw new RangeError("maxLength must be a non-negative integer");
  }
  if (typeof suffix !== "string") throw new TypeError("suffix must be a string");

  const points = [...value];
  if (points.length <= maxLength) return value;
  if (maxLength === 0) return "";
  const suffixPoints = [...suffix];
  if (suffixPoints.length >= maxLength) return suffixPoints.slice(0, maxLength).join("");
  return points.slice(0, maxLength - suffixPoints.length).join("") + suffix;
}

/** Compare strings using locale-aware ordering; callers should supply a locale. */
export function compareLabels(left, right, locale = "en") {
  if (typeof left !== "string" || typeof right !== "string") {
    throw new TypeError("labels must be strings");
  }
  return left.localeCompare(right, locale, { sensitivity: "base", numeric: true });
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const customerName = "  Zoë 👩‍💻  ";
  console.log("trimmed:", normalizeOuterWhitespace(customerName));
  console.log("code points:", countCodePoints(customerName));
  console.log("preview:", truncateCodePoints("Internationalization", 10));
  console.log("sorted:", ["item 10", "item 2", "Item 1"].sort(compareLabels));
}
