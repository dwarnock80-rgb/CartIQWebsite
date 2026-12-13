import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import SEO from '@/components/SEO';

const NotFoundPage = () => {
  const { pathname } = useLocation();
  return (
    <><SEO title="Page not found | CartIQ" description="The page you requested could not be found." path={pathname} noIndex /><div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6 lg:px-8"><p className="mb-3 font-semibold text-mint">404</p><h1 className="mb-4 text-4xl font-bold">That page is not in this basket</h1><p className="mb-8 text-lg text-muted-foreground">Try the homepage or use one of CartIQ's free grocery tools.</p><div className="flex flex-col justify-center gap-3 sm:flex-row"><Link className="rounded-md bg-primary px-5 py-3 font-semibold text-[hsl(var(--primary-foreground))]" to="/">Go home</Link><Link className="rounded-md border border-border px-5 py-3 font-semibold" to="/tools">Browse tools</Link></div></div></>
  );
};

export default NotFoundPage;
