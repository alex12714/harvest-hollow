// i18n, Russian: every English key has a Russian one with the same {params}, Russian plural objects carry the four
// forms Intl.PluralRules('ru') picks (one / few / many / other), the formatters and the content names count in Russian,
// and the Russian names and texts tables mirror the Bulgarian ones (same ids).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { allAreas } from '../public/js/i18n/catalogs.js';
import * as I from '../public/js/i18n/index.js';
import BG_NAMES from '../public/js/i18n/bg/names.js';
import RU_NAMES from '../public/js/i18n/ru/names.js';
import BG_TEXT from '../public/js/i18n/bg/text.js';
import RU_TEXT from '../public/js/i18n/ru/text.js';

const PARAM = /\{([A-Za-z_$][\w$]*)(?::([\w-]+))?\}/g;
function paramsOf(v, { omit = false } = {}) {
  const out = new Set();
  const walk = (x) => {
    if (typeof x === 'string') { for (const m of x.matchAll(PARAM)) if ((m[2] === 'omit') === omit) out.add(m[1]); }
    else if (x && typeof x === 'object') Object.values(x).forEach(walk);
  };
  walk(v);
  return out;
}
const AREAS = await allAreas();
const ruAreas = await Promise.all(AREAS.map(async ([area, en, , ru]) => [area, en, (await ru()).default]));

test('every English key has a Russian one and the other way round, with the same {params}', () => {
  const problems = [];
  for (const [area, en, ru] of ruAreas) {
    for (const k of Object.keys(en)) {
      if (!Object.hasOwn(ru, k)) { problems.push(`${area}: '${k}' has no Russian`); continue; }
      const used = paramsOf(ru[k]);
      const omitted = paramsOf(ru[k], { omit: true });
      for (const p of paramsOf(en[k])) {
        if (!used.has(p) && !omitted.has(p) && p !== 'n' && !p.startsWith('_')) problems.push(`${area}: '${k}' drops {${p}}`);
      }
      for (const p of used) if (!paramsOf(en[k]).has(p) && p !== 'n' && p !== 'count') problems.push(`${area}: '${k}' uses {${p}}`);
    }
    for (const k of Object.keys(ru)) if (!Object.hasOwn(en, k)) problems.push(`${area}: '${k}' is only in Russian (stale?)`);
  }
  assert.deepEqual(problems, []);
});

test('Russian plural objects carry one, few and many; no XP / Lv; «» quotes', () => {
  const problems = [];
  const walk = (area, k, v) => {
    if (typeof v === 'string') {
      if (/\bXP\b|\bLv\b/.test(v)) problems.push(`${area} ${k}: XP/Lv`);
      if (/"[^"]+"/.test(v)) problems.push(`${area} ${k}: quotes`);
      return;
    }
    if (!v || typeof v !== 'object') return;
    if (['one', 'few', 'many'].some((p) => Object.hasOwn(v, p)) && !['one', 'few', 'many'].every((p) => Object.hasOwn(v, p))) {
      problems.push(`${area} ${k}: a Russian plural needs one, few and many`);
    }
    for (const x of Object.values(v)) walk(area, k, x);
  };
  for (const [area, , ru] of ruAreas) for (const [k, v] of Object.entries(ru)) walk(area, k, v);
  assert.deepEqual(problems, []);
});

test('formatters and counts in Russian', async () => {
  await I.__loadForTest('ru');
  try {
    assert.equal(I.lang(), 'ru');
    assert.equal(I.fmtNum(47219), '47\u00a0219');
    assert.equal(I.fmtDec(1.5), '1,5');
    assert.equal(I.fmtPct(10), '10\u00a0%');
    assert.equal(I.fmtDuration(250_000), '4\u00a0мин 10\u00a0сек');
    assert.equal(I.ordinal(3, 'f'), '3-я');
    assert.equal(I.ordinal(1, 'n'), '1-е');
    assert.equal(I.fmtSigned(-10), '−10');
    assert.equal(I.list(['a', 'b', 'c']), 'a, b и c');
    assert.equal(I.tn('common.coins', 1), I.t('common.coins', { n: 1 }));
    assert.notEqual(I.tn('common.coins', 2), I.tn('common.coins', 5), 'few and many differ');
    assert.equal(I.name('carrot'), RU_NAMES.names.carrot.name);
    const carrot = RU_NAMES.names.carrot;
    assert.equal(I.qty('carrot', 3), `3 ${carrot.few}`);
    assert.equal(I.qty('carrot', 7), `7 ${carrot.count}`);
    const wheat = RU_NAMES.names.wheat;
    assert.ok(Array.isArray(wheat.unit) && wheat.unit.length === 3 && wheat.gen, 'wheat: [1, 2-4, 5+] unit words and gen');
    assert.equal(I.qty('wheat', 5), `5 ${wheat.unit[2]} ${wheat.gen}`);
    assert.equal(I.qty('wheat', 21), `21 ${wheat.unit[0]} ${wheat.gen}`);
    assert.equal(I.qty('no_such_thing', 2), 'no such thing ×2', 'no entry: never English grammar inside Russian');
  } finally {
    I.__setForTest('en');
  }
});

test('the Russian names and texts tables mirror the Bulgarian ones', () => {
  const bg = BG_NAMES.names;
  const ru = RU_NAMES.names;
  assert.deepEqual(Object.keys(ru).filter((k) => !Object.hasOwn(bg, k)), [], 'ids only in Russian');
  assert.deepEqual(Object.keys(bg).filter((k) => !Object.hasOwn(ru, k)), [], 'ids with no Russian');
  for (const [key, e] of Object.entries(ru)) {
    assert.ok(typeof e.name === 'string' && e.name, `${key}: name`);
    assert.ok(['m', 'f', 'n', 'pl'].includes(e.g), `${key}: gender`);
    if (e.unit) assert.ok(Array.isArray(e.unit) && e.unit.length === 3 && e.unit.every((u) => typeof u === 'string' && u), `${key}: unit [1, 2-4, 5+]`);
    if (e.short) assert.ok(e.short.length <= 14, `${key}: short form '${e.short}' is too long`);
  }
  const paths = (o, p = '') => Object.entries(o).flatMap(([k, v]) => (v && typeof v === 'object' && !Array.isArray(v) ? paths(v, `${p}${k}.`) : [`${p}${k}`]));
  const b = new Set(paths(BG_TEXT));
  assert.deepEqual(paths(RU_TEXT).filter((x) => !b.has(x)), [], 'text paths only in Russian');
});

test('the first language: ru* browsers start in Russian', () => {
  assert.equal(I.detectLang(null, ['ru-RU', 'en']), 'ru');
  assert.equal(I.detectLang('ru', ['bg-BG']), 'ru');
  assert.equal(I.detectLang(null, ['en-GB', 'ru']), 'en');
});
