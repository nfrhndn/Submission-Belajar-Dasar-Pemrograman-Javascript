import test from 'node:test';
import assert from 'node:assert';
import { sum } from './index.js';

test('fungsi sum harus mengembalikan hasil penjumlahan dua angka', () => {
  const result = sum(2, 3);
  assert.strictEqual(result, 5);
});

test('fungsi sum harus bekerja dengan angka negatif', () => {
  const result = sum(-2, -3);
  assert.strictEqual(result, -5);
});

test('fungsi sum harus bekerja dengan kombinasi angka positif dan negatif', () => {
  const result = sum(5, -3);
  assert.strictEqual(result, 2);
});
