import assert from 'node:assert/strict';
import { calculateBudget, calculateSavings, compareUnitPrices, calculateFoodInflation } from '../src/lib/calculators.js';

const closeTo = (actual, expected, tolerance = 0.005) => assert.ok(Math.abs(actual - expected) <= tolerance, `${actual} should be close to ${expected}`);

const savings = calculateSavings(100, 10);
closeTo(savings.reduction.weekly, 10);
closeTo(savings.reduction.monthly, 43.333333);
closeTo(savings.reduction.annual, 520);
closeTo(savings.after.weekly, 90);
closeTo(savings.after.monthly, 390);
closeTo(savings.after.annual, 4680);

const grams = compareUnitPrices({ price: 2, quantity: 500, unit: 'g' }, { price: 3, quantity: 1, unit: 'kg' });
closeTo(grams.a.value, 0.4);
closeTo(grams.b.value, 0.3);
assert.equal(grams.winner, 'b');
closeTo(grams.cheaperPercent, 25);

const volume = compareUnitPrices({ price: 1.2, quantity: 750, unit: 'ml' }, { price: 1.5, quantity: 1, unit: 'l' });
closeTo(volume.a.value, 0.16);
closeTo(volume.b.value, 0.15);

assert.throws(() => compareUnitPrices({ price: 1, quantity: 500, unit: 'g' }, { price: 1, quantity: 500, unit: 'ml' }), /compatible units/i);
assert.throws(() => compareUnitPrices({ price: 1, quantity: 0, unit: 'g' }, { price: 1, quantity: 500, unit: 'g' }), /greater than zero/i);

const weeklyBudget = calculateBudget(120, 100, 'weekly');
assert.equal(weeklyBudget.status, 'remaining');
closeTo(weeklyBudget.difference.weekly, 20);
closeTo(weeklyBudget.difference.monthly, 86.666667);
closeTo(weeklyBudget.difference.annual, 1040);

const monthlyBudget = calculateBudget(500, 550, 'monthly');
assert.equal(monthlyBudget.status, 'overspend');
closeTo(monthlyBudget.difference.monthly, 50);
closeTo(monthlyBudget.difference.weekly, 11.538462);
closeTo(monthlyBudget.difference.annual, 600);

console.log('Calculator formula tests passed.');

closeTo(calculateFoodInflation(80, 86.5).percent, 8.125);
closeTo(calculateFoodInflation(80, 72).percent, -10);
closeTo(calculateFoodInflation(80, 0).percent, -100);
assert.equal(calculateFoodInflation(80, 80).percent, 0);
assert.throws(() => calculateFoodInflation(0, 80), /greater than zero/);
assert.throws(() => calculateFoodInflation(80, -1), /non-negative/);
assert.throws(() => calculateFoodInflation(NaN, 80), /greater than zero/);
