const test = require('node:test');
const assert = require('node:assert/strict');
const pace = require('../src/core/pace.js');

test('pace is disabled by default so requests and navigation run immediately', async () => {
  assert.equal(pace.isEnabled(), false);
  assert.equal(pace.claimNavigation('menu'), 0);
  assert.equal(await pace.waitNavigation('menu'), true);
  assert.equal(pace.stepDelay(10, 20, 3000, 7000), 0);
  const val = await pace.request(async () => 42);
  assert.equal(val, 42);
});

test('interval calculates per-step spacing with 1s floor', () => {
  assert.equal(pace.interval(5, 1), 0);
  assert.equal(pace.interval(5, 11), 30000);
  assert.throws(() => pace.interval(99, 5));
});

test('optional UX helpers are no-ops when disabled and detect session stops safely', async () => {
  assert.equal(await pace.fieldPause(), true);
  assert.equal(await pace.maybeRestPause(10), true);
  assert.equal(pace.isSessionBlocked({body: {innerText: 'Öğrenci Listesi'}}), false);
  assert.equal(pace.isSessionBlocked({body: {innerText: 'Lütfen güvenlik kodunu giriniz.'}}), true);
  assert.equal(pace.isSessionBlocked({body: {innerText: 'Oturumunuz sonlandırılmıştır.'}}), true);
});
