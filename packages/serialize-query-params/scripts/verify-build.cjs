const assert = require('assert').strict;
const { decodeQueryParams } = require('../dist/index.cjs.js');

const warnings = [];
const env = process.env.NODE_ENV;
const warn = console.warn;
console.warn = (message) => warnings.push(message);

try {
  process.env.NODE_ENV = 'production';
  assert.deepEqual(decodeQueryParams({}, { extra: 'value' }), { extra: 'value' });
  assert.deepEqual(warnings, []);

  process.env.NODE_ENV = 'development';
  assert.deepEqual(decodeQueryParams({}, { extra: 'value' }), { extra: 'value' });
  assert.deepEqual(warnings, [
    'Passing through parameter extra during decoding since it was not configured.',
  ]);
} finally {
  console.warn = warn;
  if (env === undefined) delete process.env.NODE_ENV;
  else process.env.NODE_ENV = env;
}
