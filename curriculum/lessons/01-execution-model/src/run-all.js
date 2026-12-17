'use strict';

const { calculateInvoice } = require('./execution-context');
const {
  demonstrateShadowing,
  resolveFromNestedScopes,
  demonstrateBlockScope
} = require('./scope-resolution');
const { demonstrateDeclarationRules } = require('./declaration-instantiation');
const { factorialIterative, runNestedCalls } = require('./call-stack');
const { createBankAccount } = require('./closures');

async function main() {
  console.log('\n[execution context]');
  console.dir(calculateInvoice(2, 100), { depth: null });

  console.log('\n[lexical resolution]');
  console.log(demonstrateShadowing());
  console.log(resolveFromNestedScopes());
  console.log(demonstrateBlockScope());

  console.log('\n[declaration rules]');
  console.dir(demonstrateDeclarationRules(), { depth: null });

  console.log('\n[call stack]');
  const trace = [];
  console.log({ result: runNestedCalls(trace), trace });
  console.log({ factorial: factorialIterative(6) });

  console.log('\n[closure-backed account]');
  const account = createBankAccount({
    openingBalance: 500,
    accountId: 'acct-demo'
  });
  account.deposit(125);
  account.withdraw(50);
  console.log({
    balance: account.getBalance(),
    statement: account.getStatement()
  });
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
