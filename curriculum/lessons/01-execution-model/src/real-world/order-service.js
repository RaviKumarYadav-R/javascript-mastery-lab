'use strict';

// DELIBERATELY UNSAFE: every invocation writes to the same module binding.
let currentOrder = null;

async function unsafeProcessOrder(order, pause = () => Promise.resolve()) {
  currentOrder = {
    id: order.id,
    items: [...order.items],
    discount: order.discount ?? 0
  };

  await pause();

  const subtotal = currentOrder.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return {
    orderId: currentOrder.id,
    subtotal,
    discount: currentOrder.discount,
    total: subtotal * (1 - currentOrder.discount)
  };
}

// CORRECTED: each invocation owns a separate requestState binding.
async function processOrder(order, pause = () => Promise.resolve()) {
  validateOrder(order);

  const requestState = {
    id: order.id,
    items: order.items.map((item) => ({ ...item })),
    discount: order.discount ?? 0
  };

  await pause();

  const subtotal = requestState.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return {
    orderId: requestState.id,
    subtotal,
    discount: requestState.discount,
    total: subtotal * (1 - requestState.discount)
  };
}

function validateOrder(order) {
  if (!order || typeof order !== 'object') {
    throw new TypeError('order must be an object');
  }
  if (typeof order.id !== 'string' || order.id.length === 0) {
    throw new TypeError('order.id is required');
  }
  if (!Array.isArray(order.items) || order.items.length === 0) {
    throw new TypeError('order.items must be a non-empty array');
  }

  for (const item of order.items) {
    if (
      !item ||
      !Number.isFinite(item.price) ||
      item.price < 0 ||
      !Number.isInteger(item.quantity) ||
      item.quantity < 1
    ) {
      throw new TypeError('each item needs a non-negative price and quantity');
    }
  }

  const discount = order.discount ?? 0;
  if (!Number.isFinite(discount) || discount < 0 || discount > 1) {
    throw new RangeError('discount must be between 0 and 1');
  }
}

function createOrderProcessor({ taxRate = 0.18, audit = () => {} } = {}) {
  if (!Number.isFinite(taxRate) || taxRate < 0) {
    throw new RangeError('taxRate must be non-negative');
  }
  if (typeof audit !== 'function') {
    throw new TypeError('audit must be a function');
  }

  return async function process(order) {
    validateOrder(order);

    const state = {
      id: order.id,
      lines: order.items.map((item) => ({
        price: item.price,
        quantity: item.quantity
      })),
      discount: order.discount ?? 0
    };

    const subtotal = state.lines.reduce(
      (sum, line) => sum + line.price * line.quantity,
      0
    );
    const discounted = subtotal * (1 - state.discount);
    const tax = discounted * taxRate;
    const total = discounted + tax;

    const result = {
      orderId: state.id,
      subtotal,
      discountAmount: subtotal - discounted,
      tax,
      total
    };

    audit({ type: 'order.processed', orderId: state.id, total });
    return result;
  };
}

module.exports = {
  unsafeProcessOrder,
  processOrder,
  validateOrder,
  createOrderProcessor
};
