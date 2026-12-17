'use strict';

function factorialRecursive(number) {
  if (!Number.isInteger(number) || number < 0) {
    throw new RangeError('number must be a non-negative integer');
  }
  if (number <= 1) return 1;
  return number * factorialRecursive(number - 1);
}

function factorialIterative(number) {
  if (!Number.isInteger(number) || number < 0) {
    throw new RangeError('number must be a non-negative integer');
  }

  let result = 1;
  for (let current = 2; current <= number; current += 1) {
    result *= current;
  }
  return result;
}

function sumWithExplicitStack(values) {
  if (!Array.isArray(values)) {
    throw new TypeError('values must be an array');
  }

  const work = [...values];
  let total = 0;

  while (work.length > 0) {
    const current = work.pop();
    if (typeof current !== 'number' || !Number.isFinite(current)) {
      throw new TypeError('all values must be finite numbers');
    }
    total += current;
  }

  return total;
}

function walkTreeIteratively(root) {
  if (!root || typeof root !== 'object') {
    throw new TypeError('root must be an object');
  }

  const stack = [root];
  const visited = [];

  while (stack.length > 0) {
    const node = stack.pop();
    visited.push(node.value);

    const children = Array.isArray(node.children) ? node.children : [];
    for (let index = children.length - 1; index >= 0; index -= 1) {
      stack.push(children[index]);
    }
  }

  return visited;
}

function runNestedCalls(trace) {
  function third(value) {
    trace.push('third:' + value);
    return value + 3;
  }

  function second(value) {
    trace.push('second:' + value);
    return third(value * 2);
  }

  function first(value) {
    trace.push('first:' + value);
    return second(value + 1);
  }

  return first(4);
}

module.exports = {
  factorialRecursive,
  factorialIterative,
  sumWithExplicitStack,
  walkTreeIteratively,
  runNestedCalls
};
