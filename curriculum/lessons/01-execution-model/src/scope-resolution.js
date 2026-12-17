'use strict';

function demonstrateShadowing() {
  const account = 'global-account';

  function handleRequest() {
    const account = 'request-account';

    function authorize() {
      const permission = 'write';
      return { account, permission };
    }

    return authorize();
  }

  return {
    outerAccount: account,
    authorization: handleRequest()
  };
}

function createConfigurationReader(configuration) {
  if (!configuration || typeof configuration !== 'object') {
    throw new TypeError('configuration must be an object');
  }

  const environment = configuration.environment ?? 'development';
  const region = configuration.region ?? 'local';

  return function readConfiguration() {
    return {
      environment,
      region,
      featureFlags: configuration.featureFlags
    };
  };
}

function createScopedCounter(initialValue = 0) {
  if (!Number.isInteger(initialValue)) {
    throw new TypeError('initialValue must be an integer');
  }

  let value = initialValue;

  return {
    increment() {
      value += 1;
      return value;
    },
    read() {
      return value;
    },
    reset(nextValue = 0) {
      if (!Number.isInteger(nextValue)) {
        throw new TypeError('nextValue must be an integer');
      }
      value = nextValue;
      return value;
    }
  };
}

function resolveFromNestedScopes() {
  const organization = 'Northwind';

  function department() {
    const team = 'Platform';

    function employee() {
      const role = 'Engineer';
      return organization + '/' + team + '/' + role;
    }

    return employee();
  }

  return department();
}

function demonstrateBlockScope() {
  const results = [];

  for (let index = 0; index < 3; index += 1) {
    const label = 'task-' + index;
    results.push(() => label + ':' + index);
  }

  return results.map((read) => read());
}

module.exports = {
  demonstrateShadowing,
  createConfigurationReader,
  createScopedCounter,
  resolveFromNestedScopes,
  demonstrateBlockScope
};
