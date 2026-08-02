const assert = require('node:assert/strict');
const test = require('node:test');

const { randomCardIndex } = require('./script');

test('randomCardIndex includes the first card', () => {
  assert.equal(randomCardIndex(24, () => 0), 0);
});

test('randomCardIndex never reaches cardCount', () => {
  assert.equal(randomCardIndex(24, () => 0.999999), 23);
});

test('randomCardIndex rejects invalid card counts', () => {
  assert.throws(() => randomCardIndex(0), RangeError);
  assert.throws(() => randomCardIndex(1.5), RangeError);
});
