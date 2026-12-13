import React, { useState } from 'react';
import ToolPageLayout from '@/components/ToolPageLayout';
import { compareUnitPrices } from '@/lib/calculators';

const money = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', minimumFractionDigits: 2, maximumFractionDigits: 4 });
const percent = new Intl.NumberFormat('en-GB', { maximumFractionDigits: 1 });
const related = [
  { name: 'Grocery savings calculator', path: '/grocery-savings-calculator', description: 'Explore a percentage reduction over time.' },
  { name: 'Grocery budget calculator', path: '/grocery-budget-calculator', description: 'Plan weekly or monthly grocery spending.' },
];
const emptyProduct = (unit = 'g') => ({ price: '', quantity: '', unit });

const ProductFields = ({ label, value, onChange }) => (
  <fieldset className="rounded-xl border border-border/70 p-5">
    <legend className="px-2 text-lg font-semibold">{label}</legend>
    <div className="grid gap-4 sm:grid-cols-3">
      <div><label className="input-label" htmlFor={`${label}-price`}>Price</label><div className="input-prefix"><span aria-hidden="true">£</span><input id={`${label}-price`} type="number" min="0" step="0.01" inputMode="decimal" value={value.price} onChange={(e) => onChange('price', e.target.value)} placeholder="2.00" /></div></div>
      <div><label className="input-label" htmlFor={`${label}-quantity`}>Quantity</label><input id={`${label}-quantity`} className="text-input" type="number" min="0.001" step="any" inputMode="decimal" value={value.quantity} onChange={(e) => onChange('quantity', e.target.value)} placeholder="500" /></div>
      <div><label className="input-label" htmlFor={`${label}-unit`}>Unit</label><select id={`${label}-unit`} className="text-input" value={value.unit} onChange={(e) => onChange('unit', e.target.value)}><option value="g">g</option><option value="kg">kg</option><option value="ml">ml</option><option value="l">L</option><option value="item">items</option></select></div>
    </div>
  </fieldset>
);

const UnitPriceCalculator = () => {
  const [a, setA] = useState(emptyProduct());
  const [b, setB] = useState(emptyProduct());
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);
  const update = (setter) => (field, value) => setter((previous) => ({ ...previous, [field]: value }));

  const submit = (event) => {
    event.preventDefault();
    const products = [a, b].map((item) => ({ ...item, price: Number(item.price), quantity: Number(item.quantity) }));
    if ([a, b].some((item) => item.price === '' || item.quantity === '')) { setError('Enter a price and quantity for both products.'); setResult(null); return; }
    if (products.some((item) => !Number.isFinite(item.price) || item.price < 0)) { setError('Prices must be £0 or more.'); setResult(null); return; }
    if (products.some((item) => !Number.isFinite(item.quantity) || item.quantity <= 0)) { setError('Quantities must be greater than zero.'); setResult(null); return; }
    try { setResult(compareUnitPrices(products[0], products[1])); setError(''); } catch (calculationError) { setError(calculationError.message); setResult(null); }
  };
  const reset = () => { setA(emptyProduct()); setB(emptyProduct()); setError(''); setResult(null); };

  return (
    <ToolPageLayout name="Unit price calculator" title="Unit price calculator for groceries | CartIQ" description="Compare compatible grocery pack sizes using price per 100g, 100ml or item." path="/unit-price-calculator" intro="Put two compatible packs on the same basis, even when one is shown in kilograms or litres and the other in grams or millilitres." related={related}>
      <form onSubmit={submit} className="calculator-panel space-y-6" noValidate><h2 className="text-2xl font-bold">Compare two products</h2><ProductFields label="Product A" value={a} onChange={update(setA)} /><ProductFields label="Product B" value={b} onChange={update(setB)} />{error && <p className="form-error" role="alert">{error}</p>}<div className="flex flex-col gap-3 sm:flex-row"><button className="primary-button" type="submit">Compare unit prices</button><button className="secondary-button" type="button" onClick={reset}>Reset</button></div></form>
      <section className="calculator-panel mt-8" aria-live="polite" aria-atomic="true"><h2 className="mb-5 text-2xl font-bold">Comparison</h2>{!result ? <p className="text-muted-foreground">Enter both products and select Compare unit prices.</p> : <div className="space-y-5"><div className="grid gap-4 sm:grid-cols-2"><div className="result-card"><p className="result-label">Product A</p><p className="text-2xl font-bold">{money.format(result.a.value)} per {result.a.label}</p></div><div className="result-card"><p className="result-label">Product B</p><p className="text-2xl font-bold">{money.format(result.b.value)} per {result.b.label}</p></div></div><p className="text-lg font-semibold text-mint">{result.winner === 'tie' ? 'The unit prices are equal.' : `Product ${result.winner === 'a' ? 'A' : 'B'} is ${percent.format(result.cheaperPercent)}% cheaper by unit price.`}</p></div>}</section>
      <section className="prose-section"><h2>How the comparison works</h2><p>Kilograms are converted to grams and litres to millilitres. Weight, volume and item counts are separate dimensions and cannot be compared with each other. The percentage shows how much lower the cheaper unit price is relative to the more expensive one.</p><h2>Look beyond the unit price</h2><p>Promotions, loyalty pricing, quality, likely waste and whether you can use the full pack can all affect the better choice.</p></section>
    </ToolPageLayout>
  );
};

export default UnitPriceCalculator;
