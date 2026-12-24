import test from 'node:test';
import assert from 'node:assert/strict';
import { kits, getPlatforms, filterKits } from '../src/catalog.js';

test('empty query and all platforms return all 99 kits', () => {
  assert.equal(filterKits(kits, '', 'all').length, 99);
});

test('search ignores case and surrounding spaces', () => {
  const result = filterKits(kits, '  stm32  ', 'all');
  assert.equal(result.length, 1);
  assert.equal(result[0].name, 'STM32 Nucleo Motor Lab');
});

test('filter by platform returns only matching kits', () => {
  const result = filterKits(kits, '', 'ESP32');
  assert.equal(result.length, 2);
  assert.ok(result.every((item) => item.platform === 'ESP32'));
});

test('combined search and platform filter works properly', () => {
  const result = filterKits(kits, 'rover', 'ESP32');
  assert.equal(result.length, 1);
  assert.equal(result[0].name, 'ESP32-CAM Vision Rover');
});

test('unknown query returns empty array', () => {
  assert.deepEqual(filterKits(kits, 'xyz-unknown', 'all'), []);
});

test('getPlatforms returns unique platform list', () => {
  assert.deepEqual(getPlatforms(kits), ['Arduino', 'ESP32', 'STM32', 'Raspberry Pi']);
});
