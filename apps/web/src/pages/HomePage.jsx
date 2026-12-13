import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BarChart3, Calculator, LineChart, ReceiptText, Scale, ShoppingBasket, WalletCards } from 'lucide-react';
import ContactForm from '@/components/ContactForm.jsx';
import SEO from '@/components/SEO';

const dashboardImage = 'https://horizons-cdn.hostinger.com/25683a28-809d-431b-944c-a6ef2c194b5c/34c4554fe6b1a8a9d38eb271d817491b.png';

const plannedFeatures = [
  { icon: ReceiptText, title: 'Understand spending', copy: 'Turn grocery receipts into a clearer view of where your money goes over time.' },
  { icon: LineChart, title: 'See price changes', copy: 'Track how the prices you actually pay change, rather than relying only on headline averages.' },
  { icon: ShoppingBasket, title: 'Compare the whole basket', copy: 'Explore where your complete basket could cost less, instead of being sent to several stores for individual items.' },
  { icon: BarChart3, title: 'Plan with context', copy: 'Use your own shopping history to make more informed grocery budget decisions.' },
];

const tools = [
  { icon: Calculator, title: 'Grocery savings calculator', copy: 'Explore an illustrative weekly, monthly and annual reduction.', path: '/grocery-savings-calculator' },
  { icon: Scale, title: 'Unit price calculator', copy: 'Compare compatible pack sizes using price per 100g, 100ml or item.', path: '/unit-price-calculator' },
  { icon: WalletCards, title: 'Grocery budget calculator', copy: 'Convert weekly or monthly budgets and see remaining spend or overspend.', path: '/grocery-budget-calculator' },
  { icon: LineChart, title: 'Personal food inflation calculator', copy: 'Compare the cost of the same basket at two points in time.', path: '/personal-food-inflation-calculator' },
];

const HomePage = () => {
  const schema = [
    { '@context': 'https://schema.org', '@type': 'WebSite', name: 'CartIQ', url: 'https://cartiq.tech/' },
    { '@context': 'https://schema.org', '@type': 'Organization', name: 'CartIQ', url: 'https://cartiq.tech/' },
  ];

  return (
    <>
      <SEO title="CartIQ | Grocery spending insights and whole-basket comparison" description="CartIQ is a UK-first grocery insights app in development, designed to help you understand spending, track price changes and compare your whole basket." path="/" jsonLd={schema} />
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,hsl(160,100%,50%,0.08),transparent_50%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8 lg:py-24">
          <motion.div initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <p className="mb-5 inline-flex rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm font-semibold text-mint">UK-first · In development</p>
            <h1 className="mb-6 text-5xl font-bold sm:text-6xl" style={{ letterSpacing: '-0.03em' }}>Shop smarter. <span className="text-mint">Not harder.</span></h1>
            <p className="mb-8 max-w-[62ch] text-lg leading-relaxed text-muted-foreground sm:text-xl">CartIQ is being built to help you understand grocery spending from receipts, see how prices change and discover where your whole basket could cost less.</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 font-semibold text-[hsl(var(--primary-foreground))] hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" to="/#waiting-list">Join the CartIQ waiting list</Link>
              <Link className="inline-flex items-center justify-center rounded-md border border-border bg-card/60 px-6 py-3 font-semibold hover:border-primary/50 hover:text-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" to="/tools">Try the free tools</Link>
            </div>
          </motion.div>
          <motion.figure initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.15 }} className="mx-auto w-full max-w-[330px] lg:ml-auto lg:mr-0">
            <div className="relative rounded-[3rem] border border-white/10 bg-[#111318] p-[10px] shadow-2xl shadow-black/60">
              <div className="relative aspect-[9/19.5] overflow-hidden rounded-[2.5rem] bg-background ring-1 ring-white/10">
                <img src={dashboardImage} alt="CartIQ app dashboard showing spending insights and grocery tracking" className="h-full w-full object-cover object-top" width="650" height="1408" />
              </div>
            </div>
            <figcaption className="mt-4 text-center text-sm text-muted-foreground">Product preview — CartIQ is in development.</figcaption>
          </motion.figure>
        </div>
      </section>
      <section className="py-16 lg:py-20" aria-labelledby="planned-features-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-9 max-w-3xl">
            <h2 id="planned-features-heading" className="mb-3 text-3xl font-bold sm:text-4xl">What CartIQ is being built to do</h2>
            <p className="text-lg text-muted-foreground">A clearer, more personal view of grocery prices and spending, based on your real baskets.</p>
          </div>
          <div className="glass-panel grid gap-8 p-7 sm:grid-cols-2 sm:p-9 lg:grid-cols-4">
            {plannedFeatures.map(({ icon: Icon, title, copy }) => (
              <article key={title}><Icon className="mb-4 h-7 w-7 text-mint" aria-hidden="true" /><h3 className="mb-2 text-xl font-semibold">{title}</h3><p className="text-sm leading-relaxed text-muted-foreground">{copy}</p></article>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 lg:py-20" aria-labelledby="free-tools-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-9 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-3xl"><h2 id="free-tools-heading" className="mb-3 text-3xl font-bold sm:text-4xl">Useful now, while CartIQ is in development</h2><p className="text-lg text-muted-foreground">Four free calculators. No account, no email gate and no data sent anywhere.</p></div>
            <Link className="nav-link font-semibold" to="/tools">View all free tools →</Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {tools.map(({ icon: Icon, title, copy, path }) => (
              <Link key={path} className="glass-panel group p-6 transition-colors hover:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" to={path}><Icon className="mb-4 h-7 w-7 text-mint" aria-hidden="true" /><h3 className="mb-2 text-xl font-semibold group-hover:text-mint">{title}</h3><p className="text-sm leading-relaxed text-muted-foreground">{copy}</p></Link>
            ))}
          </div>
        </div>
      </section>
      <section className="py-12" aria-labelledby="blog-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4"><div><h2 id="blog-heading" className="mb-2 text-3xl font-bold">Grocery insights and advice</h2><p className="text-muted-foreground">Practical UK guides to grocery spending, savings and supermarket prices.</p></div><a className="nav-link font-semibold" href="/blog/">Read all articles →</a></div>
          <div className="grid gap-4 sm:grid-cols-3">
            <a className="glass-panel p-5 font-semibold hover:text-mint" href="/blog/average-grocery-spend-uk/">Average weekly grocery spend in the UK</a>
            <a className="glass-panel p-5 font-semibold hover:text-mint" href="/blog/cheapest-supermarket-for-your-basket/">Why the cheapest supermarket is different for everyone</a>
            <a className="glass-panel p-5 font-semibold hover:text-mint" href="/blog/grocery-budget-2027/">How to set a realistic grocery budget for 2027</a>
          </div>
        </div>
      </section>
      <ContactForm />
    </>
  );
};

export default HomePage;
