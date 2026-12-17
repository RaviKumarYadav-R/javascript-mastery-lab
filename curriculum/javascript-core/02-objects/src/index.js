/**
 * OBJECTS — a standalone JavaScript lesson.
 * Run: node src/index.js
 */

export function createProduct({ id, name, price, inStock = true }) {
  if (typeof id !== "string" || id.trim() === "") throw new TypeError("id is required");
  if (typeof name !== "string" || name.trim() === "") throw new TypeError("name is required");
  if (typeof price !== "number" || !Number.isFinite(price) || price < 0) {
    throw new RangeError("price must be a non-negative finite number");
  }
  if (typeof inStock !== "boolean") throw new TypeError("inStock must be boolean");
  return { id, name, price, inStock };
}

export function readOwnProperty(record, key) {
  if (record === null || typeof record !== "object") throw new TypeError("record must be an object");
  return Object.hasOwn(record, key)
    ? { exists: true, value: record[key] }
    : { exists: false, value: undefined };
}

export function updateProduct(product, patch) {
  if (product === null || typeof product !== "object" || Array.isArray(product)) {
    throw new TypeError("product must be a plain record-like object");
  }
  if (patch === null || typeof patch !== "object" || Array.isArray(patch)) {
    throw new TypeError("patch must be an object");
  }
  const allowed = new Set(["name", "price", "inStock"]);
  for (const key of Object.keys(patch)) {
    if (!allowed.has(key)) throw new TypeError(`unsupported field: ${key}`);
  }
  const next = { ...product, ...patch };
  return createProduct(next);
}

export function toPublicProduct(product) {
  const { id, name, price, inStock } = product;
  return { id, name, price, inStock };
}

export function groupByCategory(products) {
  if (!Array.isArray(products)) throw new TypeError("products must be an array");
  return products.reduce((groups, product) => {
    const category = product.category;
    if (typeof category !== "string" || category.trim() === "") {
      throw new TypeError("every product needs a category");
    }
    (groups[category] ??= []).push(product);
    return groups;
  }, Object.create(null));
}

export function countOwnKeys(value) {
  if (value === null || (typeof value !== "object" && typeof value !== "function")) {
    throw new TypeError("value must be an object or function");
  }
  return Object.keys(value).length;
}

if (process.argv[1] && import.meta.url === new URL(process.argv[1], "file:").href) {
  const product = createProduct({ id: "sku-1", name: "Mechanical keyboard", price: 2499 });
  console.log("Product:", product);
  console.log("Own name property:", readOwnProperty(product, "name"));
  console.log("Updated:", updateProduct(product, { price: 2299 }));
  console.log("Public view:", toPublicProduct(product));
}
