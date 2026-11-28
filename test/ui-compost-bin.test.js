// The Compost Bin's panel (bug 2026-11-28, questix.onfire.so/g/farm): the bin is a collector AND a workshop (Fertilizer
// from L10, Compost from L25), but its panel ended the slot row at the compost meter, so it never showed its queue or
// the card that buys its 2nd and 3rd slots. Farms are built by the real rules; the panel mounts in the ui tests' tiny DOM.
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { installDom, textOf } from './ui-qa2-dom.js';
import { ACTIONS } from '../shared/rules/index.js';
import { farmAt, put, actOk, act, MONDAY, HOUR } from './helpers/rules-goals.js';

installDom();
globalThis.requestAnimationFrame ??= (fn) => setTimeout(fn, 0);

let B;
before(async () => { B = await import('../public/js/ui/panels/building.js'); });

const JUNK = /undefined|NaN|\[object|null\b/;
const objOf = (s, def) => Object.keys(s.farm.objects).sort().find((k) => s.farm.objects[k].def === def);

function mount(state, id, now = MONDAY + HOUR) {
  const acts = [];
  const body = document.createElement('div');
  document.body.append(body);
  const store = { state, pid: 'p1', now: () => now, on: () => () => {}, act: (t, a) => { acts.push([t, a]); return { ok: true }; } };
  const ctx = {
    name: 'building', args: { id }, store, body, el: body, now: () => now, tab: null,
    ui: { panels: { open: () => true, has: () => true }, toast: () => {} },
    every: () => () => {}, on: () => () => {}, subscribe: () => () => {},
    act: (t, a) => { acts.push([t, a]); return { ok: true }; },
    open() {}, close() {}, setTitle() {}, refreshTabs() {},
    controller: { input: 'mouse', do: (t, a) => { acts.push([t, a]); return { ok: true }; } },
  };
  B.buildingPanel.mount(body, ctx);
  return { body, acts };
}

function binFarm(level) {
  const s = farmAt(level);
  const bin = objOf(s, 'compost_bin') ?? put(s, 'compost_bin');
  s.farm.wallet.coins = 100_000;
  return { s, bin };
}

test('compost bin before its first recipe (L9): the meter only, no queue and no slot for sale (the rules refuse one)', () => {
  const { s, bin } = binFarm(9);
  const { body } = mount(s, bin);
  const meter = body.querySelector('.pn-meter');
  assert.ok(meter && !meter.hidden && meter.querySelector('.pn-collector'), 'the compost meter shows');
  assert.equal(body.querySelector('.pn-slots[aria-label]').hidden, true, 'no empty queue strip');
  assert.equal(body.querySelector('[data-addslot]'), null, 'no Buy-a-slot card');
  assert.equal(act(s, 'upgradeSlot', { id: bin }).ok, false, 'the rules refuse a slot here too');
});

test('compost bin once Fertilizer opens (L12): the meter, the queue and the Buy-a-slot card the rules accept', () => {
  const { s, bin } = binFarm(12);
  const { body } = mount(s, bin);
  const meter = body.querySelector('.pn-meter');
  assert.ok(meter && !meter.hidden && meter.querySelector('.pn-collector'), 'the compost meter still shows');
  const buy = body.querySelector('[data-addslot]');
  assert.ok(buy, 'the bin sells its 2nd slot');
  assert.ok(!JUNK.test(textOf(body)), textOf(body).slice(0, 200));
  actOk(s, 'upgradeSlot', { id: bin });
  assert.equal(s.farm.objects[bin].slots, 2);
  const again = mount(s, bin);
  assert.ok(again.body.querySelector('[data-addslot]'), 'and then its 3rd');
  actOk(s, 'upgradeSlot', { id: bin });
  const full = mount(s, bin);
  assert.equal(full.body.querySelector('[data-addslot]'), null, 'no card past the maximum (3)');
});

test('compost bin with Fertilizer cooking: its slot card shows under the meter', (t) => {
  if (!ACTIONS.craft) { t.skip('no craft'); return; }
  const { s, bin } = binFarm(12);
  s.farm.inventory.compost = 10;
  s.farm.inventory.egg = 10;
  const now = MONDAY + HOUR;
  actOk(s, 'craft', { id: bin, recipe: 'fertilizer' }, { now });
  const { body } = mount(s, bin, now + 1000);
  assert.ok(body.querySelector('.pn-slot.running, .pn-slot.queued, .pn-slot.done'), 'the running Fertilizer shows');
  assert.ok(body.querySelector('[data-addslot]'), 'the Buy-a-slot card shows beside it');
});
