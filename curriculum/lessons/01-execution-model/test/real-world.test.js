'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const {
  processOrder,
  validateOrder,
  createOrderProcessor
} = require('../src/real-world/order-service');
const {
  buildUnsafeHandlers,
  buildSafeHandlers,
  createJobRunner
} = require('../src/real-world/job-runner');

const orderA = {
  id: 'order-A',
  items: [{ price: 100, quantity: 2 }],
  discount: 0.1
};

const orderB = {
  id: 'order-B',
  items: [{ price: 25, quantity: 4 }],
  discount: 0.25
};

test('correct service isolates request state across async interleaving', async () => {
  let releaseA;
  const pauseA = () => new Promise((resolve) => { releaseA = resolve; });
  const resultA = processOrder(orderA, pauseA);
  const resultB = await processOrder(orderB);
  releaseA();
  const resultAValue = await resultA;

  assert.equal(resultAValue.orderId, 'order-A');
  assert.equal(resultAValue.subtotal, 200);
  assert.equal(resultB.orderId, 'order-B');
  assert.equal(resultB.subtotal, 100);
});

test('order validation rejects missing items', () => {
  assert.throws(() => validateOrder({ id: 'x', items: [] }), TypeError);
});

test('order validation rejects invalid discounts', () => {
  assert.throws(() => validateOrder({
    id: 'x',
    items: [{ price: 1, quantity: 1 }],
    discount: 1.2
  }), RangeError);
});

test('order processor calculates subtotal, discount, tax, and total', async () => {
  const process = createOrderProcessor({ taxRate: 0.1 });
  const result = await process(orderA);
  assert.equal(result.subtotal, 200);
  assert.equal(result.discountAmount, 20);
  assert.equal(result.tax, 18);
  assert.equal(result.total, 198);
});

test('order processor emits an audit event', async () => {
  const events = [];
  const process = createOrderProcessor({
    audit: (event) => events.push(event)
  });
  await process(orderA);
  assert.equal(events[0].type, 'order.processed');
  assert.equal(events[0].orderId, 'order-A');
});

test('unsafe var-loop handlers observe final index lookup', () => {
  const handlers = buildUnsafeHandlers(['email', 'invoice', 'report']);
  assert.deepEqual(handlers.map((handler) => handler()), [
    'running:undefined',
    'running:undefined',
    'running:undefined'
  ]);
});

test('safe let-loop handlers preserve per-iteration binding', () => {
  const handlers = buildSafeHandlers(['email', 'invoice', 'report']);
  assert.deepEqual(handlers.map((handler) => handler()), [
    'running:email',
    'running:invoice',
    'running:report'
  ]);
});

test('job runner records successful completion', async () => {
  const runner = createJobRunner();
  const id = runner.register('welcome-email', async (input) => {
    return 'sent:' + input.email;
  });
  assert.equal(await runner.run(id, { email: 'a@example.test' }), 'sent:a@example.test');
  assert.equal(runner.inspect(id).status, 'completed');
});

test('job runner records failure and rethrows', async () => {
  const runner = createJobRunner();
  const id = runner.register('broken-job', async () => {
    throw new Error('remote unavailable');
  });
  await assert.rejects(runner.run(id), /remote unavailable/);
  assert.equal(runner.inspect(id).status, 'failed');
});

test('job runner rejects unknown identifiers', async () => {
  const runner = createJobRunner();
  await assert.rejects(runner.run(999), /unknown job/);
});

test('job runner rejects duplicate concurrent execution', async () => {
  const runner = createJobRunner();
  let release;
  const id = runner.register('slow-job', () => new Promise((resolve) => {
    release = resolve;
  }));
  const firstRun = runner.run(id);
  await Promise.resolve();
  await assert.rejects(runner.run(id), /already running/);
  release('done');
  assert.equal(await firstRun, 'done');
});
