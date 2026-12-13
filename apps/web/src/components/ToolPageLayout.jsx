import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import SEO from '@/components/SEO';

const breadcrumbSchema = (name, path) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://cartiq.tech/' },
    { '@type': 'ListItem', position: 2, name: 'Tools', item: 'https://cartiq.tech/tools' },
    { '@type': 'ListItem', position: 3, name, item: `https://cartiq.tech${path}` },
  ],
});

const ToolPageLayout = ({ name, title, description, path, intro, children, related = [] }) => (
  <>
    <SEO title={title} description={description} path={path} jsonLd={breadcrumbSchema(name, path)} />
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <nav aria-label="Breadcrumb" className="mb-7 text-sm text-muted-foreground">
        <Link className="nav-link inline-flex items-center gap-2" to="/tools"><ArrowLeft className="h-4 w-4" aria-hidden="true" />All free tools</Link>
      </nav>
      <header className="mb-10 max-w-3xl">
        <h1 className="mb-4 text-4xl font-bold sm:text-5xl">{name}</h1>
        <p className="text-lg leading-relaxed text-muted-foreground">{intro}</p>
      </header>
      {children}
      <section className="mt-12 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center glass-panel p-7 sm:p-9">
        <div>
          <h2 className="mb-2 text-2xl font-bold">Want smarter grocery insights?</h2>
          <p className="text-muted-foreground">CartIQ is in development. Join the waiting list for launch and optional early-access updates.</p>
        </div>
        <Link className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 font-semibold text-[hsl(var(--primary-foreground))] hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" to="/#waiting-list">
          Join the waiting list <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </section>
      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-5 text-2xl font-bold">Related tools</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {related.map((item) => (
              <Link key={item.path} className="glass-panel p-5 transition-colors hover:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" to={item.path}>
                <span className="font-semibold text-mint">{item.name}</span>
                <span className="mt-1 block text-sm text-muted-foreground">{item.description}</span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  </>
);

export default ToolPageLayout;
