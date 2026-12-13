import React, { useState } from 'react';
import ToolPageLayout from '@/components/ToolPageLayout';
import { calculateSavings } from '@/lib/calculators';

const money = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' });
const related = [
  { name: 'Unit price calculator', path: '/unit-price-calculator', description: 'Compare compatible packs on an equal basis.' },
  { name: 'Grocery budget calculator', path: '/grocery-budget-calculator', description: 'Plan weekly or monthly grocery spending.' },
];

const GrocerySavingsCalculator = () => {
  const [weeklySpend, setWeeklySpend] = useState('');
  const [percentage, setPercentage] = useState('');
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  const submit = (event) => {
    event.preventDefault();
    const spend = Number(weeklySpend);
    const reduction = Number(percentage);
    if (weeklySpend === '' || !Number.isFinite(spend) || spend < 0) {
      setError('Enter a weekly spend of £0 or more.'); setResult(null); return;
    }
    if (percentage === '' || !Number.isFinite(reduction) || reduction < 0 || reduction > 50) {
      setError('Choose a reduction between 0% and 50%.'); setResult(null); return;
    }
    setError('');
    setResult(calculateSavings(spend, reduction));
  };

  const reset = () => { setWeeklySpend(''); setPercentage(''); setError(''); setResult(null); };

  return (
    <ToolPageLayout name="Grocery savings calculator" title="Grocery savings calculator | CartIQ" description="Estimate an illustrative weekly, monthly and annual grocery spend reduction from a percentage you choose." path="/grocery-savings-calculator" intro="Explore what a reduction you choose could mean across a week, month and year. This is an illustration, not a promise of savings." related={related}>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(280px,0.9fr)]">
        <form onSubmit={submit} className="calculator-panel" noValidate>
          <h2 className="mb-6 text-2xl font-bold">Your figures</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            <div><label className="input-label" htmlFor="weekly-spend">Current weekly grocery spend</label><div className="input-prefix"><span aria-hidden="true">£</span><input id="weekly-spend" type="number" min="0" step="0.01" inputMode="decimal" value={weeklySpend} onChange={(e) => setWeeklySpend(e.target.value)} placeholder="100.00" /></div></div>
            <div><label className="input-label" htmlFor="reduction-percentage">Chosen reduction</label><div className="input-suffix"><input id="reduction-percentage" type="number" min="0" max="50" step="0.1" inputMode="decimal" value={percentage} onChange={(e) => setPercentage(e.target.value)} placeholder="10" /><span aria-hidden="true">%</span></div></div>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">Choose any illustrative reduction from 0% to 50%.</p>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row"><button className="primary-button" type="submit">Calculate</button><button className="secondary-button" type="button" onClick={reset}>Reset</button></div>
        </form>
        <section className="calculator-panel" aria-live="polite" aria-atomic="true">
          <h2 className="mb-5 text-2xl font-bold">Illustrative result</h2>
          {!result ? <p className="text-muted-foreground">Enter your figures and select Calculate to see the breakdown.</p> : (
            <div className="space-y-6">
              <div><p className="result-label">Potential annual reduction</p><p className="result-value">{money.format(result.reduction.annual)}</p></div>
              <div className="overflow-x-auto"><table className="result-table"><thead><tr><th>Period</th><th>Reduction</th><th>After reduction</th></tr></thead><tbody><tr><th>Weekly</th><td>{money.format(result.reduction.weekly)}</td><td>{money.format(result.after.weekly)}</td></tr><tr><th>Monthly</th><td>{money.format(result.reduction.monthly)}</td><td>{money.format(result.after.monthly)}</td></tr><tr><th>Annual</th><td>{money.format(result.reduction.annual)}</td><td>{money.format(result.after.annual)}</td></tr></tbody></table></div>
            </div>
          )}
        </section>
      </div>
      <section className="prose-section"><h2>How the calculation works</h2><p>Weekly reduction equals weekly spend multiplied by your chosen percentage. Annual figures use 52 weeks; monthly figures are the annual amount divided by 12.</p><h2>Important assumptions</h2><p>Results are illustrative, not guaranteed. They do not account for changing prices, promotions, household circumstances, travel costs or changes in what you buy.</p></section>
    </ToolPageLayout>
  );
};

export default GrocerySavingsCalculator;
