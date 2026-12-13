import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { blogPages, published, inline, markdown } from './blog-render.mjs';
const rows = JSON.parse(readFileSync(new URL('../content/articles.json', import.meta.url), 'utf8'));
const pages = blogPages(rows);
assert.equal(Object.keys(pages).length, published(rows).length + 1);
for (const [p, h] of Object.entries(pages)) {
  assert.ok(h.includes('href="https://cartiq.tech' + p + '"'));
  assert.equal((h.match(/<h1>/g) || []).length, 1);
  for (const m of h.matchAll(/href="(\/blog\/[a-z0-9-]+\/)"/g)) assert.ok(pages[m[1]], 'Broken link: ' + m[1]);
}
assert.equal(inline('<script>alert(1)</script> [bad](javascript:alert)'), '&lt;script&gt;alert(1)&lt;/script&gt; bad');
assert.ok(markdown('| Item | Cost |\n|---|---:|\n| Milk | £1 |').includes('<table>'));
assert.throws(() => published([...rows, rows[0]]), /duplicate slug/i);
assert.equal(Object.keys(blogPages(rows.map(a => ({...a,status:'draft'})))).length,1);
console.log('Blog rendering, canonical URLs, internal links and draft isolation passed.');
