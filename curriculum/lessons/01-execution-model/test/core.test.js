'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const execution = require('../src/execution-context');
const scope = require('../src/scope-resolution');
const declarations = require('../src/declaration-instantiation');
const stack = require('../src/call-stack');
const closures = require('../src/closures');

test('trace assigns monotonically increasing sequence numbers', () => {
  const trace = execution.createTrace('test');
  trace.record('start');
  trace.record('finish');
  assert.deepEqual(trace.snapshot().map((event) => event.sequence), [1, 2]);
});

test('trace clear resets events and sequence', () => {
  const trace = execution.createTrace();
  trace.record('before');
  trace.clear();
  assert.equal(trace.snapshot().length, 0);
  assert.equal(trace.record('after').sequence, 1);
});

test('invokeWithTrace returns the function result', () => {
  const trace = execution.createTrace();
  assert.equal(execution.invokeWithTrace(trace, 'double', (x) => x * 2, [21]), 42);
});

test('invokeWithTrace records entry and return', () => {
  const trace = execution.createTrace();
  execution.invokeWithTrace(trace, 'identity', (x) => x, ['x']);
  assert.deepEqual(trace.snapshot().map((event) => event.type), ['enter', 'return']);
});

test('invokeWithTrace records thrown errors and rethrows', () => {
  const trace = execution.createTrace();
  assert.throws(() => execution.invokeWithTrace(trace, 'explode', () => {
    throw new Error('failure');
  }), /failure/);
  assert.equal(trace.snapshot()[1].type, 'throw');
});

test('invoice calculation includes tax', () => {
  assert.equal(execution.calculateInvoice(2, 100).total, 236);
});

test('nested process normalizes to cents', () => {
  const process = execution.nestedCallExample(execution.createTrace());
  assert.equal(process(12.345), 12.35);
});

test('nested process rejects non-finite values', () => {
  const process = execution.nestedCallExample(execution.createTrace());
  assert.throws(() => process(Number.NaN), TypeError);
});

test('nested process rejects negative values', () => {
  const process = execution.nestedCallExample(execution.createTrace());
  assert.throws(() => process(-1), RangeError);
});

test('inner binding shadows outer binding', () => {
  const result = scope.demonstrateShadowing();
  assert.equal(result.outerAccount, 'global-account');
  assert.equal(result.authorization.account, 'request-account');
});

test('nested function resolves outer lexical bindings', () => {
  assert.equal(scope.resolveFromNestedScopes(), 'Northwind/Platform/Engineer');
});

test('let loop iteration creates distinct bindings', () => {
  assert.deepEqual(scope.demonstrateBlockScope(), [
    'task-0:0', 'task-1:1', 'task-2:2'
  ]);
});

test('configuration reader validates input', () => {
  assert.throws(() => scope.createConfigurationReader(null), TypeError);
});

test('configuration reader applies defaults', () => {
  assert.deepEqual(scope.createConfigurationReader({})(), {
    environment: 'development',
    region: 'local',
    featureFlags: undefined
  });
});

test('configuration reader captures primitive values at creation', () => {
  const source = { environment: 'test', region: 'eu-west' };
  const read = scope.createConfigurationReader(source);
  source.environment = 'production';
  assert.equal(read().environment, 'test');
});

test('configuration reader retains referenced object identity', () => {
  const flags = { beta: false };
  const read = scope.createConfigurationReader({ featureFlags: flags });
  flags.beta = true;
  assert.equal(read().featureFlags.beta, true);
});

test('counter preserves state across calls', () => {
  const counter = scope.createScopedCounter(4);
  assert.equal(counter.increment(), 5);
  assert.equal(counter.read(), 5);
});

test('counter reset changes captured binding', () => {
  const counter = scope.createScopedCounter(9);
  counter.reset(2);
  assert.equal(counter.read(), 2);
});

test('counter validates values', () => {
  assert.throws(() => scope.createScopedCounter(1.5), TypeError);
  assert.throws(() => scope.createScopedCounter().reset('zero'), TypeError);
});

test('var is initialized to undefined before assignment', () => {
  assert.deepEqual(declarations.readVarBeforeAssignment(), {
    before: undefined,
    after: 'initialized later'
  });
});

test('function declaration is callable before textual position', () => {
  assert.equal(declarations.callFunctionDeclarationBeforeTextualPosition(), 'order:checkout');
});

test('let can be reassigned after initialization', () => {
  assert.deepEqual(declarations.lexicalBindingAfterInitialization(), ['created', 'validated']);
});

test('let temporal dead zone read throws ReferenceError', () => {
  assert.throws(declarations.readLexicalBindingInTemporalDeadZone, ReferenceError);
});

test('const temporal dead zone read throws ReferenceError', () => {
  assert.throws(declarations.readConstBeforeInitialization, ReferenceError);
});

test('error catcher returns structured error details', () => {
  const result = declarations.catchReferenceError(() => {
    throw new ReferenceError('not initialized');
  });
  assert.equal(result.ok, false);
  assert.equal(result.name, 'ReferenceError');
  assert.match(result.message, /not initialized/);
});

test('recursive factorial calculates small input', () => {
  assert.equal(stack.factorialRecursive(5), 120);
});

test('iterative factorial calculates same result', () => {
  assert.equal(stack.factorialIterative(5), 120);
});

test('both factorial implementations define zero factorial', () => {
  assert.equal(stack.factorialRecursive(0), 1);
  assert.equal(stack.factorialIterative(0), 1);
});

test('factorial rejects negative input', () => {
  assert.throws(() => stack.factorialIterative(-1), RangeError);
});

test('factorial rejects non-integer input', () => {
  assert.throws(() => stack.factorialRecursive(2.5), RangeError);
});

test('explicit work stack sums numbers', () => {
  assert.equal(stack.sumWithExplicitStack([1, 2, 3, 4]), 10);
});

test('explicit work stack accepts empty input', () => {
  assert.equal(stack.sumWithExplicitStack([]), 0);
});

test('explicit work stack rejects non-array input', () => {
  assert.throws(() => stack.sumWithExplicitStack('123'), TypeError);
});

test('explicit work stack rejects non-finite elements', () => {
  assert.throws(() => stack.sumWithExplicitStack([1, Infinity]), TypeError);
});

test('iterative tree walk visits depth-first order', () => {
  const tree = {
    value: 'root',
    children: [
      { value: 'left', children: [{ value: 'left-child' }] },
      { value: 'right', children: [] }
    ]
  };
  assert.deepEqual(stack.walkTreeIteratively(tree), [
    'root', 'left', 'left-child', 'right'
  ]);
});

test('tree walk rejects invalid root', () => {
  assert.throws(() => stack.walkTreeIteratively(null), TypeError);
});

test('nested calls return inner result to outer caller', () => {
  const trace = [];
  assert.equal(stack.runNestedCalls(trace), 13);
  assert.deepEqual(trace, ['first:4', 'second:5', 'third:10']);
});

test('bank account closes over private balance', () => {
  const account = closures.createBankAccount({
    openingBalance: 100,
    accountId: 'acct-1'
  });
  assert.equal(account.deposit(25), 125);
  assert.equal(account.withdraw(10), 115);
  assert.equal(account.getBalance(), 115);
  assert.equal('balance' in account, false);
});

test('bank account rejects overdraft', () => {
  const account = closures.createBankAccount({
    openingBalance: 10,
    accountId: 'acct-2'
  });
  assert.throws(() => account.withdraw(11), RangeError);
});

test('bank account returns defensive statement copy', () => {
  const account = closures.createBankAccount({
    openingBalance: 10,
    accountId: 'acct-3'
  });
  account.deposit(5);
  const statement = account.getStatement();
  statement.length = 0;
  assert.equal(account.getStatement().length, 1);
});

test('bank account validates constructor values', () => {
  assert.throws(() => closures.createBankAccount({
    openingBalance: -1,
    accountId: 'acct'
  }), RangeError);
  assert.throws(() => closures.createBankAccount({
    openingBalance: 0,
    accountId: ''
  }), TypeError);
});

test('rate limiter allows requests up to configured limit', () => {
  let now = 1000;
  const allow = closures.createRateLimiter({
    limit: 2,
    windowMs: 500,
    now: () => now
  });
  assert.equal(allow(), true);
  assert.equal(allow(), true);
  assert.equal(allow(), false);
});

test('rate limiter expires timestamps at the window boundary', () => {
  let now = 1000;
  const allow = closures.createRateLimiter({
    limit: 1,
    windowMs: 100,
    now: () => now
  });
  assert.equal(allow(), true);
  now = 1100;
  assert.equal(allow(), true);
});

test('memoizer caches a computed value', () => {
  let calls = 0;
  const calculate = closures.createMemoized((value) => {
    calls += 1;
    return value * 10;
  });
  assert.equal(calculate(4), 40);
  assert.equal(calculate(4), 40);
  assert.equal(calls, 1);
});

test('memoizer keeps distinct keys separate', () => {
  const calculate = closures.createMemoized((value) => ({ value }));
  assert.notEqual(calculate('alpha'), calculate('beta'));
});

test('event emitter dispatches registered listeners', () => {
  const emitter = closures.createEventEmitter();
  const received = [];
  emitter.on('created', (payload) => received.push(payload.id));
  assert.equal(emitter.emit('created', { id: 7 }), 1);
  assert.deepEqual(received, [7]);
});

test('event emitter unsubscribe removes listener', () => {
  const emitter = closures.createEventEmitter();
  let calls = 0;
  const unsubscribe = emitter.on('tick', () => { calls += 1; });
  unsubscribe();
  emitter.emit('tick');
  assert.equal(calls, 0);
});

test('event emitter handles absent event names', () => {
  const emitter = closures.createEventEmitter();
  assert.equal(emitter.emit('missing'), 0);
  assert.equal(emitter.listenerCount('missing'), 0);
});

test('event emitter dispatches from a listener snapshot', () => {
  const emitter = closures.createEventEmitter();
  const calls = [];
  let removeSecond;
  emitter.on('event', () => {
    calls.push('first');
    removeSecond();
  });
  removeSecond = emitter.on('event', () => calls.push('second'));
  emitter.emit('event');
  assert.deepEqual(calls, ['first', 'second']);
  assert.equal(emitter.listenerCount('event'), 1);
});
