import test from 'node:test';
import assert from 'node:assert';
import sum from './index.js';

test('mengembalikan 0 jika parameter pertama bukan number', () => {
  assert.strictEqual(sum('1', 2), 0);
});

test('mengembalikan 0 jika parameter kedua bukan number', () => {
  assert.strictEqual(sum(1, '2'), 0);
});

test('mengembalikan 0 jika kedua parameter bukan number', () => {
  assert.strictEqual(sum('1', '2'), 0);
});

test('mengembalikan 0 jika parameter pertama bernilai negatif', () => {
  assert.strictEqual(sum(-1, 5), 0);
});

test('mengembalikan 0 jika parameter kedua bernilai negatif', () => {
  assert.strictEqual(sum(5, -1), 0);
});

test('mengembalikan 0 jika kedua parameter bernilai negatif', () => {
  assert.strictEqual(sum(-5, -10), 0);
});

test('mengembalikan hasil penjumlahan jika kedua parameter valid', () => {
  assert.strictEqual(sum(3, 7), 10);
});
