import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ackTileModal,
  buildPersonalizedReflection,
  chooseActionOption,
  chooseCrossroadsPath,
  createInitialGameState,
  formatCurrency,
  getActivePathIds,
  getNextTileStepIds,
  resolveSkipTurn,
  resolveTileLanding,
  selectCareerCard,
  selectDreamCard,
} from './engine';

test('initial stats match specification ($1,000, 50 resilience, 50 fulfillment)', () => {
  const state = createInitialGameState(true);
  assert.equal(state.screen, 'playing');
  assert.equal(state.stats.netWorth, 1000);
  assert.equal(state.stats.resilience, 50);
  assert.equal(state.stats.fulfillment, 50);
  assert.equal(state.currentTileId, 't0');
  assert.equal(state.passengers.alphaPhi, false);
  assert.equal(state.passengers.beau, false);
  assert.equal(state.passengers.dad, false);
});

test('Blue STOP spaces halt movement regardless of spin value', () => {
  const stepInfo = getNextTileStepIds('t0', 6, 'undecided');
  assert.equal(stepInfo.stoppedAtBlueStop, true);
  assert.equal(stepInfo.landedTileId, 't4'); // Spring 2023 HS Graduation STOP
  assert.deepEqual(stepInfo.pathIds, ['t1', 't2', 't3', 't4']);
});

test('Major Crossroads fork changes active path between Physiology and BME', () => {
  const physPath = getActivePathIds('physiology');
  const bmePath = getActivePathIds('bme');
  assert.equal(physPath.length, 35);
  assert.equal(bmePath.length, 35);
  assert.ok(physPath.includes('t15a'));
  assert.ok(!physPath.includes('t15b'));
  assert.ok(bmePath.includes('t15b'));
  assert.ok(!bmePath.includes('t15a'));

  let state = createInitialGameState(true);
  state = resolveTileLanding(state, 't14', [], 3);
  assert.equal(state.pendingModal?.type, 'crossroads');

  const afterPhys = chooseCrossroadsPath(state, 'physiology');
  assert.equal(afterPhys.majorPath, 'physiology');
  assert.equal(afterPhys.stats.fulfillment, 70);

  const afterBme = chooseCrossroadsPath(state, 'bme');
  assert.equal(afterBme.majorPath, 'bme');
  assert.equal(afterBme.stats.fulfillment, 35);
  assert.equal(afterBme.stats.resilience, 65);
});

test('Core memories unlock Mini Cooper passengers and Take Initiative advances 1 space', () => {
  let state = createInitialGameState(true);
  // Land on Alpha Phi (t7)
  state = resolveTileLanding(state, 't7', [], 1);
  assert.equal(state.passengers.alphaPhi, true);
  assert.equal(state.stats.fulfillment, 65);
  state = ackTileModal(state);

  // Pass over Beau (t10) and Mini Cooper (t11) while landing on t12
  state = resolveTileLanding(state, 't12', ['t8', 't9', 't10', 't11'], 5);
  assert.equal(state.passengers.beau, true);
  assert.equal(state.miniCooperBought, true);
  assert.equal(state.skipNextTurn, true);
  state = ackTileModal(state);
  state = resolveSkipTurn(state);
  assert.equal(state.skipNextTurn, false);

  // Land on Take Initiative (t5) -> advances 1 space to t6 (Moved to Tucson STOP)
  let initTest = createInitialGameState(true);
  initTest = resolveTileLanding(initTest, 't5', [], 1);
  assert.equal(initTest.stats.netWorth, 2000);
  initTest = ackTileModal(initTest);
  assert.equal(initTest.currentTileId, 't6');
  assert.equal(initTest.stats.fulfillment, 60);
});

test('Career Realization, Action Choice, Dream Card, and Finish Summary work end-to-end', () => {
  let state = createInitialGameState(true);
  state = chooseCrossroadsPath(resolveTileLanding(state, 't14', [], 2), 'physiology');

  // Career Realization (t25)
  state = resolveTileLanding(state, 't25', [], 3);
  assert.equal(state.pendingModal?.type, 'career');
  state = selectCareerCard(state, 'med-device-sales');
  assert.equal(state.career?.id, 'med-device-sales');
  assert.equal(state.stats.fulfillment, 95); // 50 + 20 (phys) + 25 (sales)

  // Action Card (t23 Persuasiveness)
  state = resolveTileLanding(state, 't23', [], 2);
  assert.equal(state.pendingModal?.type, 'action');
  state = chooseActionOption(state, 'A');
  assert.equal(state.stats.netWorth, 2000);

  // Dream Card (t29)
  state = resolveTileLanding(state, 't29', [], 1);
  assert.equal(state.pendingModal?.type, 'dream');
  state = selectDreamCard(state, 'real-estate');
  assert.equal(state.dreamsAchieved.length, 1);
  assert.equal(state.stats.netWorth, 12000);

  // Finish Line (t34)
  state = resolveTileLanding(state, 't34', [], 5);
  assert.equal(state.screen, 'gameover');
  const reflection = buildPersonalizedReflection(state);
  assert.match(reflection, /Seattle/);
  assert.match(reflection, /University of Arizona/);
  assert.match(reflection, /Medical Device Sales Rep/);
  assert.equal(formatCurrency(-40000), '-$40,000');
});
