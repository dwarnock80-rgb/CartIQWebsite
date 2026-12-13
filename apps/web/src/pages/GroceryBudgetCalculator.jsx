import React, { useState } from 'react';
import ToolPageLayout from '@/components/ToolPageLayout';
import { calculateBudget } from '@/lib/calculators';

const money = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' });
const related = [
  { name: 'Grocery savings calculator', path: '/grocery-savings-calculator', description: 'Explore a percentage reduction over time.' },
  { name: 'Unit price calculator', path: '/unit-price-calculator', description: 'Compare compatible packs on an equal basis.' },
];

const GroceryBudgetCalculator = () => {
  const [budget, setBudget] = useState('');
  const [spend, setSpend] = useState('');
  const [period, setPeriod] = useState('weekly');
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  const submit = (event) => {
    event.preventDefault();
    const budgetNumber = Number(budget); const spendNumber = Number(spend);
    if (budget === '' || !Number.isFinite(budgetNumber) || budgetNumber < 0) { setError('Enter a budget of £0 or more.'); setResult(null); return; }
    if (spend === '' || !Number.isFinite(spendNumber) || spendNumber < 0) { setError('Enter a spend of £0 or more.'); setResult(null); return; }
    setError(''); setResult(calculateBudget(budgetNumber, spendNumber, period));
  };
  const reset = () => { setBudget(''); setSpend(''); setPeriod('weekly'); setError(''); setResult(null); };

  return (
    <ToolPageLayout name="Grocery budget calculator" title="Grocery budget calculator | CartIQ" description="Convert a weekly or monthly grocery budget and see remaining spend or overspend across week, month and year." path="/grocery-budget-calculator" intro="Compare your budget with actual or planned grocery spending and convert both to a consistent weekly, monthly and annual view." related={related}>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(300px,0.95fr)]">
        <form onSubmit={submit} className="calculator-panel" noValidate><h2 className="mb-6 text-2xl font-bold">Budget details</h2><fieldset><legend className="input-label">Period</legend><div className="mb-5 flex gap-4"><label className="radio-label"><input type="radio" name="period" value="weekly" checked={period === 'weekly'} onChange={(e) => setPeriod(e.target.value)} /> Weekly</label><label className="radio-label"><input type="radio" name="period" value="monthly" checked={period === 'monthly'} onChange={(e) => setPeriod(e.target.value)} /> Monthly</label></div></fieldset><div className="grid gap-5 sm:grid-cols-2"><div><label className="input-label" htmlFor="budget-amount">Grocery budget</label><div className="input-prefix"><span aria-hidden="true">£</span><input id="budget-amount" type="number" min="0" step="0.01" inputMode="decimal" value={budget} onChange={(e) => setBudget(e.target.value)} placeholder="120.00" /></div></div><div><label className="input-label" htmlFor="spend-amount">Actual or planned spend</label><div className="input-prefix"><span aria-hidden="true">£</span><input id="spend-amount" type="number" min="0" step="0.01" inputMode="decimal" value={spend} onChange={(e) => setSpend(e.target.value)} placeholder="100.00" /></div></div></div>{error && <p className="form-error" role="alert">{error}</p>}<div className="mt-6 flex flex-col gap-3 sm:flex-row"><button className="primary-button" type="submit">Calculate budget</button><button className="secondary-button" type="button" onClick={reset}>Reset</button></div></form>
        <section className="calculator-panel" aria-live="polite" aria-atomic="true"><h2 className="mb-5 text-2xl font-bold">Budget position</h2>{!result ? <p className="text-muted-foreground">Enter your budget and spend to see the breakdown.</p> : <div className="space-y-6"><div><p className="result-label">{result.status === 'remaining' ? 'Remaining budget' : 'Overspend'}</p><p className="result-value">{money.format(result.difference[period])} {period}</p></div><div className="overflow-x-auto"><table className="result-table"><thead><tr><th>Period</th><th>Budget</th><th>Spend</th><th>{result.status === 'remaining' ? 'Remaining' : 'Over'}</th></tr></thead><tbody>{['weekly','monthly','annual'].map((key) => <tr key={key}><th className="capitalize">{key}</th><td>{money.format(result.budget[key])}</td><td>{money.format(result.spend[key])}</td><td>{money.format(result.difference[key])}</td></tr>)}</tbody></table></div></div>}</section>
      </div>
      <section className="prose-section"><h2>How the conversion works</h2><p>Weekly amounts are multiplied by 52 for an annual figure, then divided by 12 for the monthly equivalent. Monthly amounts are multiplied by 12, then divided by 52 for the weekly equivalent.</p><h2>Your budget, not a benchmark</h2><p>This tool does not compare your household with anyone else's or suggest what you should spend. It simply converts the figures you enter.</p></section>
    </ToolPageLayout>
  );
};

export default GroceryBudgetCalculator;
