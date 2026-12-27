'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const context = { HubTools: {} };
vm.runInNewContext(fs.readFileSync(require.resolve('../modules/scoresHS.js'), 'utf8'), context);
const { calculateIHS4, categorizeIHS4, sumRegionLesions } = context.HubTools.scoresHS;

for (const [nodulos, abscesos, fistulas, fistulasDrenantes, score, grade] of [
  [3, 0, 0, 0, 3, 'Leve'], [3, 0, 2, 0, 3, 'Leve'], [3, 0, 2, 1, 7, 'Moderada'],
  [0, 0, 5, 0, 0, 'Leve'], [0, 0, 0, 1, 4, 'Moderada'],
  [0, 1, 2, 2, 10, 'Moderada'], [1, 1, 2, 2, 11, 'Grave']
]) {
  const actual = calculateIHS4({ nodulos, abscesos, fistulas, fistulasDrenantes });
  assert.equal(actual, score);
  assert.equal(categorizeIHS4(actual), grade);
}
assert.equal(categorizeIHS4(''), 'ND');
const totals = sumRegionLesions({ Axila_Der_Fistulas: 2, Axila_Izq_Fistulas_Drenantes: 1 });
assert.equal(totals.Fistulas, 2);
assert.equal(totals.Fistulas_Drenantes, 1);
console.log('OK IHS4 clínico y separación de recuentos');
