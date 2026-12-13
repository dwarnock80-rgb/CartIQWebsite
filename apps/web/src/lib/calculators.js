export const PERIODS_PER_YEAR = {
  weekly: 52,
  monthly: 12,
};

export const calculateSavings = (weeklySpend, reductionPercent) => {
  const weeklyReduction = weeklySpend * (reductionPercent / 100);
  const annualSpend = weeklySpend * 52;
  const annualReduction = weeklyReduction * 52;

  return {
    current: {
      weekly: weeklySpend,
      monthly: annualSpend / 12,
      annual: annualSpend,
    },
    reduction: {
      weekly: weeklyReduction,
      monthly: annualReduction / 12,
      annual: annualReduction,
    },
    after: {
      weekly: weeklySpend - weeklyReduction,
      monthly: (annualSpend - annualReduction) / 12,
      annual: annualSpend - annualReduction,
    },
  };
};

const UNIT_DEFINITIONS = {
  g: { dimension: 'weight', factor: 1, label: '100g', divisor: 100 },
  kg: { dimension: 'weight', factor: 1000, label: '100g', divisor: 100 },
  ml: { dimension: 'volume', factor: 1, label: '100ml', divisor: 100 },
  l: { dimension: 'volume', factor: 1000, label: '100ml', divisor: 100 },
  item: { dimension: 'count', factor: 1, label: 'item', divisor: 1 },
};

export const calculateUnitPrice = (price, quantity, unit) => {
  const definition = UNIT_DEFINITIONS[unit];
  if (!definition) throw new Error('Choose a supported unit.');
  if (price < 0) throw new Error('Price cannot be negative.');
  if (quantity <= 0) throw new Error('Quantity must be greater than zero.');

  const baseQuantity = quantity * definition.factor;
  return {
    dimension: definition.dimension,
    label: definition.label,
    value: (price / baseQuantity) * definition.divisor,
  };
};

export const compareUnitPrices = (productA, productB) => {
  const a = calculateUnitPrice(productA.price, productA.quantity, productA.unit);
  const b = calculateUnitPrice(productB.price, productB.quantity, productB.unit);

  if (a.dimension !== b.dimension) {
    throw new Error('Choose compatible units. Weight, volume and item counts cannot be compared with each other.');
  }

  const epsilon = 1e-10;
  if (Math.abs(a.value - b.value) < epsilon) {
    return { a, b, winner: 'tie', cheaperPercent: 0 };
  }

  const winner = a.value < b.value ? 'a' : 'b';
  const lower = Math.min(a.value, b.value);
  const higher = Math.max(a.value, b.value);
  const cheaperPercent = higher === 0 ? 0 : ((higher - lower) / higher) * 100;

  return { a, b, winner, cheaperPercent };
};

export const convertPeriodAmount = (value, period) => {
  const periods = PERIODS_PER_YEAR[period];
  if (!periods) throw new Error('Choose weekly or monthly.');
  const annual = value * periods;

  return {
    weekly: annual / 52,
    monthly: annual / 12,
    annual,
  };
};

export const calculateBudget = (budget, spend, period) => {
  const budgetConverted = convertPeriodAmount(budget, period);
  const spendConverted = convertPeriodAmount(spend, period);
  const difference = budget - spend;
  const differenceConverted = convertPeriodAmount(Math.abs(difference), period);

  return {
    budget: budgetConverted,
    spend: spendConverted,
    difference: differenceConverted,
    status: difference >= 0 ? 'remaining' : 'overspend',
  };
};

export const calculateFoodInflation = (earlier, later) => {
  if (!Number.isFinite(earlier) || earlier <= 0 || !Number.isFinite(later) || later < 0) {
    throw new Error('Enter an earlier cost greater than zero and a non-negative later cost.');
  }
  const difference = later - earlier;
  const percent = (difference / earlier) * 100;
  if (!Number.isFinite(percent)) throw new Error('The amounts are too large or too small to compare.');
  return { difference, percent };
};
