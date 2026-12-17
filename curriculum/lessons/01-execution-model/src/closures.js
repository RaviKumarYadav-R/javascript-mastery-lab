'use strict';

function createBankAccount({ openingBalance = 0, accountId }) {
  if (!Number.isFinite(openingBalance) || openingBalance < 0) {
    throw new RangeError('openingBalance must be non-negative');
  }
  if (typeof accountId !== 'string' || accountId.length === 0) {
    throw new TypeError('accountId is required');
  }

  let balance = openingBalance;
  const ledger = [];

  function appendEntry(type, amount, nextBalance) {
    ledger.push({
      type,
      amount,
      balanceAfter: nextBalance,
      timestamp: new Date().toISOString()
    });
  }

  return Object.freeze({
    accountId,
    deposit(amount) {
      if (!Number.isFinite(amount) || amount <= 0) {
        throw new RangeError('deposit amount must be positive');
      }
      balance += amount;
      appendEntry('deposit', amount, balance);
      return balance;
    },
    withdraw(amount) {
      if (!Number.isFinite(amount) || amount <= 0) {
        throw new RangeError('withdrawal amount must be positive');
      }
      if (amount > balance) {
        throw new RangeError('insufficient funds');
      }
      balance -= amount;
      appendEntry('withdrawal', amount, balance);
      return balance;
    },
    getBalance() {
      return balance;
    },
    getStatement() {
      return ledger.map((entry) => ({ ...entry }));
    }
  });
}

function createRateLimiter({ limit, windowMs, now = Date.now }) {
  if (!Number.isInteger(limit) || limit < 1) {
    throw new RangeError('limit must be a positive integer');
  }
  if (!Number.isFinite(windowMs) || windowMs <= 0) {
    throw new RangeError('windowMs must be positive');
  }

  const timestamps = [];

  return function allowRequest() {
    const currentTime = now();
    while (
      timestamps.length > 0 &&
      currentTime - timestamps[0] >= windowMs
    ) {
      timestamps.shift();
    }

    if (timestamps.length >= limit) return false;
    timestamps.push(currentTime);
    return true;
  };
}

function createMemoized(fn) {
  if (typeof fn !== 'function') {
    throw new TypeError('fn must be a function');
  }

  const cache = new Map();

  return function memoized(key) {
    if (cache.has(key)) return cache.get(key);
    const result = fn(key);
    cache.set(key, result);
    return result;
  };
}

function createEventEmitter() {
  const listenersByEvent = new Map();

  return {
    on(eventName, listener) {
      if (typeof listener !== 'function') {
        throw new TypeError('listener must be a function');
      }
      const listeners = listenersByEvent.get(eventName) ?? new Set();
      listeners.add(listener);
      listenersByEvent.set(eventName, listeners);

      return () => {
        listeners.delete(listener);
        if (listeners.size === 0) listenersByEvent.delete(eventName);
      };
    },
    emit(eventName, payload) {
      const listeners = listenersByEvent.get(eventName);
      if (!listeners) return 0;

      const currentListeners = [...listeners];
      for (const listener of currentListeners) listener(payload);
      return currentListeners.length;
    },
    listenerCount(eventName) {
      return listenersByEvent.get(eventName)?.size ?? 0;
    }
  };
}

module.exports = {
  createBankAccount,
  createRateLimiter,
  createMemoized,
  createEventEmitter
};
