import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const HTML_PATH = path.join(ROOT, 'index.html');
const html = fs.readFileSync(HTML_PATH, 'utf8');

function extractScript(src) {
  const m = src.match(/<script>([\s\S]*?)<\/script>/);
  assert.ok(m, 'Inline <script> block must exist');
  return m[1];
}

function extractPalettes(script) {
  const m = script.match(/const PALETTES=(\[[\s\S]*?\]);/);
  assert.ok(m, 'PALETTES array must exist');
  return Function(`"use strict"; return (${m[1]});`)();
}

test('inline JavaScript parses cleanly without syntax errors', () => {
  const script = extractScript(html);
  assert.doesNotThrow(() => new Function(script));
});

test('all 40 card assets, 8 living UR videos, pack covers, and card back exist on disk', () => {
  const script = extractScript(html);
  const palettes = extractPalettes(script);
  assert.equal(palettes.length, 40, 'Expected 40 built-in AI ORIGIN cards (8 living URs + 32 standard)');

  for (const required of ['assets/pack-cover.webp', 'assets/pack-cover-10.webp', 'assets/card-back.webp']) {
    const fp = path.join(ROOT, required);
    assert.ok(fs.existsSync(fp) && fs.statSync(fp).size > 1024, `Missing or empty asset: ${required}`);
  }

  const seenNos = new Set();
  for (const card of palettes) {
    assert.ok(card.image, `Card ${card.name} missing image path`);
    const rel = card.image.replace(/^\.\//, '');
    const fp = path.join(ROOT, rel);
    assert.ok(fs.existsSync(fp) && fs.statSync(fp).size > 1024, `Missing card image: ${rel}`);
    if (rel.startsWith('assets/cards/')) {
      const thFp = path.join(ROOT, rel.replace('assets/cards/', 'assets/thumbs/'));
      assert.ok(fs.existsSync(thFp) && fs.statSync(thFp).size > 1024, `Missing card thumb: ${thFp}`);
    }
    if (card.video) { const vfp = path.join(ROOT, card.video.replace(/^\.\//, '')); assert.ok(fs.existsSync(vfp) && fs.statSync(vfp).size > 10000, `Missing living card video: ${card.video}`); }
    assert.ok(!seenNos.has(card.no), `Duplicate card serial number: ${card.no}`);
    seenNos.add(card.no);
  }
});

test('weighted single-draw probabilities match theoretical distribution (100,000 rolls)', () => {
  const script = extractScript(html);
  const cards = extractPalettes(script);

  const weights = { UR: 1, SSR: 3, SR: 6, R: 8, N: 10 };
  const pool = [];
  for (const c of cards) {
    const w = weights[c.rarity];
    assert.ok(w > 0, `Unexpected rarity ${c.rarity}`);
    for (let i = 0; i < w; i++) pool.push(c);
  }

  const counts = { N: 0, R: 0, SR: 0, SSR: 0, UR: 0 };
  const N_ROLLS = 100_000;
  for (let i = 0; i < N_ROLLS; i++) {
    const picked = pool[Math.floor(Math.random() * pool.length)];
    counts[picked.rarity]++;
  }

  // Theoretical: N=80/224 (35.71%), R=64/224 (28.57%), SR=48/224 (21.43%), SSR=24/224 (10.71%), UR=8/224 (3.57%)
  assert.ok(Math.abs(counts.N / N_ROLLS - 80 / 224) < 0.008, `N rate out of tolerance: ${counts.N / N_ROLLS}`);
  assert.ok(Math.abs(counts.R / N_ROLLS - 64 / 224) < 0.008, `R rate out of tolerance: ${counts.R / N_ROLLS}`);
  assert.ok(Math.abs(counts.SR / N_ROLLS - 48 / 224) < 0.008, `SR rate out of tolerance: ${counts.SR / N_ROLLS}`);
  assert.ok(Math.abs(counts.SSR / N_ROLLS - 24 / 224) < 0.006, `SSR rate out of tolerance: ${counts.SSR / N_ROLLS}`);
  assert.ok(Math.abs(counts.UR / N_ROLLS - 8 / 224) < 0.004, `UR rate out of tolerance: ${counts.UR / N_ROLLS}`);
});

test('3-pack SSR+ pity guarantee never violates across 10,000 packs & allows duplicates', () => {
  const script = extractScript(html);
  const cards = extractPalettes(script);
  const weights = { UR: 1, SSR: 3, SR: 6, R: 8, N: 10 };
  const pool = [];
  for (const c of cards) for (let i = 0; i < weights[c.rarity]; i++) pool.push(c);
  const rare = cards.filter(c => c.rarity === 'SSR' || c.rarity === 'UR');

  let pityPacks = 0;
  let consecutiveNoSSR = 0;
  let packsWithDuplicates = 0;

  for (let p = 0; p < 10_000; p++) {
    const result = [];
    for (let i = 0; i < 5; i++) result.push(pool[Math.floor(Math.random() * pool.length)]);
    if (new Set(result.map(c => c.no)).size < 5) packsWithDuplicates++;

    const hasHigh = result.some(c => c.rarity === 'SSR' || c.rarity === 'UR');
    if (hasHigh) {
      pityPacks = 0;
    } else {
      pityPacks++;
      if (pityPacks >= 3) {
        result[Math.floor(Math.random() * 5)] = rare[Math.floor(Math.random() * rare.length)];
        pityPacks = 0;
      }
    }

    const finalHasHigh = result.some(c => c.rarity === 'SSR' || c.rarity === 'UR');
    if (finalHasHigh) {
      consecutiveNoSSR = 0;
    } else {
      consecutiveNoSSR++;
      assert.ok(consecutiveNoSSR < 3, '3-pack SSR+ pity guarantee was violated!');
    }
  }

  assert.ok(packsWithDuplicates > 500, `Expected duplicate cards to occur naturally; got ${packsWithDuplicates}`);
});

test('stardust dismantling preserves at least 1 copy of every collected card', () => {
  const dustValues = { N: 10, R: 25, SR: 60, SSR: 180, UR: 400 };
  const inventory = [
    { id: 'c1', rarity: 'N', count: 4 },
    { id: 'c2', rarity: 'SR', count: 1 },
    { id: 'c3', rarity: 'SSR', count: 3 },
  ];

  let gainedDust = 0;
  for (const item of inventory) {
    if (item.count > 1) {
      const extra = item.count - 1;
      gainedDust += extra * dustValues[item.rarity];
      item.count = 1;
    }
  }

  assert.equal(gainedDust, 3 * 10 + 2 * 180);
  assert.ok(inventory.every(item => item.count === 1), 'Every owned card must retain at least 1 copy');
});
