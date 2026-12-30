import { existsSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { routes } from '../src/site.ts';
let n = 0, bad = [];
for (const r of routes) {
  const f = join('docs', r, 'index.html'), html = readFileSync(f, 'utf8');
  if (!html.includes('noindex')) bad.push(f + ' lacks noindex');
  for (const [, u] of html.matchAll(/(?:href|src)="([^"#]+)"/g)) {
    if (/^https?:/.test(u)) continue;
    const t = join(dirname(f), u); n++;
    if (!existsSync(t) || (statSync(t).isDirectory() && !existsSync(join(t, 'index.html')))) bad.push(f + ' -> ' + u);
  }
}
console.log(n + ' links checked'); if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
