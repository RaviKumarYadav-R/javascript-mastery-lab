'use strict';

function readVarBeforeAssignment() {
  const before = value;
  var value = 'initialized later';
  return { before, after: value };
}

function callFunctionDeclarationBeforeTextualPosition() {
  return buildLabel('checkout');

  function buildLabel(name) {
    return 'order:' + name;
  }
}

function lexicalBindingAfterInitialization() {
  const result = [];
  {
    let status = 'created';
    result.push(status);
    status = 'validated';
    result.push(status);
  }
  return result;
}

function readLexicalBindingInTemporalDeadZone() {
  return status;
  let status = 'ready';
}

function readConstBeforeInitialization() {
  return featureEnabled;
  const featureEnabled = true;
}

function catchReferenceError(fn) {
  try {
    return { ok: true, value: fn() };
  } catch (error) {
    return {
      ok: false,
      name: error.name,
      message: error.message
    };
  }
}

function demonstrateDeclarationRules() {
  return {
    varExample: readVarBeforeAssignment(),
    functionExample: callFunctionDeclarationBeforeTextualPosition(),
    lexicalExample: lexicalBindingAfterInitialization(),
    letTemporalDeadZone: catchReferenceError(
      readLexicalBindingInTemporalDeadZone
    ),
    constTemporalDeadZone: catchReferenceError(
      readConstBeforeInitialization
    )
  };
}

module.exports = {
  readVarBeforeAssignment,
  callFunctionDeclarationBeforeTextualPosition,
  lexicalBindingAfterInitialization,
  readLexicalBindingInTemporalDeadZone,
  readConstBeforeInitialization,
  catchReferenceError,
  demonstrateDeclarationRules
};
