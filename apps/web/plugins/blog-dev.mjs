import { legalPages } from '../scripts/legal.mjs';
import { readFileSync } from 'node:fs';
import { blogPages, CSS } from '../scripts/blog-render.mjs';
export default function blogDevPlugin() {
  return { name: 'cartiq-blog-dev', configureServer(server) {
    server.middlewares.use((req,res,next) => {
      const p = (req.url || '').split('?')[0];
      if (!['GET','HEAD'].includes(req.method) || !/^\/(?:blog|privacy-policy|data-use-agreement)(?:\/|$)/.test(p)) return next();
      if (p === '/blog/blog.css') {
        res.setHeader('Content-Type','text/css; charset=utf-8');
        return res.end(req.method === 'HEAD' ? undefined : CSS);
      }
      try {
        const rows = JSON.parse(readFileSync(new URL('../content/articles.json',import.meta.url),'utf8'));
        const html = (p.startsWith('/blog') ? blogPages(rows) : legalPages())[p.endsWith('/') ? p : p + '/'];
        if (!html) return next();
        res.setHeader('Content-Type','text/html; charset=utf-8');
        return res.end(req.method === 'HEAD' ? undefined : html);
      } catch (error) { return next(error); }
    });
  }};
}
