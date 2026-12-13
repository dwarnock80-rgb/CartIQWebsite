import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calculator, Scale, WalletCards, LineChart } from 'lucide-react';
import SEO from '@/components/SEO';

const tools = [
  { icon: Calculator, name: 'Grocery savings calculator', path: '/grocery-savings-calculator', description: 'See an illustrative weekly, monthly and annual reduction from a percentage you choose.' },
  { icon: Scale, name: 'Unit price calculator', path: '/unit-price-calculator', description: 'Compare compatible pack sizes by price per 100g, 100ml or item.' },
  { icon: WalletCards, name: 'Grocery budget calculator', path: '/grocery-budget-calculator', description: 'Convert a weekly or monthly budget and see what remains or by how much you are over.' },
  { icon: LineChart, name: 'Personal food inflation calculator', path: '/personal-food-inflation-calculator', description: 'Compare the cost of the same basket at two points in time.' },
];

const ToolsPage = () => (
  <>
    <SEO title="Free UK grocery calculators | CartIQ" description="Use CartIQ's free grocery savings, unit price, grocery budget and personal food inflation calculators. No account required and calculations stay in your browser." path="/tools" />
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <header className="mb-10 max-w-3xl"><p className="mb-3 font-semibold text-mint">Free grocery tools</p><h1 className="mb-5 text-4xl font-bold sm:text-5xl">Make clearer grocery decisions</h1><p className="text-lg leading-relaxed text-muted-foreground">These calculators are free, need no account and run locally in your browser. They do not send or save what you enter.</p></header>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {tools.map(({ icon: Icon, name, path, description }) => (
          <Link key={path} className="glass-panel group flex h-full flex-col p-7 transition-colors hover:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" to={path}><Icon className="mb-5 h-8 w-8 text-mint" aria-hidden="true" /><h2 className="mb-3 text-2xl font-bold group-hover:text-mint">{name}</h2><p className="mb-6 flex-1 text-muted-foreground">{description}</p><span className="inline-flex items-center gap-2 font-semibold text-mint">Use this tool <ArrowRight className="h-4 w-4" aria-hidden="true" /></span></Link>
        ))}
      </div>
      <p className="mt-8"><a className="text-mint underline" href="/blog/">Explore our grocery budgeting and shopping guides</a>.</p>
      <section className="mt-12 glass-panel p-7 sm:p-9"><h2 className="mb-3 text-2xl font-bold">CartIQ is in development</h2><p className="mb-5 max-w-3xl text-muted-foreground">We are building a UK-first app for receipt-based spending insights, price tracking and whole-basket supermarket comparison.</p><Link className="font-semibold text-mint underline-offset-4 hover:underline" to="/#waiting-list">Join the CartIQ waiting list</Link></section>
    </div>
  </>
);

export default ToolsPage;
