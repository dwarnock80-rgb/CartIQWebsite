import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';

export const Brand = ({ compact = false }) => (
  <span className="inline-flex items-center gap-2" aria-label="CartIQ home">
    <ShoppingCart className={compact ? 'h-6 w-6 text-mint' : 'h-8 w-8 text-mint'} aria-hidden="true" strokeWidth={2.5} />
    <span className={compact ? 'text-lg font-bold tracking-tight' : 'text-2xl font-bold tracking-tight'}>
      CART<span className="text-mint">IQ</span>
    </span>
  </span>
);

const SiteLayout = ({ children }) => (
  <div className="min-h-screen bg-gradient-to-br from-[hsl(200,30%,8%)] via-[hsl(200,25%,10%)] to-[hsl(200,30%,8%)]">
    <a href="#main-content" className="skip-link">Skip to main content</a>
    <header className="border-b border-border/50 bg-background/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-5 sm:px-6 lg:px-8">
        <Link to="/" className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
          <Brand />
        </Link>
        <nav aria-label="Primary navigation" className="flex flex-wrap items-center justify-end gap-x-5 gap-y-3 text-sm font-medium">
          <Link className="nav-link" to="/">Home</Link>
          <Link className="nav-link" to="/tools">Tools</Link>
          <a className="nav-link" href="/blog/">Blog</a>
          <Link className="rounded-md bg-primary px-4 py-2 text-[hsl(var(--primary-foreground))] transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background" to="/#waiting-list">
            Join waiting list
          </Link>
        </nav>
      </div>
    </header>
    <main id="main-content">{children}</main>
    <footer className="border-t border-border/50 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-5 px-4 text-center sm:px-6 lg:px-8">
        <Link to="/" className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"><Brand compact /></Link>
        <p className="text-sm text-muted-foreground">Your groceries. Your data. Your advantage.</p>
        <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-5 text-sm">
          <Link className="nav-link" to="/">Home</Link>
          <Link className="nav-link" to="/tools">Free tools</Link>
          <a className="nav-link" href="/blog/">Blog</a>
          <Link className="nav-link" to="/#waiting-list">Join waiting list</Link>
          <a className="nav-link" href="/privacy-policy/">Privacy policy</a>
          <a className="nav-link" href="/data-use-agreement/">Data use agreement</a>
        </nav>
        <p className="text-xs text-muted-foreground">© 2026 CartIQ. All rights reserved.</p>
      </div>
    </footer>
  </div>
);

export default SiteLayout;
