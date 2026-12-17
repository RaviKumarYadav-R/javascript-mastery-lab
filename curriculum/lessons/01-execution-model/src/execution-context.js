'use strict';

function createTrace(label = 'program') {
  const events = [];
  let sequence = 0;

  function record(type, details = {}) {
    const event = {
      sequence: ++sequence,
      label,
      type,
      ...details
    };
    events.push(event);
    return event;
  }

  return {
    record,
    snapshot() {
      return events.map((event) => ({ ...event }));
    },
    clear() {
      events.length = 0;
      sequence = 0;
    }
  };
}

function invokeWithTrace(trace, name, fn, args = []) {
  if (typeof fn !== 'function') {
    throw new TypeError('fn must be a function');
  }

  trace.record('enter', { name, argumentCount: args.length });

  try {
    const result = fn(...args);
    trace.record('return', { name, result });
    return result;
  } catch (error) {
    trace.record('throw', {
      name,
      errorName: error.name,
      message: error.message
    });
    throw error;
  }
}

function calculateInvoiceLine(quantity, unitPrice, trace) {
  trace.record('bind-parameters', { quantity, unitPrice });

  const subtotal = quantity * unitPrice;
  trace.record('compute-subtotal', { subtotal });

  const taxRate = 0.18;
  trace.record('bind-local', { taxRate });

  const tax = subtotal * taxRate;
  trace.record('compute-tax', { tax });

  const total = subtotal + tax;
  trace.record('compute-total', { total });
  return total;
}

function calculateInvoice(quantity, unitPrice) {
  const trace = createTrace('invoice');
  const total = invokeWithTrace(
    trace,
    'calculateInvoiceLine',
    calculateInvoiceLine,
    [quantity, unitPrice, trace]
  );
  return { total, trace: trace.snapshot() };
}

function nestedCallExample(trace) {
  function validate(value) {
    trace.record('validate', { value });
    if (!Number.isFinite(value)) {
      throw new TypeError('value must be finite');
    }
    return value >= 0;
  }

  function normalize(value) {
    trace.record('normalize', { value });
    return Math.round(value * 100) / 100;
  }

  function process(value) {
    trace.record('process-start', { value });
    const valid = validate(value);
    if (!valid) throw new RangeError('value cannot be negative');
    const normalized = normalize(value);
    trace.record('process-finish', { normalized });
    return normalized;
  }

  return process;
}

module.exports = {
  createTrace,
  invokeWithTrace,
  calculateInvoice,
  nestedCallExample
};
