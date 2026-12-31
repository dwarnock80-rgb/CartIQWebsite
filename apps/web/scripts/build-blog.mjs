import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { blogPages, CSS, published } from './blog-render.mjs';
const root = fileURLToPath(new URL('../../../dist/apps/web/', import.meta.url));
const rows = JSON.parse(readFileSync(new URL('../content/articles.json', import.meta.url), 'utf8'));
import { legalPages } from './legal.mjs';
const pages = { ...blogPages(rows), ...legalPages() };
rmSync(join(root, 'blog'), { recursive: true, force: true });
for (const [route, html] of Object.entries(pages)) {
  const dir = join(root, route.slice(1));
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), html);
}
writeFileSync(join(root, 'blog', 'blog.css'), CSS);
const sitemap = join(root, 'sitemap.xml');
const original = readFileSync(sitemap, 'utf8').replace(/\s*<url><loc>https:\/\/cartiq\.tech\/blog\/[^<]*<\/loc><\/url>/g, '');
if (!original.includes('</urlset>')) throw Error('Invalid base sitemap');
writeFileSync(sitemap, original.replace('</urlset>', Object.keys(pages).map(route => '  <url><loc>https://cartiq.tech' + route + '</loc></url>').join('\n') + '\n</urlset>'));
const llms = join(root, 'llms.txt');
writeFileSync(llms, readFileSync(llms, 'utf8').split('\n## Grocery insights')[0].trimEnd() + '\n\n## Grocery insights\n- [Blog](https://cartiq.tech/blog/)\n' + published(rows).map(a => '- [' + a.title + '](https://cartiq.tech/blog/' + a.slug + '/): ' + a.meta_description).join('\n') + '\n');
console.log('Generated ' + Object.keys(pages).length + ' static pages and updated sitemap.');
