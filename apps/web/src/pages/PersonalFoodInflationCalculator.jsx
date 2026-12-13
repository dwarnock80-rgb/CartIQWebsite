import React, { useState } from 'react';
import ToolPageLayout from '@/components/ToolPageLayout';
import { calculateFoodInflation } from '@/lib/calculators';

const money = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' });
const percent = new Intl.NumberFormat('en-GB', { maximumFractionDigits: 2, signDisplay: 'exceptZero' });
const related = [
  { name: 'Unit price calculator', path: '/unit-price-calculator', description: 'Compare equivalent quantities and pack sizes.' },
  { name: 'Grocery budget calculator', path: '/grocery-budget-calculator', description: 'Plan weekly or monthly grocery spending.' },
];

export default function PersonalFoodInflationCalculator() {
  const [earlier, setEarlier] = useState('');
  const [later, setLater] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const submit = (event) => {
    event.preventDefault();
    try {
      if (!earlier.trim() || !later.trim()) throw new Error('Enter both basket totals.');
      setResult(calculateFoodInflation(Number(earlier), Number(later)));
      setError('');
    } catch (err) {
      setResult(null);
      setError(err.message);
    }
  };
  return (
    <ToolPageLayout name="Personal food inflation calculator" title="Personal food inflation calculator | CartIQ" description="Compare the price of the same grocery basket at two points in time to calculate your personal food price change." path="/personal-food-inflation-calculator" intro="Find out how the price of the same basket of groceries has changed. Use identical quantities and comparable items at both points in time." related={related}>
      <div className="grid gap-8 lg:grid-cols-2">
        <form className="calculator-panel" onSubmit={submit} noValidate>
          <h2 className="mb-6 text-2xl font-bold">Your basket totals</h2>
          <div className="space-y-5">
            <div><label className="input-label" htmlFor="earlier-basket">Earlier basket cost (£)</label><input className="text-input" id="earlier-basket" type="number" min="0.01" step="0.01" inputMode="decimal" value={earlier} onChange={e => { setEarlier(e.target.value); setResult(null); setError(''); }} placeholder="80.00" /></div>
            <div><label className="input-label" htmlFor="later-basket">Later basket cost (£)</label><input className="text-input" id="later-basket" type="number" min="0" step="0.01" inputMode="decimal" value={later} onChange={e => { setLater(e.target.value); setResult(null); setError(''); }} placeholder="86.50" /></div>
          </div>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="mt-6 flex flex-wrap gap-3"><button type="submit" className="primary-button">Calculate</button><button type="button" className="secondary-button" onClick={() => { setEarlier(''); setLater(''); setError(''); setResult(null); }}>Reset</button></div>
        </form>
        <section className="calculator-panel" aria-live="polite" aria-atomic="true">
          <h2 className="mb-5 text-2xl font-bold">Price change</h2>
          {result ? <div className="space-y-5"><div><p className="result-label">Basket price change</p><p className="result-value">{percent.format(result.percent)}%</p></div><div className="result-card"><p className="result-label">Change in basket cost</p><p className="text-2xl font-bold">{money.format(result.difference)}</p></div></div> : <p className="text-muted-foreground">Enter two comparable totals and select Calculate.</p>}
        </section>
      </div>
      <section className="prose-section">
        <h2>How it works</h2><p>Subtract the earlier cost from the later cost, divide by the earlier cost and multiply by 100. A positive result means prices rose; a negative result means prices fell.</p>
        <h2>Keep your basket comparable</h2><p>Use the same products, quantities and comparable discounts. Changes in what you buy or how much you buy are spending changes, not necessarily inflation. This is a change over your chosen period, not an annualised inflation rate or an official index.</p>
        <p className="mt-4"><a className="text-mint underline" href="/blog/personal-food-inflation/">Read our guide to calculating personal food inflation.</a></p>
      </section>
    </ToolPageLayout>
  );
}
