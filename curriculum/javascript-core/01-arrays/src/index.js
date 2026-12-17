/**
 * ARRAYS — a standalone JavaScript lesson.
 * Run: node src/index.js
 */

export function createInventory() {
  // An array is an ordered, zero-indexed collection. Its length is not a
  // guarantee that every index contains an element (arrays can be sparse).
  return ["keyboard", "mouse", "monitor"];
}

export function inspectArray(items) {
  if (!Array.isArray(items)) {
    throw new TypeError("items must be an array");
  }

  return {
    length: items.length,
    first: items[0],
    last: items.at(-1),
    isEmpty: items.length === 0,
  };
}

export function addItem(items, item) {
  if (!Array.isArray(items)) throw new TypeError("items must be an array");
  // Return a new array so the caller's collection remains unchanged.
  return [...items, item];
}

export function removeAt(items, index) {
  if (!Array.isArray(items)) throw new TypeError("items must be an array");
  if (!Number.isInteger(index) || index < 0 || index >= items.length) {
    throw new RangeError("index is outside the array");
  }
  return items.filter((_, currentIndex) => currentIndex !== index);
}

export function moveItem(items, from, to) {
  if (!Array.isArray(items)) throw new TypeError("items must be an array");
  const valid = (index) => Number.isInteger(index) && index >= 0 && index < items.length;
  if (!valid(from) || !valid(to)) throw new RangeError("move indexes must exist");
  const copy = [...items];
  const [item] = copy.splice(from, 1);
  copy.splice(to, 0, item);
  return copy;
}

export function summarizeNumbers(values) {
  if (!Array.isArray(values)) throw new TypeError("values must be an array");
  if (!values.every((value) => typeof value === "number" && Number.isFinite(value))) {
    throw new TypeError("all entries must be finite numbers");
  }
  if (values.length === 0) return { count: 0, sum: 0, average: null, min: null, max: null };

  const sum = values.reduce((total, value) => total + value, 0);
  return {
    count: values.length,
    sum,
    average: sum / values.length,
    min: Math.min(...values),
    max: Math.max(...values),
  };
}

export function paginate(items, page, pageSize) {
  if (!Array.isArray(items)) throw new TypeError("items must be an array");
  if (!Number.isInteger(page) || page < 1) throw new RangeError("page starts at 1");
  if (!Number.isInteger(pageSize) || pageSize < 1) throw new RangeError("pageSize must be positive");
  const start = (page - 1) * pageSize;
  return {
    page,
    pageSize,
    totalItems: items.length,
    totalPages: Math.ceil(items.length / pageSize),
    items: items.slice(start, start + pageSize),
  };
}

// Demonstration is deliberately guarded so importing the module has no side effects.
if (import.meta.url === new URL(process.argv[1], "file:").href) {
  const inventory = createInventory();
  console.log("Inventory:", inventory);
  console.log("Inspection:", inspectArray(inventory));
  console.log("After adding:", addItem(inventory, "webcam"));
  console.log("Numbers:", summarizeNumbers([12, 18, 20]));
  console.log("Page 2:", paginate(inventory, 2, 2));
}
