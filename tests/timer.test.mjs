// Kør: node --test tests/timer.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  parseTal, minutterTilHundrededele, hundrededeleTilMinutter,
  tilDecimaltimer, fraDecimaltimer, formatDecimal, opslagstabel,
} from '../Timer/omregning.js';

// Afskrevet fra "Omregningstabel-minutter-til-100-dele.pdf" (DineData), minut 1-60.
const PDF = [
  '0,02', '0,03', '0,05', '0,07', '0,08', '0,10', '0,12', '0,13', '0,15', '0,17',
  '0,18', '0,20', '0,22', '0,23', '0,25', '0,27', '0,28', '0,30', '0,32', '0,33',
  '0,35', '0,37', '0,38', '0,40', '0,42', '0,43', '0,45', '0,47', '0,48', '0,50',
  '0,52', '0,53', '0,55', '0,57', '0,58', '0,60', '0,62', '0,63', '0,65', '0,67',
  '0,68', '0,70', '0,72', '0,73', '0,75', '0,77', '0,78', '0,80', '0,82', '0,83',
  '0,85', '0,87', '0,88', '0,90', '0,92', '0,93', '0,95', '0,97', '0,98', '1,00',
];

test('opslagstabellen matcher PDF-tabellen for alle 60 minutter', () => {
  const tabel = opslagstabel();
  assert.equal(tabel.length, 60);
  tabel.forEach((r, i) => {
    assert.equal(r.minutter, i + 1);
    assert.equal(formatDecimal(r.hundrededele), PDF[i], `minut ${i + 1}`);
  });
});

test('timer og minutter til 100-dele', () => {
  assert.equal(tilDecimaltimer(7, 45), 7.75);
  assert.equal(tilDecimaltimer(7, 24), 7.4);
  assert.equal(tilDecimaltimer(0, 1), 0.02);
  assert.equal(tilDecimaltimer(37, 0), 37);
  assert.equal(tilDecimaltimer(0, 90), 1.5); // minutter over 60 er tilladt
  assert.equal(tilDecimaltimer(0, 0), 0);
});

test('100-dele til timer og minutter', () => {
  assert.deepEqual(fraDecimaltimer(7.75), { timer: 7, minutter: 45 });
  assert.deepEqual(fraDecimaltimer(7.4), { timer: 7, minutter: 24 });
  assert.deepEqual(fraDecimaltimer(1.5), { timer: 1, minutter: 30 });
  assert.deepEqual(fraDecimaltimer(0.99), { timer: 0, minutter: 59 });
  assert.deepEqual(fraDecimaltimer(0.999), { timer: 1, minutter: 0 });
});

test('frem og tilbage giver samme antal minutter for 0-48 timer', () => {
  for (let m = 0; m <= 48 * 60; m++) {
    assert.equal(hundrededeleTilMinutter(minutterTilHundrededele(m)), m, `minut ${m}`);
  }
});

test('hver 100-del i tabellen svarer til den nærmeste minutværdi', () => {
  for (let h = 0; h <= 100; h++) {
    const m = hundrededeleTilMinutter(h);
    assert.ok(Math.abs(m - (h * 60) / 100) <= 0.5, `${h} hundrededele`);
  }
});

test('parseTal læser komma, punktum og tom tekst', () => {
  assert.equal(parseTal('7,75'), 7.75);
  assert.equal(parseTal('7.75'), 7.75);
  assert.equal(parseTal(' 45 '), 45);
  assert.equal(parseTal(''), 0);
  assert.equal(parseTal(',5'), 0.5);
  assert.ok(Number.isNaN(parseTal('abc')));
  assert.ok(Number.isNaN(parseTal('-3')));
  assert.ok(Number.isNaN(parseTal('1,2,3')));
  assert.ok(Number.isNaN(parseTal(',')));
});

test('dansk talformat', () => {
  assert.equal(formatDecimal(7.75), '7,75');
  assert.equal(formatDecimal(37), '37,00');
});
