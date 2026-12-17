/**
 * Numeric helpers for a small commerce domain.
 * Money is represented as integer minor units, not binary floating-point dollars.
 */

export function isFiniteNumber(value) {
  return typeof value === "number" && Number.isFinite(value);
}

export function parsePositiveQuantity(input) {
  if (typeof input !== "string" || input.trim() === "") {
    throw new TypeError("quantity must be a non-empty string");
  }
  if (!/^\\d+$/.test(input.trim())) {
    throw new TypeError("quantity must contain decimal digits only");
  }
  const quantity = Number(input.trim());
  if (!Number.isSafeInteger(quantity) || quantity <= 0) {
    throw new RangeError("quantity must be a positive safe integer");
  }
  return quantity;
}

export function calculateLineTotal(unitPriceMinor, quantity) {
  if (!Number.isSafeInteger(unitPriceMinor) || unitPriceMinor < 0) {
    throw new RangeError("unitPriceMinor must be a non-negative safe integer");
  }
  if (!Number.isSafeInteger(quantity) || quantity < 0) {
    throw new RangeError("quantity must be a non-negative safe integer");
  }
  const total = unitPriceMinor * quantity;
  if (!Number.isSafeInteger(total)) {
    throw new RangeError("line total exceeds safe integer precision");
  }
  return total;
}

export function roundToDecimalPlaces(value, places) {
  if (!Number.isFinite(value)) throw new TypeError("value must be finite");
  if (!Number.isInteger(places) || places < 0 || places > 10) {
    throw new RangeError("places must be an integer from 0 to 10");
  }
  const factor = 10 ** places;
  return Math.round((value + Number.EPSILON) * factor) / factor;
}

export function classifyNumber(value) {
  if (typeof value !== "number") return "not-a-number-type";
  if (Number.isNaN(value)) return "nan";
  if (value === Infinity) return "positive-infinity";
  if (value === -Infinity) return "negative-infinity";
  if (Object.is(value, -0)) return "negative-zero";
  return "finite";
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const unitPricePaise = 1299;
  const quantity = parsePositiveQuantity("3");
  console.log("total paise:", calculateLineTotal(unitPricePaise, quantity));
  console.log("0.1 + 0.2:", 0.1 + 0.2);
  console.log("classification:", classifyNumber(-0));
}
